import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  inputs = [],
  outputs = [],
  children,
  style = {},
}) => {
  const getNodeColor = () => {
    const colorMap = {
      Input: "#10b981",
      Output: "#ef4444",
      LLM: "#8b5cf6",
      Text: "#3b82f6",
      Math: "#f59e0b",
      Condition: "#ec4899",
      Delay: "#06b6d4",
      Formatter: "#84cc16",
      API: "#f97316",
    };
    return colorMap[title] || "#6366f1";
  };

  const nodeColor = getNodeColor();

  const defaultStyle = {
    minWidth: 220,
    width: "auto",
    minHeight: 100,
    border: `2px solid ${nodeColor}`,
    borderRadius: "12px",
    padding: "0",
    backgroundColor: "#ffffff",
    boxShadow:
      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    transition: "all 0.2s ease",
    ...style,
  };

  const headerStyle = {
    background: `linear-gradient(135deg, ${nodeColor} 0%, ${nodeColor}dd 100%)`,
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    padding: "12px 16px",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px",
    textAlign: "center",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    borderBottom: `1px solid ${nodeColor}22`,
  };

  const contentStyle = {
    padding: "16px",
    fontSize: "13px",
    color: "#374151",
  };

  const handleStyle = {
    width: "12px",
    height: "12px",
    border: `2px solid ${nodeColor}`,
    backgroundColor: "#ffffff",
    transition: "all 0.2s ease",
  };

  return (
    <div style={defaultStyle} className="custom-node">
      {}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={input.position || Position.Left}
          id={`${id}-${input.id}`}
          style={{
            ...handleStyle,
            top:
              inputs.length > 1
                ? `${((index + 1) * 100) / (inputs.length + 1)}%`
                : "50%",
            ...input.style,
          }}
        />
      ))}

      {}
      <div style={headerStyle}>
        <span>{title}</span>
      </div>

      {}
      <div style={contentStyle}>{children}</div>

      {}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={output.position || Position.Right}
          id={`${id}-${output.id}`}
          style={{
            ...handleStyle,
            top:
              outputs.length > 1
                ? `${((index + 1) * 100) / (outputs.length + 1)}%`
                : "50%",
            ...output.style,
          }}
        />
      ))}
    </div>
  );
};
