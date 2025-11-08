import React, { useState } from "react";
import { Controlled as CodeMirror } from "react-codemirror2";
import "codemirror/lib/codemirror.css";
import "codemirror/theme/material.css";
import "codemirror/mode/javascript/javascript";
import ReactFlow, { MiniMap, Controls, Background } from "reactflow";
import "reactflow/dist/style.css";

const CodeToFlowchart = () => {
  const [code, setCode] = useState("// Write your JavaScript code here");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const generateFlowchart = () => {
    try {
      const lines = code.split("\n");
      const parsedNodes = lines.map((line, i) => ({
        id: `${i}`,
        data: { label: line.trim() || "(empty)" },
        position: { x: 100, y: i * 80 },
      }));
      const parsedEdges = parsedNodes.slice(1).map((_, i) => ({
        id: `e${i}-${i + 1}`,
        source: `${i}`,
        target: `${i + 1}`,
        animated: true,
      }));

      setNodes(parsedNodes);
      setEdges(parsedEdges);
    } catch (err) {
      console.error("Error generating flowchart:", err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen p-4 bg-gray-900 text-white">
      <div className="w-full md:w-1/2 p-4">
        <h2 className="text-lg font-bold mb-2">Code Editor</h2>
        <CodeMirror
          value={code}
          options={{
            mode: "javascript",
            theme: "material",
            lineNumbers: true,
          }}
          onBeforeChange={(editor, data, value) => {
            setCode(value);
          }}
        />
        <button
          onClick={generateFlowchart}
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
        >
          Generate Flowchart
        </button>
      </div>

      <div className="w-full md:w-1/2 p-4 border-l border-gray-700">
        <h2 className="text-lg font-bold mb-2">Flowchart</h2>
        <div style={{ height: "85vh", background: "#1e1e1e", borderRadius: 8 }}>
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <MiniMap />
            <Controls />
            <Background />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
};

export default CodeToFlowchart;
