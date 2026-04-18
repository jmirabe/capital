export interface SourceRecord {
  id: string;
  source_name: 'BOE' | 'BORME' | 'PLACSP' | 'BDNS' | 'OEPM' | 'TEJU' | 'OTHER';
  source_url: string;
  fetched_at: Date;
  raw_payload: any;
  normalized_payload: any;
  status: 'PENDING' | 'PROCESSED' | 'FAILED';
}

export interface Company {
  id: string;
  tax_id?: string; // NIF/CIF (if legally available)
  name: string;
  normalized_name: string;
  status: 'ACTIVE' | 'INACTIVE' | 'UNKNOWN';
  province?: string;
  constitution_date?: Date;
  cnae?: string;
  executive_summary?: string;
  created_at: Date;
  updated_at: Date;
}

export interface CompanyAlias {
  company_id: string;
  alias: string;
}

export interface OfficialEvent {
  id: string;
  company_id: string;
  date: Date;
  type: 'CONSTITUTION' | 'ADMINISTRATOR_CHANGE' | 'ADDRESS_CHANGE' | 'CAPITAL_INCREASE' | 'BANKRUPTCY' | 'OTHER';
  description: string;
  source_record_id: string;
}

export interface AdministratorRelationship {
  company_id: string;
  administrator_name: string;
  normalized_name: string;
  role: string;
  start_date?: Date;
  end_date?: Date;
  source_record_id: string;
}

export interface Trademark {
  id: string;
  company_id: string;
  sign: string; // The mark itself
  status: string; // Concedida, Denegada, etc.
  classes: string[]; // Nice classification
  application_date?: Date;
  grant_date?: Date;
  source_record_id: string;
}

export interface PublicContract {
  id: string;
  company_id: string;
  contracting_authority: string;
  amount: number;
  currency: string;
  award_date: Date;
  cpv_codes: string[];
  description: string;
  source_record_id: string;
}

export interface Grant {
  id: string;
  company_id: string;
  grantor: string;
  amount: number;
  currency: string;
  concession_date: Date;
  purpose: string;
  source_record_id: string;
}

// Interfaces for Connectors
export interface ConnectorConfig {
  baseUrl?: string;
  apiKey?: string;
  rateLimitMs: number;
  retries: number;
}

export interface BaseConnector {
  name: string;
  config: ConnectorConfig;
  init(): Promise<void>;
  healthCheck(): Promise<boolean>;
}
