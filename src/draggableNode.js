export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const getNodeColor = () => {
    const colorMap = {
      customInput: "#10b981",
      customOutput: "#ef4444",
      llm: "#8b5cf6",
      text: "#3b82f6",
      math: "#f59e0b",
      condition: "#ec4899",
      delay: "#06b6d4",
      formatter: "#84cc16",
      api: "#f97316",
    };
    return colorMap[type] || "#6366f1";
  };

  const nodeColor = getNodeColor();

  const nodeStyle = {
    cursor: "grab",
    minWidth: "100%",
    height: "56px",
    display: "flex",
    alignItems: "center",
    borderRadius: "10px",
    background: `linear-gradient(135deg, ${nodeColor} 0%, ${nodeColor}dd 100%)`,
    justifyContent: "center",
    flexDirection: "column",
    transition: "all 0.3s ease",
    border: `2px solid ${nodeColor}44`,
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
    padding: "8px 12px",
  };

  const labelStyle = {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "13px",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={nodeStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
      }}
      draggable
    >
      <span style={labelStyle}>{label}</span>
    </div>
  );
};
