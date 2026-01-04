import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || "GET");
  const [endpoint, setEndpoint] = useState(data?.endpoint || "");

  return (
    <BaseNode
      id={id}
      title="API"
      inputs={[{ id: "body" }]}
      outputs={[{ id: "response" }]}
    >
      <label style={{ display: "block", marginBottom: "5px" }}>
        Method:
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{ width: "100%", marginTop: "2px" }}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
      <label style={{ display: "block" }}>
        Endpoint:
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          placeholder="/api/endpoint"
          style={{ width: "100%", marginTop: "2px" }}
        />
      </label>
    </BaseNode>
  );
};
