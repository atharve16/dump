import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("https://8f5ccd7a-b316-4b41-99e8-a2aab4a258b6-00-2z4sd1zvst1v8.pike.replit.dev/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      alert(
        `Pipeline Analysis:\n\n` +
          `Number of Nodes: ${data.num_nodes}\n` +
          `Number of Edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag ? "Yes ✓" : "No ✗"}`
      );
    } catch (error) {
      alert(
        "Error: Could not connect to backend. Make sure it's running on port 8000."
      );
      console.error("Submit error:", error);
    }
  };

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
    borderTop: "2px solid #e2e8f0",
    boxShadow: "0 -2px 4px rgba(0, 0, 0, 0.05)",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    color: "#ffffff",
    border: "none",
    padding: "14px 40px",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 6px -1px rgba(99, 102, 241, 0.3)",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    fontFamily: "inherit",
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={handleSubmit}
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow =
            "0 10px 15px -3px rgba(99, 102, 241, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 4px 6px -1px rgba(99, 102, 241, 0.3)";
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};
