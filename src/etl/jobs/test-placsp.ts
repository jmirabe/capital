import { PlacspService } from '../connectors/placsp';

async function runTest() {
  console.log("🚀 Iniciando prueba de ingesta PLACSP (Contratación Pública)...");
  
  const placspService = new PlacspService({
    rateLimitMs: 1000,
    retries: 3
  });

  await placspService.init();

  try {
    console.log(`\n📥 Descargando ATOM feed reciente de Licitaciones y Adjudicaciones...`);
    const rawData = await placspService.fetchRecentContracts();
    
    console.log(`\n⚙️  Parseando contratos del XML...`);
    const contracts = await placspService.parseContracts(rawData);
    
    console.log(`✅ Se han encontrado ${contracts.length} entradas en el feed ATOM.`);

    if (contracts.length > 0) {
      console.log(`\n🔍 Ejemplo de normalización del primer contrato adjudicado:`);
      const sampleContract = contracts[0];
      const normalizedRecord = await placspService.normalizeContract(sampleContract);
      
      console.log("\n[NORMALIZED RECORD] (Listo para base de datos y cruzar con la empresa):");
      console.log(JSON.stringify(normalizedRecord, null, 2));
    }

  } catch (error) {
    console.error("\n❌ Error durante la prueba:", error);
  }
}

if (require.main === module) {
  runTest();
}
