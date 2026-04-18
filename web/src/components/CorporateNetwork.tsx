"use client";

import React, { useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  Handle,
  Position
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Building2, User } from 'lucide-react';

// Custom Node for Companies
const CompanyNode = ({ data }: { data: { label: string, isMain?: boolean } }) => {
  return (
    <div className={`px-4 py-2 shadow-md rounded-md border-2 bg-white flex items-center gap-2 ${data.isMain ? 'border-primary' : 'border-slate-200'}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      <div className={`p-1.5 rounded-full ${data.isMain ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'}`}>
        <Building2 className="w-4 h-4" />
      </div>
      <div>
        <div className="font-bold text-xs uppercase tracking-wider">{data.label}</div>
        <div className="text-[10px] text-muted-foreground">Sociedad</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
    </div>
  );
};

// Custom Node for Administrators
const PersonNode = ({ data }: { data: { label: string, role: string } }) => {
  return (
    <div className="px-4 py-2 shadow-sm rounded-full border border-amber-200 bg-amber-50 flex items-center gap-2">
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      <div className="p-1 rounded-full bg-amber-100 text-amber-700">
        <User className="w-3 h-3" />
      </div>
      <div>
        <div className="font-semibold text-xs text-amber-900">{data.label}</div>
        <div className="text-[10px] text-amber-700/70">{data.role}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
    </div>
  );
};

const nodeTypes = {
  company: CompanyNode,
  person: PersonNode,
};

const initialNodes: Node[] = [
  // The main company we are viewing
  { id: 'c1', type: 'company', position: { x: 250, y: 50 }, data: { label: 'TECH INNOVA IBERIA S.L.', isMain: true } },
  
  // Administrators
  { id: 'p1', type: 'person', position: { x: 100, y: 150 }, data: { label: 'Juan Pérez García', role: 'Administrador Único' } },
  { id: 'p2', type: 'person', position: { x: 400, y: 150 }, data: { label: 'María López Fernández', role: 'Apoderada' } },
  
  // Other companies where they are also administrators
  { id: 'c2', type: 'company', position: { x: 0, y: 250 }, data: { label: 'INVERSIONES PÉREZ S.L.' } },
  { id: 'c3', type: 'company', position: { x: 200, y: 250 }, data: { label: 'CONSULTORÍA DIGITAL S.A.' } },
  { id: 'c4', type: 'company', position: { x: 400, y: 250 }, data: { label: 'TECH VENTURES S.L.' } },
];

const initialEdges: Edge[] = [
  { id: 'e1', source: 'c1', target: 'p1', animated: true, style: { stroke: '#94a3b8' } },
  { id: 'e2', source: 'c1', target: 'p2', animated: true, style: { stroke: '#94a3b8' } },
  
  { id: 'e3', source: 'p1', target: 'c2', style: { stroke: '#cbd5e1' } },
  { id: 'e4', source: 'p1', target: 'c3', style: { stroke: '#cbd5e1' } },
  { id: 'e5', source: 'p2', target: 'c4', style: { stroke: '#cbd5e1' } },
];

export function CorporateNetwork() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="w-full h-[400px] border rounded-xl bg-slate-50/50 overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
      >
        <Controls />
        <MiniMap zoomable pannable nodeClassName={(node) => {
          return node.type === 'company' ? 'bg-primary' : 'bg-amber-500';
        }} />
        <Background color="#e2e8f0" gap={16} />
      </ReactFlow>
    </div>
  );
}
