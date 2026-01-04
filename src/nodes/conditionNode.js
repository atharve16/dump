import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "equals");

  return (
    <BaseNode
      id={id}
      title="Condition"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "true" }, { id: "false" }]}
    >
      <label style={{ display: "block" }}>
        Condition:
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          style={{ width: "100%", marginTop: "2px" }}
        >
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greaterThan">Greater Than</option>
          <option value="lessThan">Less Than</option>
        </select>
      </label>
    </BaseNode>
  );
};
