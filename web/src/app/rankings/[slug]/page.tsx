import React from 'react';
import Link from 'next/link';
import { Trophy, TrendingUp, Users, MapPin, Building2, ChevronRight, BarChart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AdSensePlaceholder } from '@/components/AdSensePlaceholder';

export default function RankingPage() {
  // Demo Data for Long Tail SEO pages
  const rankingInfo = {
    title: "Empresas con más Licitaciones Públicas en 2024",
    sector: "Sector TIC y Consultoría",
    province: "Nacional",
    updated: "Hace 2 horas",
    totalCompanies: 1542,
  };

  const topCompanies = [
    { rank: 1, name: "TECH INNOVA IBERIA S.L.", contracts: 45, volume: "12.4M €", cnae: "6201", status: "Activa" },
    { rank: 2, name: "SISTEMAS AVANZADOS S.A.", contracts: 38, volume: "9.2M €", cnae: "6201", status: "Activa" },
    { rank: 3, name: "CONSULTORÍA DIGITAL S.A.", contracts: 29, volume: "5.8M €", cnae: "6202", status: "Activa" },
    { rank: 4, name: "DESARROLLOS TECNOLÓGICOS S.L.", contracts: 21, volume: "3.1M €", cnae: "6201", status: "Activa" },
    { rank: 5, name: "INNOVACIÓN TIC SLU", contracts: 18, volume: "2.4M €", cnae: "6201", status: "Activa" },
  ];

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* HEADER / NAVBAR */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="font-bold text-xl text-primary tracking-tighter">
            EMPRESIA<span className="text-foreground font-light">PRO</span>
          </Link>
          <div className="hidden sm:flex bg-slate-100 rounded-md px-4 py-1.5 w-64 text-sm text-muted-foreground items-center border">
            Buscar en rankings...
          </div>
        </div>
      </header>

      {/* HERO SECTION RANKING */}
      <div className="w-full bg-slate-900 text-white border-b pb-12 pt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex text-sm text-slate-400 mb-8">
            <ol className="flex items-center space-x-2">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><span className="hover:text-white transition-colors">Rankings</span></li>
              <li><span className="mx-2">/</span></li>
              <li><span className="text-white font-medium line-clamp-1">{rankingInfo.title}</span></li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                <Trophy className="w-3.5 h-3.5" />
                Top 100 España
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                {rankingInfo.title}
              </h1>
              <p className="text-slate-300 max-w-2xl text-lg mb-6">
                Descubre el ranking actualizado de las empresas del {rankingInfo.sector} que más volumen de negocio generan a través de la Contratación del Estado.
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {rankingInfo.province}</span>
                <span className="flex items-center"><Building2 className="w-4 h-4 mr-1.5" /> {rankingInfo.totalCompanies} empresas analizadas</span>
                <span className="flex items-center"><TrendingUp className="w-4 h-4 mr-1.5" /> Actualizado: {rankingInfo.updated}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tabla / Lista Visual del Ranking */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-slate-100 p-4 border-b flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <div className="w-12 text-center">Pos</div>
                  <div className="flex-1">Empresa</div>
                  <div className="w-24 text-right hidden sm:block">Contratos</div>
                  <div className="w-28 text-right">Volumen</div>
                  <div className="w-8"></div>
                </div>
                
                <div className="divide-y divide-border bg-white">
                  {topCompanies.map((company) => (
                    <Link href={`/empresa/${company.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`} key={company.rank} className="flex items-center justify-between p-4 sm:p-5 hover:bg-slate-50 transition-colors group">
                      
                      {/* Rank Badge */}
                      <div className="w-12 flex justify-center shrink-0">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          company.rank === 1 ? 'bg-amber-100 text-amber-700 border border-amber-200 shadow-sm' :
                          company.rank === 2 ? 'bg-slate-200 text-slate-700 border border-slate-300' :
                          company.rank === 3 ? 'bg-orange-100 text-orange-800 border border-orange-200' :
                          'bg-slate-50 text-slate-500 border border-slate-100'
                        }`}>
                          {company.rank}
                        </div>
                      </div>

                      {/* Company Info */}
                      <div className="flex-1 pl-4">
                        <div className="font-bold text-primary group-hover:underline text-base line-clamp-1">{company.name}</div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span>CNAE {company.cnae}</span>
                          <Badge variant="outline" className="text-[9px] h-4 py-0 font-normal">{company.status}</Badge>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="w-24 text-right font-medium text-slate-600 hidden sm:block shrink-0">
                        {company.contracts}
                      </div>
                      <div className="w-28 text-right font-bold text-emerald-600 shrink-0">
                        {company.volume}
                      </div>
                      
                      {/* Arrow */}
                      <div className="w-8 flex justify-end text-slate-300 group-hover:text-primary transition-colors shrink-0">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </Link>
                  ))}
                </div>
                
                <div className="p-4 bg-slate-50 border-t text-center">
                  <button className="text-sm font-semibold text-primary hover:underline">
                    Cargar 50 empresas más...
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Texto SEO Extenso */}
            <div className="bg-white p-8 rounded-xl border shadow-sm prose prose-slate max-w-none">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <BarChart className="w-5 h-5 text-primary" />
                Análisis del Sector TIC en Licitaciones (2024)
              </h2>
              <p>
                El sector de la programación y consultoría informática (CNAE 6201 y 6202) se ha consolidado como uno de los motores principales de la contratación del Estado. 
                El ranking actual refleja la capacidad de las empresas tecnológicas para adjudicarse proyectos de digitalización institucional.
              </p>
              <p>
                Destaca la concentración de adjudicaciones en las primeras 5 posiciones del ranking, acumulando más de un 40% del presupuesto licitado en el último trimestre. 
                Para aparecer en este listado, los datos han sido extraídos, cruzados y normalizados diariamente desde la Plataforma de Contratación del Sector Público (PLACSP).
              </p>
            </div>

          </div>

          {/* Right Sidebar (AdSense) */}
          <aside className="lg:col-span-1 space-y-6">
            <AdSensePlaceholder className="min-h-[250px] hidden lg:flex" />
            
            <Card>
              <CardContent className="p-5">
                <h3 className="font-bold text-sm mb-4 uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" /> Rankings Relacionados
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">
                      Empresas TIC con más Subvenciones Europeas
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">
                      Mayores adjudicatarios en la Comunidad de Madrid
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">
                      Empresas con mayor crecimiento de Capital (2024)
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <AdSensePlaceholder className="min-h-[600px] hidden lg:flex" />
          </aside>

        </div>
      </div>
    </main>
  );
}
