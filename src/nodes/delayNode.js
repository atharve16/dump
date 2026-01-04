import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || "1000");

  return (
    <BaseNode
      id={id}
      title="Delay"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
    >
      <label style={{ display: "block" }}>
        Delay (ms):
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(e.target.value)}
          style={{ width: "100%", marginTop: "2px" }}
          min="0"
        />
      </label>
    </BaseNode>
  );
};
