import { BaseConnector, ConnectorConfig, SourceRecord } from '../types';
import { XMLParser } from 'fast-xml-parser';

export interface TEJUParams {
  date: Date;
}

export interface TEJURawData {
  sumario: any; // Raw XML object del BOE
}

export interface TEJUConnector extends BaseConnector {
  fetchBoeTejuByDate(params: TEJUParams): Promise<TEJURawData>;
  parseBankruptcies(rawData: TEJURawData): Promise<any[]>;
  normalizeBankruptcy(rawEvent: any): Promise<Partial<SourceRecord>>;
}

export class TejuService implements TEJUConnector {
  name = 'TEJU_CONNECTOR';
  config: ConnectorConfig;
  private parser: XMLParser;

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
    return true;
  }

  private formatDateString(date: Date): string {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}${mm}${dd}`; // e.g. 20240515
  }

  async fetchBoeTejuByDate(params: TEJUParams): Promise<TEJURawData> {
    const dateStr = this.formatDateString(params.date);
    const url = `https://boe.es/datosabiertos/api/boe/sumario/${dateStr}`;
    
    console.log(`[${this.name}] Fetching BOE (TEJU) summary for date:`, dateStr);
    
    const response = await fetch(url, {
      headers: { 'Accept': 'application/xml' }
    });

    if (!response.ok) {
      throw new Error(`BOE API returned status ${response.status} for ${url}`);
    }

    const xmlText = await response.text();
    return this.parser.parse(xmlText);
  }

  async parseBankruptcies(rawData: TEJURawData): Promise<any[]> {
    const events: any[] = [];
    
    if (!rawData.sumario || !rawData.sumario.seccion) return events;

    const sections = rawData.sumario.seccion || [];
    const seccionArray = Array.isArray(sections) ? sections : [sections];

    for (const seccion of seccionArray) {
      const seccionName = seccion['@_nombre'] || seccion.nombre || "";
      
      // Los concursos de acreedores y TEJU se publican en la Sección IV. Administración de Justicia
      if (seccionName.includes("Administración de Justicia") || seccionName.includes("IV.")) {
        const departamentos = seccion.departamento || [];
        const deptoArray = Array.isArray(departamentos) ? departamentos : [departamentos];

        for (const depto of deptoArray) {
          const deptoName = depto['@_nombre'] || depto.nombre || "";
          
          // Filtramos específicamente Juzgados de lo Mercantil o de Primera Instancia
          if (deptoName.includes("Juzgados") || deptoName.includes("Mercantil")) {
            const epigrafes = depto.epigrafe || [];
            const epigArray = Array.isArray(epigrafes) ? epigrafes : [epigrafes];

            for (const epig of epigArray) {
              const epigName = epig['@_nombre'] || epig.nombre || "";
              
              // Buscamos específicamente "Concursos de acreedores"
              if (epigName.toLowerCase().includes("concursos")) {
                const items = epig.item || [];
                const itemArray = Array.isArray(items) ? items : [items];

                for (const item of itemArray) {
                  events.push({
                    cve: item['@_cve'] || item.cve,
                    titulo: item.titulo,
                    urlPdf: item.urlPdf ? `https://boe.es${item.urlPdf}` : null,
                    seccion: seccionName,
                    departamento: deptoName,
                    epigrafe: epigName
                  });
                }
              }
            }
          }
        }
      }
    }

    return events;
  }

  async normalizeBankruptcy(rawEvent: any): Promise<Partial<SourceRecord>> {
    // Títulos de ejemplo del TEJU:
    // "JUZGADO DE LO MERCANTIL N. 1 DE MADRID. Concursos de acreedores. 1234 - EMPRESA EN QUIEBRA SL."
    let companyName = "UNKNOWN";
    
    // Extracción ingenua para el MVP: Buscar el nombre de la empresa al final del título
    const titleMatch = rawEvent.titulo.match(/-\s*([A-Z0-9\s\.\,]+)$/i);
    if (titleMatch && titleMatch[1]) {
      companyName = titleMatch[1].trim();
    } else {
      // Si no tiene el formato clásico con guion, nos quedamos con el título completo temporalmente
      companyName = rawEvent.titulo;
    }

    return {
      source_name: 'TEJU',
      source_url: rawEvent.urlPdf,
      fetched_at: new Date(),
      raw_payload: rawEvent,
      normalized_payload: {
        extractedName: companyName,
        fullTitle: rawEvent.titulo,
        cve: rawEvent.cve,
        bankruptcyType: rawEvent.epigrafe // ej: "Concursos de acreedores"
      },
      status: 'PENDING'
    };
  }
}
