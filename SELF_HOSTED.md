# Despliegue en Servidor Propio (Self-Hosted)

Si prefieres tener el control total de tus datos y no depender de Vercel ni Supabase, puedes alojar toda la arquitectura (PostgreSQL + Next.js Web + ETL Workers) en un **servidor privado virtual (VPS)** como Hetzner, DigitalOcean, Linode o AWS EC2.

Esta es la guía definitiva para hacerlo utilizando **Docker y Docker Compose**.

## Prerrequisitos

1. Un servidor VPS con Linux (Ubuntu 22.04 LTS o Debian 12 es lo recomendado).
2. Al menos **2GB de RAM** (Recomendado 4GB si vas a ingerir millones de empresas simultáneamente).
3. Tener un dominio apuntando a la IP de ese servidor (Ej: `empresiapro.com -> 198.51.100.23`).
4. Acceso SSH al servidor.

---

## 1. Instalar Docker en el Servidor

Accede a tu servidor por SSH e instala Docker y Docker Compose:

```bash
# Actualizar repositorios
sudo apt update && sudo apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Añadir tu usuario al grupo docker (opcional)
sudo usermod -aG docker $USER
```

---

## 2. Clonar el Proyecto

Trae el código fuente a tu servidor (puedes hacerlo vía git clone si lo subiste a un repo privado):

```bash
mkdir -p /opt/empresiapro
cd /opt/empresiapro
git clone https://github.com/tu-usuario/capital.git .
```

---

## 3. Configuración de Variables de Entorno

En la raíz del proyecto (`/opt/empresiapro`), crea un archivo oculto llamado `.env` para asegurar las contraseñas:

```bash
nano .env
```

Pega esto y cambia las contraseñas por unas seguras:
```env
POSTGRES_PASSWORD=tu_super_password_secreto
DATABASE_URL=postgresql://postgres:tu_super_password_secreto@postgres:5432/empresiapro?schema=public
```

---

## 4. Iniciar la Infraestructura

El proyecto ahora contiene un archivo `docker-compose.yml` que orquesta los 3 servicios vitales:
1. **postgres:** Levanta la Base de Datos oficial de Postgres.
2. **web:** Compila el frontend Next.js en modo "Standalone" (para que no pese mucho la imagen) y arranca el servidor Node en el puerto 3000.
3. **etl_worker:** Un contenedor oculto que no expone puertos. Solo instala el Cron de Alpine Linux para poder programar las ingestas del BOE.

Para arrancarlo todo, ejecuta:

```bash
docker compose up -d --build
```

*Esto tardará un par de minutos la primera vez porque tiene que descargar las imágenes de Node, compilar Next.js (`npm run build`) y levantar la base de datos.*

---

## 5. Inicializar la Base de Datos (Primer Uso)

Una vez que los contenedores estén corriendo (`docker compose ps` para comprobar), tienes que crear las tablas en PostgreSQL. 

Ejecuta este comando para mandar la orden al contenedor del ETL que empuje el esquema de Prisma:

```bash
docker compose exec etl_worker npx prisma db push
```

¡Listo! Ya tienes la base de datos creada en el volumen persistente de Docker.

---

## 6. Programar los Cron Jobs del ETL

En el contenedor `etl_worker`, hemos instalado el demonio de Cron. Para añadir tus tareas de extracción diarias (ej: BOE y Contratos):

1. Entra al contenedor ETL:
   ```bash
   docker compose exec -it etl_worker sh
   ```
2. Edita el archivo de Cron de root:
   ```bash
   crontab -e
   ```
3. Añade estas líneas (usando sintaxis vi/nano) para que los scripts se ejecuten todas las madrugadas a las 02:00 AM y 03:00 AM respectivamente:
   ```cron
   0 2 * * * cd /app && npm run test:borme >> /app/cron-boe.log 2>&1
   0 3 * * * cd /app && npm run test:placsp >> /app/cron-placsp.log 2>&1
   ```

---

## 7. Exponer la Web al Mundo (Nginx / Caddy + SSL)

Tu aplicación web ahora mismo está corriendo internamente en el puerto `3000` de tu servidor. Para que la gente pueda entrar con HTTPS (`https://empresiapro.com`), necesitas un proxy inverso como Nginx o Caddy.

**La forma más fácil (con Caddy Server):**

```bash
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install caddy
```

Abre el archivo de configuración de Caddy (`/etc/caddy/Caddyfile`) y pon lo siguiente:

```caddyfile
empresiapro.com {
    reverse_proxy localhost:3000
}
```

Reinicia Caddy:
```bash
sudo systemctl restart caddy
```

¡Magia! Caddy generará el certificado SSL de Let's Encrypt automáticamente y redirigirá todo el tráfico del puerto 80/443 hacia tu contenedor Docker del puerto 3000.
