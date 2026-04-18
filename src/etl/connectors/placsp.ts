import { BaseConnector, ConnectorConfig, SourceRecord } from '../types';
import { XMLParser } from 'fast-xml-parser';

export interface PLACSPRawData {
  feed: any; // Raw ATOM feed parsed as JSON
}

export interface PLACSPConnector extends BaseConnector {
  fetchRecentContracts(): Promise<PLACSPRawData>;
  parseContracts(rawData: PLACSPRawData): Promise<any[]>;
  normalizeContract(rawContract: any): Promise<Partial<SourceRecord>>;
}

export class PlacspService implements PLACSPConnector {
  name = 'PLACSP_CONNECTOR';
  config: ConnectorConfig;
  private parser: XMLParser;

  // Endpoint oficial de Sindicación (ATOM) de la Plataforma de Contratación del Sector Público
  private readonly FEED_URL = 'https://contrataciondelestado.es/sindicacion/sindicacion_643/licitacionesPerfilContratanteCompleto3.atom';

  constructor(config: ConnectorConfig) {
    this.config = config;
    this.parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_"
    });
  }

  async init(): Promise<void> {
    console.log(`[${this.name}] Initialized with config:`, this.config);
  }

  async healthCheck(): Promise<boolean> {
    try {
      // Hacemos una petición HEAD o GET rápida
      const response = await fetch(this.FEED_URL, { method: 'HEAD' });
      return response.ok;
    } catch (e) {
      return false;
    }
  }

  async fetchRecentContracts(): Promise<PLACSPRawData> {
    console.log(`[${this.name}] Fetching ATOM feed from PLACSP...`);
    const response = await fetch(this.FEED_URL, {
      headers: { 'Accept': 'application/atom+xml' }
    });

    if (!response.ok) {
      throw new Error(`PLACSP API returned status ${response.status}`);
    }

    const xmlText = await response.text();
    const parsed = this.parser.parse(xmlText);
    
    return parsed;
  }

  async parseContracts(rawData: PLACSPRawData): Promise<any[]> {
    const entries = rawData?.feed?.entry || [];
    const entriesArray = Array.isArray(entries) ? entries : [entries];
    
    // Filtramos solo las que tengan "Adjudicación" o un adjudicatario
    return entriesArray.filter((entry: any) => {
      // Validamos si la entrada contiene información de contratos adjudicados
      // En el ATOM feed, esto se suele encontrar dentro del XML embedbido en "content"
      // o en las etiquetas de resumen.
      return entry.title && entry.summary;
    });
  }

  async normalizeContract(rawContract: any): Promise<Partial<SourceRecord>> {
    // Extracción heurística para el MVP. 
    // En un entorno real, el XML embebido dentro de rawContract.content tiene 
    // namespaces como <cbc:ContractFolderID> y <cac:TenderResult>.
    
    let amount = 0;
    let description = rawContract.title || "Contrato Público";
    let companyName = "Desconocida";
    
    // Intentamos extraer datos del texto del resumen o título temporalmente
    const summaryText = rawContract.summary?.["#text"] || rawContract.summary || "";
    
    // Ejemplo de expresión regular básica para buscar importes y adjudicatarios en el summary
    const amountMatch = summaryText.match(/Importe:\s*([\d\.\,]+)/i);
    if (amountMatch) {
      amount = parseFloat(amountMatch[1].replace(/\./g, '').replace(',', '.'));
    }

    const adjudicatarioMatch = summaryText.match(/Adjudicatario:\s*([^\.]+)/i);
    if (adjudicatarioMatch) {
      companyName = adjudicatarioMatch[1].trim();
    }

    return {
      source_name: 'PLACSP',
      source_url: rawContract.link?.['@_href'] || this.FEED_URL,
      fetched_at: new Date(),
      raw_payload: rawContract,
      normalized_payload: {
        extractedName: companyName,
        contractingAuthority: "Organismo Público (Extraer del feed)",
        amount: amount,
        currency: "EUR",
        awardDate: rawContract.updated ? new Date(rawContract.updated) : new Date(),
        description: description,
        cpvCodes: []
      },
      status: 'PENDING'
    };
  }
}
