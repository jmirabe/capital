import { CompanyHero } from "@/components/CompanyHero";
import { CompanyTimeline, TimelineEvent } from "@/components/CompanyTimeline";
import { AdSensePlaceholder } from "@/components/AdSensePlaceholder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Landmark, Users } from "lucide-react";
import { CorporateNetwork } from "@/components/CorporateNetwork";

// Mock Data for Demo
const societaryEvents: TimelineEvent[] = [
  {
    id: "1",
    date: new Date('2024-05-15'),
    type: "CAPITAL_INCREASE",
    title: "Ampliación de Capital",
    description: "Suscrito: 50.000,00 Euros. Resultante: 150.000,00 Euros.",
    source: "BORME",
  },
  {
    id: "3",
    date: new Date('2022-08-20'),
    type: "ADMINISTRATOR_CHANGE",
    title: "Cambio de Administrador",
    description: "Cese: Juan Pérez García. Nombramiento: María López Fernández.",
    source: "BORME",
  },
  {
    id: "4",
    date: new Date('2018-02-10'),
    type: "CONSTITUTION",
    title: "Constitución de la Sociedad",
    description: "Comienzo de operaciones: 01.02.2018. Objeto social: Servicios de programación informática.",
    source: "BORME",
  }
];

const publicEvents: TimelineEvent[] = [
  {
    id: "2",
    date: new Date('2023-11-02'),
    type: "PUBLIC_CONTRACT",
    title: "Adjudicación Contrato Público",
    description: "Mantenimiento de sistemas informáticos para el Ayuntamiento de Madrid. Importe de adjudicación: 120.000€ (Sin impuestos).",
    source: "PLACSP",
  },
  {
    id: "5",
    date: new Date('2021-04-12'),
    type: "GRANT",
    title: "Concesión de Subvención",
    description: "Ayudas para la digitalización de la Pyme (Kit Digital). Importe concedido: 12.000€",
    source: "BDNS",
  }
];

export default function CompanyProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar Placeholder */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto w-full flex justify-between items-center">
          <div className="font-bold text-xl text-primary tracking-tighter">EMPRESIA<span className="text-foreground font-light">PRO</span></div>
          {/* Search bar placeholder */}
          <div className="hidden sm:flex bg-slate-100 rounded-md px-4 py-1.5 w-64 text-sm text-muted-foreground items-center border">
            Buscar empresa, CIF...
          </div>
        </div>
      </header>

      <CompanyHero />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* TABS PARA EVENTOS CRONOLÓGICOS */}
            <Tabs defaultValue="societary" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="societary" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Cronología Societaria
                </TabsTrigger>
                <TabsTrigger value="public" className="flex items-center gap-2">
                  <Landmark className="w-4 h-4" />
                  Contratos y Subvenciones
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="societary" className="space-y-6 animate-in fade-in-50 duration-500">
                <CompanyTimeline events={societaryEvents} />
                <AdSensePlaceholder />
              </TabsContent>
              
              <TabsContent value="public" className="space-y-6 animate-in fade-in-50 duration-500">
                <CompanyTimeline events={publicEvents} />
                <AdSensePlaceholder />
              </TabsContent>
            </Tabs>

            {/* SECCIÓN VISUAL: RED SOCIETARIA (ÁRBOL DE ADMINISTRADORES) */}
            <section className="bg-white p-6 sm:p-8 rounded-xl border shadow-sm" id="administradores">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Users className="w-5 h-5 text-muted-foreground" />
                    Red de Administradores
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Visualiza las conexiones societarias actuales de los directivos.
                  </p>
                </div>
                <div className="mt-4 sm:mt-0 flex gap-2">
                  <span className="inline-flex items-center text-[10px] uppercase font-bold text-muted-foreground tracking-wider bg-slate-100 px-2 py-1 rounded">
                    Interactivo
                  </span>
                </div>
              </div>
              
              {/* Componente React Flow */}
              <CorporateNetwork />
              
              <div className="mt-4 text-xs text-muted-foreground bg-amber-50 text-amber-800 p-3 rounded-md border border-amber-200">
                <strong>💡 Indicador de Inteligencia:</strong> Juan Pérez García (Administrador Único) tiene cargos activos en otras 2 sociedades del sector tecnológico. Esta red ampliada sugiere un alto grado de dinamismo empresarial.
              </div>
            </section>
            
          </div>

          {/* Right Sidebar (Sticky for Desktop) */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              
              <AdSensePlaceholder className="min-h-[300px] h-[600px] hidden lg:flex" />
              
              {/* "Similar Companies" Module for Interlinking & SEO */}
              <div className="bg-white p-5 rounded-xl border shadow-sm">
                <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">
                  Empresas Similares
                </h3>
                <ul className="space-y-3">
                  <li className="text-sm">
                    <a href="#" className="font-medium text-primary hover:underline">Sistemas Avanzados S.L.</a>
                    <p className="text-xs text-muted-foreground">Madrid • 6201</p>
                  </li>
                  <li className="text-sm">
                    <a href="#" className="font-medium text-primary hover:underline">Tech Data Consulting S.A.</a>
                    <p className="text-xs text-muted-foreground">Madrid • 6201</p>
                  </li>
                  <li className="text-sm">
                    <a href="#" className="font-medium text-primary hover:underline">Innovación TIC SLU</a>
                    <p className="text-xs text-muted-foreground">Madrid • 6201</p>
                  </li>
                </ul>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
