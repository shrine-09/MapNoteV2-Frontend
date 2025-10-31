// src/App.jsx
import React, { useState, useRef } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import StickyNode from "./components/StickyNode";

const nodeTypes = { stickyNode: StickyNode };

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const zIndexRef = useRef(1);

  const randomColor = () => {
    const colors = ["#c63131ff", "#31c65aff", "#3171c6ff", "#c6a631ff", "#31c67aff"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const handleAddNode = () => {
    const id = `node-${nodes.length + 1}`;
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: "stickyNode",
        position: { x: 100 + Math.random() * 400, y: 100 + Math.random() * 400 },
        dragHandle: ".drag-bar",
        data: {
          content: "",
          colorCode: randomColor(),
          size: { width: 220, height: 220 },
          zIndex: 1,
        },
      },
    ]);
  };

  const bringNodeToFront = (clickedId) => {
    zIndexRef.current += 1;
    setNodes((nds) =>
      nds.map((n) =>
        n.id === clickedId ? { ...n, data: { ...n.data, zIndex: zIndexRef.current } } : n
      )
    );
    setSelectedNode(clickedId);
  };

  // When dragging starts, select node and bring it to front
  const handleNodeDragStart = (_, node) => {
    bringNodeToFront(node.id);
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <button
        onClick={handleAddNode}
        style={{
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 1000,
          padding: "8px 12px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        Add Node
      </button>

      <ReactFlow
        nodes={nodes.map((n) => ({
          ...n,
          selected: n.id === selectedNode, // highlight only selected node
          data: {
            ...n.data,
            bringToFront: () => bringNodeToFront(n.id), // pass to node if needed
          },
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        onNodeDragStart={handleNodeDragStart}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background gap={16} size={1} />
      </ReactFlow>
    </div>
  );
}
