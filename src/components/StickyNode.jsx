// src/components/StickyNode.jsx
import React, { useState, useRef, useEffect } from "react";

export default function StickyNode({ data, selected }) {
  const [text, setText] = useState(data.content);
  const [size, setSize] = useState(data.size);

  const isResizing = useRef(false);
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleResizeMouseDown = (e) => {
    e.stopPropagation();
    isResizing.current = true;
    resizeStart.current = { x: e.clientX, y: e.clientY, width: size.width, height: size.height };
  };

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;
    const dx = e.clientX - resizeStart.current.x;
    const dy = e.clientY - resizeStart.current.y;
    setSize({
      width: Math.max(120, resizeStart.current.width + dx),
      height: Math.max(120, resizeStart.current.height + dy),
    });
  };

  const handleMouseUp = () => {
    isResizing.current = false;
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        data.bringToFront();
      }}
      style={{
        width: size.width,
        height: size.height,
        backgroundColor: data.colorCode || "#f3f3a6",
        borderRadius: 12,
        boxShadow: selected ? "0 0 0 3px #3b82f6" : "0 1px 5px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        userSelect: "none",
        overflow: "hidden",
        zIndex: data.zIndex || 1,
      }}
    >
      <div
        className="drag-bar"
        style={{
          height: 24,
          width: "100%",
          cursor: "grab",
          backgroundColor: "rgba(0,0,0,0.1)",
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
      />

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          resize: "none",
          width: "calc(100% - 16px)",
          height: "100%",
          cursor: "text",
          padding: 8,
          boxSizing: "border-box",
        }}
      />

      <div
        onMouseDown={handleResizeMouseDown}
        style={{
          width: 12,
          height: 12,
          background: "#555",
          position: "absolute",
          bottom: 4,
          right: 4,
          cursor: "se-resize",
          borderRadius: 2,
        }}
      />
    </div>
  );
}
