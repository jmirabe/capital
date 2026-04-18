import { BaseConnector, ConnectorConfig, SourceRecord } from '../types';
import { XMLParser } from 'fast-xml-parser';

export interface BOESummaryDateParams {
  date: Date; // e.g., 2024-05-15
}

export interface BoeRawData {
  sumario: any; // Raw XML object
}

export interface BOEConnector extends BaseConnector {
  fetchBoeSummaryByDate(params: BOESummaryDateParams): Promise<BoeRawData>;
  fetchBormeSummaryByDate(params: BOESummaryDateParams): Promise<BoeRawData>;
  parseBormeEvents(rawData: BoeRawData): Promise<any[]>;
  normalizeOfficialPublication(rawEvent: any): Promise<Partial<SourceRecord>>;
}

export class BoeBormeService implements BOEConnector {
  name = 'BOE_BORME_CONNECTOR';
  config: ConnectorConfig;
  private parser: XMLParser;

  constructor(config: ConnectorConfig) {
    this.config = config;
    // Configure fast-xml-parser to handle attributes and text nodes properly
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
      const response = await fetch('https://boe.es/datosabiertos/api/borme/sumario/20240515');
      return response.ok;
    } catch (e) {
      return false;
    }
  }

  private formatDateString(date: Date): string {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}${mm}${dd}`; // e.g. 20240515
  }

  async fetchBoeSummaryByDate(params: BOESummaryDateParams): Promise<BoeRawData> {
    const dateStr = this.formatDateString(params.date);
    const url = `https://boe.es/datosabiertos/api/boe/sumario/${dateStr}`;
    
    console.log(`[${this.name}] Fetching BOE summary for date:`, dateStr);
    
    const response = await fetch(url, {
      headers: { 'Accept': 'application/xml' }
    });

    if (!response.ok) {
      throw new Error(`BOE API returned status ${response.status} for ${url}`);
    }

    const xmlText = await response.text();
    const parsed = this.parser.parse(xmlText);
    
    return parsed;
  }

  async fetchBormeSummaryByDate(params: BOESummaryDateParams): Promise<BoeRawData> {
    const dateStr = this.formatDateString(params.date);
    const url = `https://boe.es/datosabiertos/api/borme/sumario/${dateStr}`;
    
    console.log(`[${this.name}] Fetching BORME summary for date:`, dateStr);
    
    const response = await fetch(url, {
      headers: { 'Accept': 'application/xml' }
    });

    if (!response.ok) {
      throw new Error(`BORME API returned status ${response.status} for ${url}`);
    }

    const xmlText = await response.text();
    const parsed = this.parser.parse(xmlText);
    
    return parsed;
  }

  async parseBormeEvents(rawData: BoeRawData): Promise<any[]> {
    const events: any[] = [];
    
    if (!rawData.sumario || !rawData.sumario.diario) {
      console.log('No sumario found in the response.');
      return events;
    }

    const sections = rawData.sumario.seccion || [];
    const seccionArray = Array.isArray(sections) ? sections : [sections];

    for (const seccion of seccionArray) {
      // Look for "Sección Primera: Empresarios" or similar in BORME
      // Or just iterate through all "departamento" -> "epigrafe" -> "item"
      const departamentos = seccion.departamento || [];
      const deptoArray = Array.isArray(departamentos) ? departamentos : [departamentos];

      for (const depto of deptoArray) {
        const epigrafes = depto.epigrafe || [];
        const epigArray = Array.isArray(epigrafes) ? epigrafes : [epigrafes];

        for (const epig of epigArray) {
          const items = epig.item || [];
          const itemArray = Array.isArray(items) ? items : [items];

          for (const item of itemArray) {
            // Usually item contains "titulo", "urlPdf", etc.
            // Example title: "MADRID. CONSTITUCIONES. 12345 - SOCIEDAD DE PRUEBA SL..."
            if (item.titulo && typeof item.titulo === 'string') {
              events.push({
                cve: item['@_cve'] || item.cve, // Código de Verificación Electrónica
                titulo: item.titulo,
                urlPdf: item.urlPdf ? `https://boe.es${item.urlPdf}` : null,
                urlXml: item.urlXml ? `https://boe.es${item.urlXml}` : null,
                seccion: seccion['@_nombre'] || seccion.nombre,
                epigrafe: epig['@_nombre'] || epig.nombre
              });
            }
          }
        }
      }
    }

    return events;
  }

  async normalizeOfficialPublication(rawEvent: any): Promise<Partial<SourceRecord>> {
    // The next step is extracting company name and actions from the "titulo"
    // e.g., "MADRID. CONSTITUCIONES. 12345 - EMPRESA SL..."
    // This is a naive regex for the MVP demo:
    let companyName = "UNKNOWN";
    const titleMatch = rawEvent.titulo.match(/-\s*([A-Z0-9\s\.]+)(?:\.|\,)/i);
    if (titleMatch && titleMatch[1]) {
      companyName = titleMatch[1].trim();
    }

    return {
      source_name: 'BORME',
      source_url: rawEvent.urlPdf,
      fetched_at: new Date(),
      raw_payload: rawEvent,
      normalized_payload: {
        extractedName: companyName,
        fullTitle: rawEvent.titulo,
        cve: rawEvent.cve
      },
      status: 'PENDING'
    };
  }
}
