import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "add");

  return (
    <BaseNode
      id={id}
      title="Math"
      inputs={[{ id: "a" }, { id: "b" }]}
      outputs={[{ id: "result" }]}
    >
      <label style={{ display: "block" }}>
        Operation:
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          style={{ width: "100%", marginTop: "2px" }}
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </label>
    </BaseNode>
  );
};
