import { BoeBormeService } from '../connectors/boe';

/**
 * Script de prueba para validar la ingesta de datos del BORME
 * Se conecta a la API abierta del BOE, descarga el sumario de una fecha,
 * parsea el XML y normaliza el primer evento que encuentra.
 */
async function runTest() {
  console.log("🚀 Iniciando prueba de ingesta BORME...");
  
  // 1. Inicializar el conector
  const bormeService = new BoeBormeService({
    rateLimitMs: 1000,
    retries: 3
  });

  await bormeService.init();

  // 2. Elegimos una fecha de prueba (ej. Miércoles 15 de Mayo de 2024)
  // Nota: El BORME no se publica fines de semana ni festivos nacionales.
  const testDate = new Date('2024-05-15');
  
  try {
    // 3. Hacemos el fetch real a la API del BOE
    console.log(`\n📥 Descargando sumario del BORME para ${testDate.toISOString().split('T')[0]}...`);
    const rawData = await bormeService.fetchBormeSummaryByDate({ date: testDate });
    
    // 4. Parseamos los eventos del XML
    console.log(`\n⚙️  Parseando eventos del XML...`);
    const events = await bormeService.parseBormeEvents(rawData);
    
    console.log(`✅ Se han encontrado ${events.length} actos/eventos registrales en el BORME de este día.`);

    if (events.length > 0) {
      // 5. Normalizamos el primer evento para mostrarlo como ejemplo
      console.log(`\n🔍 Ejemplo de normalización del primer evento (Raw -> Normalized):`);
      const sampleEvent = events[0];
      const normalizedRecord = await bormeService.normalizeOfficialPublication(sampleEvent);
      
      console.log("\n[RAW EVENT] (Extraído del XML):");
      console.log(JSON.stringify(sampleEvent, null, 2));

      console.log("\n[NORMALIZED RECORD] (Listo para base de datos):");
      console.log(JSON.stringify(normalizedRecord, null, 2));
    }

  } catch (error) {
    console.error("\n❌ Error durante la prueba:", error);
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  runTest();
}
