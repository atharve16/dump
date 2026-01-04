import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  const appStyle = {
    display: "flex",
    height: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  };

  const sidebarStyle = {
    width: "280px",
    flexShrink: 0,
  };

  const mainContentStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    gap: "20px",
  };

  const headerStyle = {
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    padding: "20px 30px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    marginBottom: "10px",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0,
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#64748b",
    marginTop: "4px",
  };

  return (
    <div style={appStyle}>
      <div style={sidebarStyle}>
        <PipelineToolbar />
      </div>
      <div style={mainContentStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>VectorShift Pipeline Builder</h1>
          <p style={subtitleStyle}>
            Drag and drop nodes to create your workflow
          </p>
        </div>
        <PipelineUI />
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
