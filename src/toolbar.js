import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  const toolbarStyle = {
    background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
    padding: "20px 16px",
    height: "100vh",
    overflowY: "auto",
    borderRight: "1px solid #334155",
    boxShadow: "4px 0 6px -1px rgba(0, 0, 0, 0.1)",
  };

  const headerStyle = {
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "20px",
    textAlign: "center",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    borderBottom: "2px solid #3b82f6",
    paddingBottom: "12px",
  };

  const sectionStyle = {
    marginTop: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };

  const sectionTitleStyle = {
    color: "#94a3b8",
    fontSize: "11px",
    fontWeight: "600",
    marginBottom: "8px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  return (
    <div style={toolbarStyle}>
      <div style={headerStyle}>Node Library</div>

      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>I/O Nodes</div>
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="customOutput" label="Output" />
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Processing</div>
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="formatter" label="Formatter" />
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Logic & Math</div>
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="condition" label="Condition" />
        <DraggableNode type="delay" label="Delay" />
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Integration</div>
        <DraggableNode type="api" label="API" />
      </div>
    </div>
  );
};
