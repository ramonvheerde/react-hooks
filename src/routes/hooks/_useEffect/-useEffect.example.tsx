import { useEffect, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useEffectReadme from "./README.md?raw";

export function UseEffectExample() {
  const [log, setLog] = useState<string[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] useEffect afgetrapt (mount)`,
    ]);
  }, []);

  useEffect(() => {
    if (count === 0) return;

    setLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] useEffect afgetrapt (Klik waarde → ${count})`,
    ]);
  }, [count]);

  return (
    <div>
      <CollapsibleReadme useStateReadme={useEffectReadme} />

      <div style={{ marginTop: "1.5rem" }}>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            padding: "0.5rem 1.25rem",
            fontSize: "1rem",
            borderRadius: 6,
            border: "1px solid #dee2e6",
            background: "#228be6",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Count: {count} (klik om effect te triggeren)
        </button>
      </div>

      <div
        style={{
          marginTop: "1rem",
          padding: "0.75rem 1rem",
          background: "#1a1a2e",
          borderRadius: 8,
          fontFamily: "monospace",
          fontSize: "0.85rem",
          color: "#0f0",
          maxHeight: 220,
          overflowY: "auto",
        }}
      >
        <div style={{ marginBottom: "0.25rem", color: "#888" }}>
          ▸ Effect log
        </div>

        {log.length === 0 ? (
          <div style={{ color: "#555" }}>Wacht op effects…</div>
        ) : (
          log.map((entry, i) => (
            <div key={i} style={{ animation: "fadeIn 0.3s ease-in" }}>
              {entry}
            </div>
          ))
        )}
      </div>
      <i style={{ paddingTop: "1rem" }}>Omdat wij in development mode werken, zullen de effects twee keer uitgevoerd worden. Een keer bij de eerste render, en een keer bij de volgende render.</i>
    </div>
  );
}
