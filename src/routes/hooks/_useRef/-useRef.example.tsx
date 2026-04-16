import { useRef, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useRefReadme from "./README.md?raw";

const blockStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  alignItems: "flex-start",
};

export function UseRefExample() {
  const ref = useRef(0);
  const [count, setCount] = useState(0);

  function handleClick() {
    ref.current = (ref.current ?? 0) + 1;
  }

  return (
    <div>
      <CollapsibleReadme useStateReadme={useRefReadme} />
      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}
      >
        <div style={{ fontSize: "1rem" }}>
          Ref waarde: <strong>{ref.current}</strong>
        </div>

        <div style={blockStyle}>
          <span>
            Klik op de knop om de ref waarde te verhogen; dit triggert geen re-render.
          </span>
          <button type="button" onClick={handleClick}>
            Verhoog de ref waarde
          </button>
        </div>

        <div style={blockStyle}>
          <span>
            Klik op de knop om een re-render te triggeren; daarmee reset de ref-waarde in de UI.
          </span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
          >
            Trigger een re-render
          </button>
        </div>
      </div>
    </div>
  );
}
