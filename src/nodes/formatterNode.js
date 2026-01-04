import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const FormatterNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || "uppercase");

  return (
    <BaseNode
      id={id}
      title="Formatter"
      inputs={[{ id: "text" }]}
      outputs={[{ id: "formatted" }]}
    >
      <label style={{ display: "block" }}>
        Format:
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          style={{ width: "100%", marginTop: "2px" }}
        >
          <option value="uppercase">UPPERCASE</option>
          <option value="lowercase">lowercase</option>
          <option value="capitalize">Capitalize</option>
          <option value="trim">Trim</option>
        </select>
      </label>
    </BaseNode>
  );
};
