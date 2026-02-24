"use client";

import React, { useCallback, useRef, useEffect, useState, memo } from "react";
import ReactFlow, { 
  Background, 
  Controls, 
  Node, 
  Edge, 
  useReactFlow,
  Panel,
  Handle,
  Position,
  ConnectionLineType
} from "reactflow";
import { toPng } from "html-to-image";
import dagre from "dagre";
import "reactflow/dist/style.css";

// 1. Modern Custom Node Component
const SkillNode = memo(({ data, selected }: any) => {
  const isMastered = data.status === "strong";
  const isNext = data.status === "recommended";

  return (
    <div className={`
      relative px-6 py-4 rounded-2xl transition-all duration-500 min-w-[200px]
      bg-white/80 backdrop-blur-md border-2 
      ${selected ? 'ring-4 ring-blue-500/20 scale-105 z-50' : 'shadow-sm'}
      ${isMastered ? 'border-emerald-500/30 bg-emerald-50/50' : isNext ? 'border-amber-500/30 bg-amber-50/50' : 'border-slate-200'}
    `}>
      {/* Visual Status Indicator */}
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-2 h-2 rounded-full ${isMastered ? 'bg-emerald-500 animate-pulse' : isNext ? 'bg-amber-500 animate-bounce' : 'bg-slate-300'}`} />
        <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${isMastered ? 'text-emerald-600' : isNext ? 'text-amber-600' : 'text-slate-400'}`}>
          {isMastered ? "Mastered" : isNext ? "Next Objective" : "Locked"}
        </span>
      </div>

      <h3 className="text-sm font-bold text-slate-900 tracking-tight">
        {data.label}
      </h3>

     {/* Updated Handles for better visibility */}
<Handle type="target" position={Position.Left} className="w-3 h-3 !bg-slate-400 !border-2 !border-white shadow-sm" />
<Handle type="source" position={Position.Right} className="w-3 h-3 !bg-slate-400 !border-2 !border-white shadow-sm" />
    </div>
  );
});

// 2. Refined Resource Popup
const ResourcePopup = ({ node, onClose }: any) => {
  if (!node) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xl p-8 rounded-[32px] border border-slate-200 shadow-2xl z-[60] w-80 animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-xl font-black text-slate-900 tracking-tight">{node.data.label}</h3>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">✕</button>
      </div>
      
      <div className="space-y-4">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Curated Resources</label>
        <div className="space-y-2">
          {node.data.resources?.length > 0 ? (
            node.data.resources.map((res: any, i: number) => (
              <a key={i} href={res.url} target="_blank" className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl text-blue-600 text-xs font-bold hover:bg-blue-600 hover:text-white transition-all group">
                {res.name} <span className="opacity-50 group-hover:opacity-100">↗</span>
              </a>
            ))
          ) : (
            <p className="text-xs text-slate-400 italic py-4 text-center">No resources indexed yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

// 3. Legend & Layout Logic
const Legend = () => (
  <div className="absolute top-8 right-8 bg-white/70 backdrop-blur-md p-6 rounded-[24px] border border-slate-200 z-10 shadow-xl">
    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Neural Key</h3>
    <div className="space-y-3">
      {[
        { label: "Mastered", color: "bg-emerald-500" },
        { label: "Recommended", color: "bg-amber-500" },
        { label: "Future", color: "bg-slate-300" }
      ].map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${item.color}`} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const nodeTypes = { skillNode: SkillNode };

const getLayoutedElements = (nodes: any[], edges: any[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: 'LR', nodesep: 100, ranksep: 180 }); 
  
  nodes.forEach((node) => dagreGraph.setNode(node.id, { width: 220, height: 80 }));
  edges.forEach((edge) => dagreGraph.setEdge(edge.source, edge.target));
  
  dagre.layout(dagreGraph);
  
  return nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return { 
      ...node, 
      position: { x: nodeWithPosition.x - 110, y: nodeWithPosition.y - 40 } 
    };
  });
};

export default function SkillGraph({ data }: any) {
  const { fitView } = useReactFlow();
  const graphRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  useEffect(() => {
    const timeout = setTimeout(() => fitView({ duration: 1000, padding: 0.3 }), 100);
    return () => clearTimeout(timeout);
  }, [data, fitView]);

  const onDownload = useCallback(() => {
    if (!graphRef.current) return;
    toPng(graphRef.current, {
      backgroundColor: "#f8fafc",
      filter: (n) => !['react-flow__controls', 'react-flow__panel'].some(c => n.classList?.contains(c)),
    }).then((url) => {
      const a = document.createElement('a');
      a.download = `SkillMap-${Date.now()}.png`;
      a.href = url;
      a.click();
    });
  }, []);

  // 1. Updated Edge visibility logic
const initialEdges: Edge[] = data.edges.map((edge: any) => {
  const isMastered = edge.status === "strong";
  
  return {
    id: `${edge.source}-${edge.target}`,
    source: edge.source,
    target: edge.target,
    type: ConnectionLineType.Bezier,
    // Keep mastered paths solid, animate recommended/locked paths for "flow"
    animated: !isMastered, 
    style: { 
      // Deeper colors for better contrast
      stroke: isMastered ? "#059669" : "#475569", 
      strokeWidth: isMastered ? 4 : 2, // Thicker lines for mastered paths
      opacity: isMastered ? 0.9 : 0.6, // Higher opacity so they don't fade into background
    },
  };
});

  const initialNodes: Node[] = data.nodes.map((node: any) => ({
    id: node.id,
    type: 'skillNode',
    data: { 
      label: node.id,
      status: node.status,
      resources: node.resources || []
    },
  }));

  const layoutedNodes = getLayoutedElements(initialNodes, initialEdges);

  return (
    <div ref={graphRef} className="relative h-[700px] bg-slate-50/50 rounded-[48px] border border-slate-200 overflow-hidden shadow-inner material-elevation transition-all duration-700">
      {/* Neural Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
      
      <Legend />
      
      {selectedNode && (
        <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-md z-50 animate-in fade-in duration-500" onClick={() => setSelectedNode(null)}>
          <ResourcePopup node={selectedNode} onClose={() => setSelectedNode(null)} />
        </div>
      )}

      <ReactFlow 
        nodes={layoutedNodes} 
        edges={initialEdges} 
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => setSelectedNode(node)}
        nodesConnectable={false}
        zoomOnScroll={false}
        fitView
      >
        <Background color="transparent" />
        <Controls className="!bg-white/80 !backdrop-blur-md !border-slate-200 !rounded-2xl !shadow-2xl !left-8 !bottom-8" />
        
        <Panel position="bottom-right" className="mb-8 mr-8">
          <button 
            onClick={onDownload}
            className="group relative bg-slate-900 text-white px-10 py-5 rounded-[20px] font-black uppercase tracking-[0.3em] text-[10px] overflow-hidden transition-all hover:bg-blue-600 active:scale-95 shadow-2xl"
          >
            <span className="relative z-10 flex items-center gap-2">📸 Neural Export</span>
          </button>
        </Panel>
      </ReactFlow>
    </div>
  );
}