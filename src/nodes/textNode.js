import { useState, useEffect, useCallback } from "react";
import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);

  const extractVariables = useCallback((text) => {
    const regex = /\{\{(\s*\w+\s*)\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      const varName = match[1].trim();
      if (varName && !matches.includes(varName)) {
        matches.push(varName);
      }
    }
    return matches;
  }, []);

  useEffect(() => {
    const detected = extractVariables(currText);
    setVariables(detected);
  }, [currText, extractVariables]);

  const inputHandles = variables.map((variable) => ({
    id: variable,
    position: Position.Left,
  }));

  const textLength = currText.length;
  const baseHeight = 120;
  const extraHeight = Math.floor(textLength / 40) * 20;
  const nodeHeight = Math.min(baseHeight + extraHeight, 350);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={inputHandles}
      outputs={[{ id: "output" }]}
      style={{ minHeight: nodeHeight, minWidth: 250 }}
    >
      <label style={{ display: "block" }}>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Enter text with {{variables}}"
          style={{
            width: "100%",
            minHeight: "70px",
            padding: "8px",
            fontSize: "13px",
            fontFamily: "monospace",
            border: "1.5px solid #e5e7eb",
            borderRadius: "6px",
            resize: "vertical",
          }}
        />
      </label>

      {variables.length > 0 && (
        <div
          style={{
            marginTop: "10px",
            padding: "8px",
            background: "#f0f9ff",
            borderRadius: "6px",
            fontSize: "11px",
          }}
        >
          <strong>Variables:</strong>{" "}
          {variables.map((v, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                padding: "2px 8px",
                margin: "2px",
                background: "#3b82f6",
                color: "#fff",
                borderRadius: "4px",
              }}
            >
              {v}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
