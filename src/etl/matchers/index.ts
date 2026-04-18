import { Company, SourceRecord } from '../types';

export interface MatchingResult {
  companyId: string | null;
  confidenceScore: number; // 0.0 to 1.0
  matchType: 'EXACT_NIF' | 'EXACT_NAME' | 'FUZZY_NAME' | 'MANUAL_REVIEW' | 'NEW';
  normalizedNameUsed: string;
}

/**
 * Motor de Inteligencia y Enlazado de Entidades.
 * Responsable de cruzar datos dispersos (Licitaciones sin CIF, BOE)
 * hacia nuestra tabla central de 'Companies'.
 */
export class MatcherService {
  constructor(private dbContext: any) {
    // Inject Prisma Client (or other ORM) connection here
  }

  /**
   * Main matching orchestrator
   * @param record Normalized record from any source (BOE, PLACSP, BDNS)
   */
  async matchCompany(record: SourceRecord): Promise<MatchingResult> {
    const payload = record.normalized_payload;
    if (!payload) throw new Error("Payload not normalized");

    const taxId = payload.taxId || payload.nif || payload.cif;
    const rawName = payload.extractedName || payload.companyName;

    // 1. Exact match by NIF/CIF (The golden standard - Confidence: 100%)
    if (taxId) {
      const match = await this.matchByTaxId(taxId);
      if (match) {
        return { 
          companyId: match.id, 
          confidenceScore: 1.0, 
          matchType: 'EXACT_NIF',
          normalizedNameUsed: match.normalizedName 
        };
      }
    }

    // Si no hay NIF o no existe, procedemos a normalizar el nombre
    if (rawName) {
      const normalizedName = this.normalizeCompanyName(rawName);

      // 2. Exact match by Normalized Name (Confidence: 95%)
      // Example: "TECH INNOVA S.L." -> "TECH INNOVA" === "TECH INNOVA"
      const exactNameMatch = await this.matchByExactName(normalizedName);
      if (exactNameMatch) {
        return { 
          companyId: exactNameMatch.id, 
          confidenceScore: 0.95, 
          matchType: 'EXACT_NAME',
          normalizedNameUsed: normalizedName
        };
      }

      // 3. Fuzzy matching (Levenshtein / Trigram similarity - Confidence: > 85%)
      // Útil para erratas en Licitaciones: "Ayuntamiento adjudica a TECH YNNOVA SL"
      const fuzzyMatches = await this.matchByFuzzyName(normalizedName);
      if (fuzzyMatches.length > 0) {
        const bestMatch = fuzzyMatches[0];
        
        if (bestMatch.score > 0.85) {
          return { 
            companyId: bestMatch.company.id, 
            confidenceScore: bestMatch.score, 
            matchType: 'FUZZY_NAME',
            normalizedNameUsed: normalizedName
          };
        } else if (bestMatch.score > 0.70) {
          // Dudoso. Mandar a cola de revisión humana o sistema experto secundario
          return { 
            companyId: null, 
            confidenceScore: bestMatch.score, 
            matchType: 'MANUAL_REVIEW',
            normalizedNameUsed: normalizedName
          };
        }
      }
      
      // 4. No hay match. Es una empresa nueva (Confidence: 0)
      return { 
        companyId: null, 
        confidenceScore: 0, 
        matchType: 'NEW',
        normalizedNameUsed: normalizedName
      };
    }

    // No NIF, No Name -> Failed to match
    throw new Error("Insufficient data to perform matching");
  }

  // ==========================================
  // NORMALIZATION ENGINE
  // ==========================================

  /**
   * Cleans company names for comparison.
   * Elimina formas jurídicas, signos de puntuación y espacios extra.
   * Vital para cruzar bases de datos públicas (BOE vs Licitaciones).
   */
  public normalizeCompanyName(name: string): string {
    let clean = name.toUpperCase();
    
    // 1. Quitar acentos
    clean = clean.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    // 2. Reemplazar puntuación por espacios (ej. "EMPRESA, S.L." -> "EMPRESA  S L ")
    clean = clean.replace(/[^A-Z0-9]/g, ' ');
    
    // 3. Eliminar Formas Jurídicas Comunes (con límites de palabra exacta \b)
    const legalForms = [
      'SOCIEDAD LIMITADA', 'S L', 'SL', 'S L U', 'SLU', 'SOCIEDAD LIMITADA UNIPERSONAL',
      'SOCIEDAD ANONIMA', 'S A', 'SA', 'S A U', 'SAU',
      'SOCIEDAD COOPERATIVA', 'S COOP',
      'SOCIEDAD CIVIL', 'S C',
      'UTE', 'UNION TEMPORAL DE EMPRESAS'
    ];
    
    // Ordenar de mayor a menor longitud para evitar bugs de reemplazo parcial
    legalForms.sort((a, b) => b.length - a.length);
    
    for (const form of legalForms) {
      // \b significa "word boundary", para no reemplazar "SAL" dentro de "SALAMANCA"
      const regex = new RegExp(`\\b${form}\\b`, 'g');
      clean = clean.replace(regex, '');
    }
    
    // 4. Reducir múltiples espacios a uno solo y quitar espacios en bordes
    clean = clean.replace(/\s+/g, ' ').trim();
    
    return clean;
  }

  // ==========================================
  // DATABASE STUBS (To be replaced with Prisma)
  // ==========================================

  private async matchByTaxId(taxId: string): Promise<Company | null> {
    // Ejemplo Prisma: return await this.dbContext.company.findUnique({ where: { taxId } });
    return null;
  }

  private async matchByExactName(normalizedName: string): Promise<Company | null> {
    // Ejemplo Prisma: return await this.dbContext.company.findFirst({ where: { normalizedName } });
    return null;
  }

  private async matchByFuzzyName(normalizedName: string): Promise<{company: Company, score: number}[]> {
    // Ejemplo PostgreSQL con extensión pg_trgm:
    // SELECT *, similarity(normalized_name, $1) as score FROM companies 
    // WHERE normalized_name % $1 ORDER BY score DESC LIMIT 1;
    return [];
  }
}
