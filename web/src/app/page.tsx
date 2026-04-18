import React from 'react';
import Link from 'next/link';
import { Search, Building2, TrendingUp, MapPin, Award, ArrowRight, ShieldAlert } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* HEADER / NAVBAR */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto w-full flex justify-between items-center">
          <div className="font-bold text-xl text-primary tracking-tighter">
            EMPRESIA<span className="text-foreground font-light">PRO</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary">Provincias</Link>
            <Link href="#" className="hover:text-primary">Sectores</Link>
            <Link href="#" className="hover:text-primary">Rankings</Link>
          </nav>
        </div>
      </header>

      {/* HERO SECTION (Buscador Central) */}
      <section className="bg-white border-b py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-6">
            Inteligencia Empresarial <span className="text-primary">Abierta</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Explora datos públicos, licitaciones, marcas y relaciones societarias de millones de empresas en España.
          </p>

          {/* BUSCADOR */}
          <div className="relative max-w-2xl mx-auto shadow-lg rounded-xl flex items-center bg-white border focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
            <Search className="w-6 h-6 text-muted-foreground ml-4" />
            <input 
              type="text" 
              placeholder="Busca por empresa, CIF, administrador o marca..." 
              className="w-full h-16 px-4 text-lg outline-none rounded-xl bg-transparent"
            />
            <button className="bg-primary text-white font-medium px-6 h-12 rounded-lg mr-2 hover:bg-primary/90 transition-colors">
              Buscar
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <span className="text-muted-foreground">Búsquedas populares:</span>
            <Link href="/empresa/tech-innova-iberia" className="text-primary hover:underline font-medium">Tech Innova Iberia S.L.</Link>
            <span className="text-muted-foreground">•</span>
            <Link href="#" className="text-primary hover:underline font-medium">Empresas en Madrid</Link>
            <span className="text-muted-foreground">•</span>
            <Link href="#" className="text-primary hover:underline font-medium">Sector TIC</Link>
          </div>
        </div>
      </section>

      {/* BLOQUES EDITORIALES (DASHBOARD HOME) */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* Columna 1: Últimas Constituciones */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h2 className="text-lg font-bold flex items-center gap-2 text-foreground">
                <Building2 className="w-5 h-5 text-blue-500" />
                Nuevas Empresas
              </h2>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <Card key={`new-${i}`} className="hover:border-primary/50 transition-colors cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1">NUEVA EMPRESA DEMO S.L.</h3>
                    <span className="text-xs text-muted-foreground bg-slate-100 px-2 py-0.5 rounded">Hoy</span>
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                    <MapPin className="w-3 h-3" /> Madrid • Construcción
                  </p>
                  <div className="text-xs text-slate-500">Capital: 3.000€</div>
                </CardContent>
              </Card>
            ))}
            <Link href="#" className="text-sm text-primary font-medium flex items-center hover:underline pt-2">
              Ver todas las constituciones <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Columna 2: Licitaciones Recientes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h2 className="text-lg font-bold flex items-center gap-2 text-foreground">
                <Award className="w-5 h-5 text-purple-500" />
                Últimas Adjudicaciones
              </h2>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <Card key={`lic-${i}`} className="hover:border-primary/50 transition-colors cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1">CONSTRUCTORA LOCAL S.A.</h3>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 font-bold">145K €</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
                    Renovación de aceras y asfaltado en el municipio de Valencia.
                  </p>
                  <div className="text-xs text-slate-500">Organismo: Ayuntamiento de Valencia</div>
                </CardContent>
              </Card>
            ))}
            <Link href="#" className="text-sm text-primary font-medium flex items-center hover:underline pt-2">
              Ver todas las licitaciones <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Columna 3: Concursos de Acreedores (TEJU) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h2 className="text-lg font-bold flex items-center gap-2 text-foreground">
                <ShieldAlert className="w-5 h-5 text-red-500" />
                Concursos y Quiebras
              </h2>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <Card key={`teju-${i}`} className="hover:border-red-500/50 transition-colors cursor-pointer group bg-red-50/30 border-red-100">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-sm group-hover:text-red-600 transition-colors line-clamp-1">EMPRESA EN QUIEBRA S.L.</h3>
                    <span className="text-xs text-red-700 bg-red-100 px-2 py-0.5 rounded font-medium">Alerta</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
                    Declaración de concurso voluntario de acreedores. Juzgado de lo Mercantil Nº 1.
                  </p>
                  <div className="text-xs text-slate-500">Provincia: Barcelona</div>
                </CardContent>
              </Card>
            ))}
            <Link href="#" className="text-sm text-red-600 font-medium flex items-center hover:underline pt-2">
              Ver todos los edictos judiciales <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Columna 4: Rankings y Movimientos (AdSense friendly) */}
          <div className="space-y-6">
            
            {/* Bloque Publicitario Nativo Integrado */}
            <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl h-64 flex flex-col items-center justify-center text-muted-foreground text-sm">
              <p className="font-medium">Espacio AdSense</p>
              <p className="text-xs mt-1">Anuncio Cuadrado In-Feed</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2 border-b pb-2">
                <h2 className="text-lg font-bold flex items-center gap-2 text-foreground">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  Sectores en Alza
                </h2>
              </div>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-100 rounded-md cursor-pointer transition-colors">
                  <span className="font-medium">6201 - Programación Informática</span>
                  <span className="text-emerald-600 font-bold text-xs">+12%</span>
                </li>
                <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-100 rounded-md cursor-pointer transition-colors">
                  <span className="font-medium">4121 - Construcción Residencial</span>
                  <span className="text-emerald-600 font-bold text-xs">+8%</span>
                </li>
                <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-100 rounded-md cursor-pointer transition-colors">
                  <span className="font-medium">5610 - Restaurantes</span>
                  <span className="text-emerald-600 font-bold text-xs">+5%</span>
                </li>
              </ul>
            </div>
            
          </div>

        </div>
      </section>
      
      {/* FOOTER */}
      <footer className="bg-white border-t py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} EmpresiaPro. Desarrollado con datos públicos abiertos.</p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="#" className="hover:text-foreground">Aviso Legal</Link>
            <Link href="#" className="hover:text-foreground">Privacidad</Link>
            <Link href="#" className="hover:text-foreground">Fuentes de Datos</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
