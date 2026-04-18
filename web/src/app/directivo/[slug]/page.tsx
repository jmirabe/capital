import React from 'react';
import Link from 'next/link';
import { User, Building2, Calendar, MapPin, Briefcase, Clock, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AdSensePlaceholder } from '@/components/AdSensePlaceholder';

export default function AdminProfilePage() {
  // Demo Data (Simulando respuesta de Base de Datos)
  const admin = {
    name: "JUAN PÉREZ GARCÍA",
    totalActiveRoles: 2,
    totalHistoricalRoles: 5,
    firstAppointment: "12/05/2010",
    lastAppointment: "01/02/2018",
  };

  const activeCompanies = [
    {
      name: "TECH INNOVA IBERIA S.L.",
      cif: "B-12345678",
      role: "Administrador Único",
      appointed: "01/02/2018",
      province: "Madrid",
      status: "Activa",
      bormeLink: "https://boe.es/borme/dias/2018/02/10/pdfs/BORME-A-2018-93-28.pdf"
    },
    {
      name: "INVERSIONES PÉREZ S.L.",
      cif: "B-87654321",
      role: "Socio Único / Administrador",
      appointed: "15/09/2015",
      province: "Valencia",
      status: "Activa",
      bormeLink: "https://boe.es/borme/dias/2015/09/20/pdfs/BORME-A-2015-93-46.pdf"
    }
  ];

  const historicalCompanies = [
    {
      name: "ANTIGUA CONSULTORA S.A.",
      role: "Consejero",
      appointed: "12/05/2010",
      dismissed: "30/11/2014",
      bormeLink: "https://boe.es/borme/dias/2014/12/05/pdfs/BORME-A-2014-93-28.pdf"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* HEADER / NAVBAR */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="font-bold text-xl text-primary tracking-tighter">
            EMPRESIA<span className="text-foreground font-light">PRO</span>
          </Link>
          {/* Search bar placeholder */}
          <div className="hidden sm:flex bg-slate-100 rounded-md px-4 py-1.5 w-64 text-sm text-muted-foreground items-center border">
            Buscar directivo...
          </div>
        </div>
      </header>

      {/* HERO SECTION DIRECTIVO */}
      <div className="w-full bg-white border-b pb-8 pt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex text-sm text-muted-foreground mb-6">
            <ol className="flex items-center space-x-2">
              <li><Link href="/" className="hover:text-primary transition-colors">Inicio</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><span className="hover:text-primary transition-colors">Directivos</span></li>
              <li><span className="mx-2">/</span></li>
              <li><span className="text-foreground font-medium">{admin.name}</span></li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar / Icon */}
            <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center border border-amber-200 shrink-0">
              <User className="w-10 h-10 text-amber-700" />
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {admin.name}
              </h1>
              
              {/* Executive Summary SEO */}
              <div className="prose prose-sm max-w-3xl text-muted-foreground mb-4">
                <p>
                  <strong>{admin.name}</strong> es un directivo/empresario que actualmente mantiene <strong>{admin.totalActiveRoles} cargos activos</strong> en el Registro Mercantil. 
                  Su historial registral muestra vinculación con un total de {admin.totalHistoricalRoles} sociedades, habiendo iniciado su actividad registral en {admin.firstAppointment.split('/')[2]}.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                  <Briefcase className="w-3 h-3 mr-1" /> {admin.totalActiveRoles} Cargos Activos
                </Badge>
                <Badge variant="outline" className="text-slate-500">
                  <Clock className="w-3 h-3 mr-1" /> {admin.totalHistoricalRoles} Cargos Históricos
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* Cargos Activos */}
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Cargos y Sociedades Activas
              </h2>
              <div className="space-y-4">
                {activeCompanies.map((company, idx) => (
                  <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-colors">
                    <CardContent className="p-0">
                      <div className="p-5 sm:p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <Link href="/empresa/tech-innova-iberia" className="text-lg font-bold text-primary hover:underline">
                              {company.name}
                            </Link>
                            <div className="text-sm text-muted-foreground mt-1 flex items-center gap-3">
                              <span>CIF: {company.cif}</span>
                              <span>•</span>
                              <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {company.province}</span>
                            </div>
                          </div>
                          <Badge variant="success" className="bg-emerald-100 text-emerald-800 border-emerald-200">
                            {company.status}
                          </Badge>
                        </div>
                        
                        <div className="mt-4 bg-slate-50 rounded-lg p-4 border border-slate-100">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Cargo</div>
                              <div className="font-semibold text-foreground flex items-center gap-2">
                                <User className="w-4 h-4 text-amber-600" />
                                {company.role}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Nombramiento</div>
                              <div className="text-sm flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-slate-400" />
                                {company.appointed}
                              </div>
                            </div>
                            <div>
                              <a href={company.bormeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                                <FileText className="w-3 h-3" />
                                Ver BORME
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <AdSensePlaceholder className="my-8" />

            {/* Cargos Históricos (Ceses) */}
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-muted-foreground">
                <Clock className="w-5 h-5" />
                Historial de Ceses
              </h2>
              <Card className="border-dashed bg-slate-50/50">
                <CardContent className="p-0 divide-y divide-border">
                  {historicalCompanies.map((company, idx) => (
                    <div key={idx} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 grayscale-[0.5] opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
                      <div>
                        <div className="font-semibold text-foreground">{company.name}</div>
                        <div className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                          <User className="w-3 h-3" /> {company.role}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex flex-col items-end">
                          <span className="text-xs">Nombrado: {company.appointed}</span>
                          <span className="font-medium text-destructive">Cesado: {company.dismissed}</span>
                        </div>
                        <a href={company.bormeLink} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-200 rounded-md hover:bg-slate-300">
                          <FileText className="w-4 h-4 text-slate-600" />
                        </a>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>

          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <AdSensePlaceholder className="h-[250px]" />
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Resumen Geográfico</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-slate-400" /> Madrid</span>
                    <span className="font-bold">1</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-slate-400" /> Valencia</span>
                    <span className="font-bold">1</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

        </div>
      </div>
    </main>
  );
}
