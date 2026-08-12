"use client";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

type GraphNode = {
  labels: string[];
  id: string;
  name: string;
  role?: string;
};

type DeveloperGraphProps = {
  developer: {
    id: string;
    name: string;
  };

  connected: GraphNode[];
};

export default function DeveloperGraph({
  developer,
  connected,
}: DeveloperGraphProps) {
  const nodes: Node[] = [
    {
      id: developer.id,
      position: {
        x: 400,
        y: 250,
      },
      data: {
        label: developer.name,
      },
      style: {
        width: 180,
        padding: 16,
        borderRadius: 12,
        border: "1px solid #52525b",
        background: "#18181b",
        color: "#fafafa",
        fontWeight: 600,
      },
    },

    ...connected.map((node, index) => ({
      id: node.id,

      position: {
        x: 120 + (index % 3) * 280,
        y: index % 2 === 0 ? 80 : 430,
      },

      data: {
        label: node.name,
      },

      style: {
        width: 160,
        padding: 14,
        borderRadius: 12,
        border: "1px solid #3f3f46",
        background: "#09090b",
        color: "#d4d4d8",
      },
    })),
  ];

  const edges: Edge[] = connected.map((node) => ({
    id: `${developer.id}-${node.id}`,
    source: developer.id,
    target: node.id,
    type: "smoothstep",
    animated: false,
  }));

  return (
    <div className="h-[600px] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />

        {/* <Controls
          style={{
            background: "#18181b",
            border: "1px solid #3f3f46",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        />

        <MiniMap
          style={{
            background: "#18181b",
            border: "1px solid #3f3f46",
          }}
          maskColor="rgba(255, 255, 255, 0.06)"
          nodeColor="#52525b"
        /> */}
      </ReactFlow>
    </div>
  );
}
