import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, CheckCircle2, AlertTriangle, TrendingUp, Building, Hash, Calendar, FileText } from 'lucide-react';
import Link from 'next/link';

interface Signal {
  type: 'success' | 'warning' | 'info';
  label: string;
  icon: React.ReactNode;
}

export function CompanyHero() {
  // Demo Data (Simulando lo que vendría de Prisma)
  const company = {
    name: "TECH INNOVA IBERIA S.L.",
    taxId: "B-12345678",
    status: "Activa",
    cnae: "6201 - Actividades de programación informática",
    province: "Madrid",
    address: "Paseo de la Castellana 15, Planta 4, 28046 Madrid",
    constitutionDate: "01/02/2018",
    socialCapital: "150.000 €",
    lastBormePublication: "https://boe.es/borme/dias/2024/05/15/pdfs/BORME-A-2024-93-28.pdf"
  };
  
  const signals: Signal[] = [
    { type: 'success', label: 'Licitadora Activa', icon: <CheckCircle2 className="w-3 h-3 mr-1" /> },
    { type: 'info', label: 'Marca Reciente', icon: <TrendingUp className="w-3 h-3 mr-1" /> },
    { type: 'warning', label: 'Cambios Recientes', icon: <AlertTriangle className="w-3 h-3 mr-1" /> }
  ];

  return (
    <div className="w-full bg-white border-b pb-8 pt-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-muted-foreground mb-6">
          <ol className="flex items-center space-x-2">
            <li><Link href="/" className="hover:text-primary transition-colors">Inicio</Link></li>
            <li><span className="mx-2">/</span></li>
            <li><Link href="#" className="hover:text-primary transition-colors">{company.province}</Link></li>
            <li><span className="mx-2">/</span></li>
            <li><span className="text-foreground font-medium line-clamp-1">{company.name}</span></li>
          </ol>
        </nav>

        {/* Title & Badges */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                {company.name}
              </h1>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 uppercase tracking-wider text-[10px]">
                {company.status}
              </Badge>
            </div>

            {/* Datos Registrales Rápidos (NIF, CNAE) */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center">
                <Hash className="w-4 h-4 mr-1.5" />
                <span className="font-medium mr-1.5 text-foreground">CIF:</span>
                {company.taxId}
              </div>
              <div className="flex items-center">
                <Building className="w-4 h-4 mr-1.5" />
                <span className="font-medium mr-1.5 text-foreground">CNAE:</span>
                <Link href="#" className="hover:text-primary hover:underline">{company.cnae}</Link>
              </div>
            </div>
            
            {/* Domicilio Social */}
            <div className="flex items-start gap-4 text-sm text-muted-foreground mb-6 bg-slate-50 p-3 rounded-lg border border-slate-100 inline-block w-full max-w-2xl">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-foreground block mb-0.5">Domicilio Social Registrado</span>
                {company.address}
                <div className="mt-1.5">
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(company.address)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    Ver en mapa
                  </a>
                </div>
              </div>
            </div>

            {/* Signals (Inteligencia de Datos) */}
            <div className="flex flex-wrap gap-2">
              {signals.map((s, i) => (
                <Badge key={i} variant={s.type} className="px-3 py-1 shadow-sm">
                  {s.icon}
                  {s.label}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Quick Stats Card (Above the fold data) */}
          <Card className="w-full lg:w-80 shadow-sm border-muted bg-slate-50/50 shrink-0">
            <CardContent className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 divide-x divide-border">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Constitución
                  </span>
                  <span className="font-semibold text-foreground">{company.constitutionDate}</span>
                </div>
                <div className="flex flex-col pl-4">
                  <span className="text-xs text-muted-foreground font-medium mb-1">Capital Social</span>
                  <span className="font-semibold text-foreground">{company.socialCapital}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground font-medium block mb-2">Última Publicación Oficial</span>
                <a 
                  href={company.lastBormePublication} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-sm p-2 rounded bg-white border hover:border-primary transition-colors group"
                >
                  <span className="flex items-center gap-2 text-foreground font-medium">
                    <FileText className="w-4 h-4 text-blue-600" />
                    BORME
                  </span>
                  <span className="text-xs text-primary group-hover:underline">Ver PDF</span>
                </a>
              </div>
            </CardContent>
          </Card>

        </div>
        
        {/* SEO Autogenerated Summary */}
        <div className="mt-8 prose prose-slate prose-sm sm:prose-base max-w-none text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">{company.name}</strong>, con CIF <strong>{company.taxId}</strong>, es una sociedad mercantil con domicilio social registrado en <em>{company.address}</em>. 
            Constituida el {company.constitutionDate}, su actividad principal declarada en el Registro Mercantil se enmarca dentro del sector de {company.cnae}. 
            A nivel financiero, la empresa reporta un capital social suscrito de {company.socialCapital}. En el último año ha registrado un alto dinamismo societario, 
            destacando por su participación activa en contratos del sector público y recientes modificaciones en su órgano de administración.
          </p>
        </div>
      </div>
    </div>
  );
}
