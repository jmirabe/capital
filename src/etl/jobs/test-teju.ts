import { TejuService } from '../connectors/teju';

/**
 * Script de prueba para cazar "Concursos de Acreedores" en el TEJU (Tablón Edictal Judicial Único)
 * que se publica diariamente en la Sección IV del BOE (Administración de Justicia).
 */
async function runTest() {
  console.log("🚀 Iniciando radar TEJU (Concursos de Acreedores)...");
  
  const tejuService = new TejuService({
    rateLimitMs: 1000,
    retries: 3
  });

  await tejuService.init();

  // Fecha de prueba: 15 de Mayo de 2024 (Suele haber concursos de acreedores a diario)
  const testDate = new Date('2024-05-15');
  
  try {
    console.log(`\n📥 Analizando el sumario del BOE del ${testDate.toISOString().split('T')[0]} buscando Edictos Judiciales...`);
    const rawData = await tejuService.fetchBoeTejuByDate({ date: testDate });
    
    console.log(`\n⚙️  Filtrando exclusivamente Juzgados de lo Mercantil y Concursos de Acreedores...`);
    const bankruptcies = await tejuService.parseBankruptcies(rawData);
    
    console.log(`\n🚨 ¡ALERTA! Se han detectado ${bankruptcies.length} edictos de concursos de acreedores en este día.`);

    if (bankruptcies.length > 0) {
      console.log(`\n🔍 Ejemplo de extracción (Raw -> Normalized):`);
      const sampleEvent = bankruptcies[0];
      const normalizedRecord = await tejuService.normalizeBankruptcy(sampleEvent);
      
      console.log("\n[RAW EVENT] (Extraído del BOE):");
      console.log(JSON.stringify(sampleEvent, null, 2));

      console.log("\n[NORMALIZED RECORD] (Señal de Alerta para la Ficha de Empresa):");
      console.log(JSON.stringify(normalizedRecord, null, 2));
    }

  } catch (error) {
    console.error("\n❌ Error durante la prueba:", error);
  }
}

if (require.main === module) {
  runTest();
}
