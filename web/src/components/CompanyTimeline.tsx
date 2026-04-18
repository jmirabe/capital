import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Banknote, Briefcase, Landmark, FileText } from 'lucide-react';

export type EventType = 
  | 'CONSTITUTION' 
  | 'ADMINISTRATOR_CHANGE' 
  | 'CAPITAL_INCREASE' 
  | 'ADDRESS_CHANGE'
  | 'PUBLIC_CONTRACT'
  | 'GRANT'
  | 'TRADEMARK'
  | 'OTHER';

export interface TimelineEvent {
  id: string;
  date: Date;
  type: EventType;
  title: string;
  description?: string;
  source: string; // BOE, BDNS, PLACSP, etc.
}

interface TimelineProps {
  events: TimelineEvent[];
}

const getEventIcon = (type: EventType) => {
  switch (type) {
    case 'CONSTITUTION': return <Building2 className="w-5 h-5 text-blue-600" />;
    case 'ADMINISTRATOR_CHANGE': return <Users className="w-5 h-5 text-amber-600" />;
    case 'CAPITAL_INCREASE': return <Banknote className="w-5 h-5 text-emerald-600" />;
    case 'PUBLIC_CONTRACT': return <Landmark className="w-5 h-5 text-purple-600" />;
    case 'GRANT': return <FileText className="w-5 h-5 text-teal-600" />;
    case 'TRADEMARK': return <Briefcase className="w-5 h-5 text-indigo-600" />;
    default: return <FileText className="w-5 h-5 text-gray-500" />;
  }
};

const getEventColorClass = (type: EventType) => {
  switch (type) {
    case 'CONSTITUTION': return 'bg-blue-100 border-blue-200';
    case 'ADMINISTRATOR_CHANGE': return 'bg-amber-100 border-amber-200';
    case 'CAPITAL_INCREASE': return 'bg-emerald-100 border-emerald-200';
    case 'PUBLIC_CONTRACT': return 'bg-purple-100 border-purple-200';
    case 'GRANT': return 'bg-teal-100 border-teal-200';
    case 'TRADEMARK': return 'bg-indigo-100 border-indigo-200';
    default: return 'bg-gray-100 border-gray-200';
  }
};

export function CompanyTimeline({ events }: TimelineProps) {
  const sortedEvents = [...events].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Building2 className="w-5 h-5 text-muted-foreground" />
          Cronología Societaria
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative border-l-2 border-muted ml-3 space-y-8 mt-4">
          {sortedEvents.map((event) => (
            <div key={event.id} className="relative pl-8">
              {/* Timeline dot */}
              <div className={`absolute -left-[11px] top-1 flex items-center justify-center w-5 h-5 rounded-full border-2 bg-white ${getEventColorClass(event.type).replace('bg-', 'border-').replace('-100', '-400')}`}>
                <div className={`w-2 h-2 rounded-full ${getEventColorClass(event.type).replace('border-', 'bg-').replace('-200', '-500')}`} />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Icon Box */}
                <div className={`hidden sm:flex flex-shrink-0 items-center justify-center w-10 h-10 rounded-lg border ${getEventColorClass(event.type)}`}>
                  {getEventIcon(event.type)}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                    <h4 className="text-base font-semibold text-foreground">
                      {event.title}
                    </h4>
                    <time className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                      {event.date.toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </time>
                  </div>
                  
                  {event.description && (
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {event.description}
                    </p>
                  )}
                  
                  <div className="mt-3">
                    <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
                      Fuente: {event.source}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {sortedEvents.length === 0 && (
            <p className="text-sm text-muted-foreground pl-4">No hay eventos registrados.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
