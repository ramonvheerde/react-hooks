import { useEffect, useMemo, useRef, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useMemoReadme from "./README.md?raw";

function expensiveCalculation(num: number): number {
  let result = 0;
  for (let i = 0; i < 40_000_000; i++) {
    result += Math.sqrt(num + i);
  }
  return result;
}

const cardStyle: React.CSSProperties = {
  flex: 1,
  padding: "1rem 1.25rem",
  borderRadius: 8,
  border: "1px solid #dee2e6",
  minWidth: "14rem",
};

const labelStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  color: "#6c757d",
  marginBottom: "0.25rem",
};

const valueStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 700,
  fontVariantNumeric: "tabular-nums",
};

export function UseMemoExample() {
  const [input, setInput] = useState(5);
  const [renderKey, setRenderKey] = useState(0);
  const [expensiveLogs, setExpensiveLogs] = useState<number[]>([]);
  const [display, setDisplay] = useState<{
    memoDuration: number;
    rawDuration: number;
    fromCache: boolean;
  } | null>(null);

  const prevInputRef = useRef<number | null>(null);
  const memoResult = useMemo(() => {
    setExpensiveLogs((prev) => [...prev, prev.length + 1]);
    return expensiveCalculation(input);
  }, [input]);

  useEffect(() => {
    const recomputed = prevInputRef.current !== input;
    prevInputRef.current = input;

    const start = performance.now();
    expensiveCalculation(input);
    const rawDuration = performance.now() - start;

    setDisplay({
      memoDuration: recomputed ? rawDuration : 0,
      rawDuration,
      fromCache: !recomputed,
    });
  }, [input, renderKey]);

  return (
    <div>
      <CollapsibleReadme useStateReadme={useMemoReadme} />
      <div style={{ marginBottom: "1.5rem" }}>
        <p>
          Deze demo draait dezelfde <strong>zware berekening</strong> (40 miljoen
          iteraties). Met <code>useMemo</code> wordt het resultaat gecachet
          zolang de dependency niet verandert. Zonder <code>useMemo</code> wordt
          elke keer opnieuw berekend.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
          marginBottom: "1.25rem",
        }}
      >
        <button
          type="button"
          onClick={() => setInput((n) => n + 1)}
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
          Reset useMemo cache
        </button>

        <button
          type="button"
          onClick={() => setRenderKey((n) => n + 1)}
          style={{
            padding: "0.5rem 1.25rem",
            fontSize: "1rem",
            borderRadius: 6,
            border: "1px solid #dee2e6",
            background: "#40c057",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Re-render zonder input-wijziging
        </button>
      </div>

      {display && (
        <>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "1.25rem",
            }}
          >
            <div style={{ ...cardStyle, background: "#e7f5ff" }}>
              <div style={labelStyle}>Met useMemo</div>
              <div style={{ ...valueStyle, color: "#1971c2" }}>
                {display.memoDuration.toFixed(1)} ms
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}>
                Resultaat: {memoResult.toFixed(2)}
              </div>
              {display.fromCache && (
                <span
                  style={{
                    marginTop: "0.5rem",
                    display: "inline-block",
                    padding: "0.15rem 0.5rem",
                    borderRadius: 4,
                    background: "#d3f9d8",
                    color: "#2b8a3e",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                  }}
                >
                  ✓ uit cache
                </span>
              )}
            </div>

            <div style={{ ...cardStyle, background: "#fff3bf" }}>
              <div style={labelStyle}>Zonder useMemo</div>
              <div style={{ ...valueStyle, color: "#e67700" }}>
                {display.rawDuration.toFixed(1)} ms
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}>
                Resultaat: {memoResult.toFixed(2)}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "0.75rem 1rem",
              background: "#1a1a2e",
              borderRadius: 8,
              fontFamily: "monospace",
              fontSize: "0.85rem",
              color: "#0f0",
            }}
          >
            <div style={{ color: "#888", marginBottom: "0.25rem" }}>
              ▸ Conclusie
            </div>

            {display.fromCache ? (
              <div>
                De dependency{" "}
                <code style={{ color: "#74c0fc" }}>[input]</code> is niet
                veranderd → useMemo geeft het gecachte resultaat terug in{" "}
                <strong>&lt; 1 ms</strong> terwijl de herberekening{" "}
                <strong>{display.rawDuration.toFixed(1)} ms</strong> kostte.
              </div>
            ) : (
              <div>
                De dependency{" "}
                <code style={{ color: "#74c0fc" }}>[input]</code> is veranderd →
                useMemo herberekent (
                <strong>{display.memoDuration.toFixed(1)} ms</strong>). Zonder
                memo duurde het{" "}
                <strong>{display.rawDuration.toFixed(1)} ms</strong> — beide even
                lang.
              </div>
            )}
            <div>
              {expensiveLogs.map((log) => (
                <div key={log}>Een dure berekening is uitgevoerd {log} keer</div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
