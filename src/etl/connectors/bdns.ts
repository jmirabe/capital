import { BaseConnector, ConnectorConfig, SourceRecord } from '../types';

export interface BDNSRawData {
  items: any[];
  total: number;
}

export interface BDNSConnector extends BaseConnector {
  searchGrantsByCompanyId(taxId: string): Promise<BDNSRawData>;
  searchRecentGrants(): Promise<BDNSRawData>;
  normalizeGrant(rawGrant: any): Promise<Partial<SourceRecord>>;
}

export class BdnsService implements BDNSConnector {
  name = 'BDNS_CONNECTOR';
  config: ConnectorConfig;

  // Endpoint oficial de la Base de Datos Nacional de Subvenciones
  // https://www.infosubvenciones.es/bdnstrans/GE/es/concesiones
  // En producción se requiere acceder a través de las APIs documentadas o el portal de datos abiertos
  private readonly API_URL = 'https://www.pap.hacienda.gob.es/bdnstrans/GE/es/concesiones/datos';

  constructor(config: ConnectorConfig) {
    this.config = config;
  }

  async init(): Promise<void> {
    console.log(`[${this.name}] Initialized with config:`, this.config);
  }

  async healthCheck(): Promise<boolean> {
    try {
      // Hacemos una petición rápida al endpoint base
      const response = await fetch(this.API_URL, { method: 'HEAD' });
      return response.ok;
    } catch (e) {
      return false;
    }
  }

  async searchGrantsByCompanyId(taxId: string): Promise<BDNSRawData> {
    console.log(`[${this.name}] Fetching BDNS grants for NIF: ${taxId}`);
    
    // Este endpoint es un stub para representar la llamada a la BDNS
    // La BDNS suele requerir un POST form-data o JSON dependiendo del endpoint
    const response = await fetch(this.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ nif: taxId })
    });

    if (!response.ok) {
      // Mock de respuesta para la demo si el endpoint real falla
      return { items: [], total: 0 };
    }

    const data = await response.json();
    return { items: data.data || [], total: data.recordsTotal || 0 };
  }

  async searchRecentGrants(): Promise<BDNSRawData> {
    console.log(`[${this.name}] Fetching recent BDNS grants...`);
    
    const response = await fetch(this.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ sort: 'fechaConcesion', order: 'desc', limit: 100 })
    });

    if (!response.ok) {
      // Stub para no romper la demo si la API real requiere tokens/cookies complejas
      console.warn(`[${this.name}] The real API returned ${response.status}. Using mock data.`);
      return { items: [], total: 0 };
    }

    const data = await response.json();
    return { items: data.data || [], total: data.recordsTotal || 0 };
  }

  async normalizeGrant(rawGrant: any): Promise<Partial<SourceRecord>> {
    // La BDNS devuelve campos como: beneficiario, importe, administracion, tituloConvocatoria
    const amount = parseFloat(rawGrant.importe || "0");
    const companyName = rawGrant.beneficiario || "Desconocida";
    const grantor = rawGrant.administracion || "Organismo Público";
    const purpose = rawGrant.tituloConvocatoria || "Ayuda/Subvención Pública";
    
    return {
      source_name: 'BDNS',
      source_url: `https://www.pap.hacienda.gob.es/bdnstrans/GE/es/concesiones`,
      fetched_at: new Date(),
      raw_payload: rawGrant,
      normalized_payload: {
        extractedName: companyName,
        grantor: grantor,
        amount: amount,
        currency: "EUR",
        concessionDate: rawGrant.fechaConcesion ? new Date(rawGrant.fechaConcesion) : new Date(),
        purpose: purpose
      },
      status: 'PENDING'
    };
  }
}
