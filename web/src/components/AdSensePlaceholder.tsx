import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export function AdSensePlaceholder({ className = "" }: { className?: string }) {
  return (
    <Card className={`border-dashed border-2 border-muted bg-slate-50 flex items-center justify-center min-h-[250px] ${className}`}>
      <CardContent className="p-6 text-center text-muted-foreground">
        <p className="text-sm font-medium">Bloque Publicitario (AdSense)</p>
        <p className="text-xs mt-1">Integración In-Feed nativa</p>
      </CardContent>
    </Card>
  );
}
