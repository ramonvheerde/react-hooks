import { memo, useCallback, useLayoutEffect, useRef, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useCallbackReadme from "./README.md?raw";

const cardStyle: React.CSSProperties = {
  flex: 1,
  padding: "1rem 1.25rem",
  borderRadius: 8,
  border: "1px solid #dee2e6",
  minWidth: "14rem",
  transition: "background-color 0.25s ease",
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

type MemoDemoChildProps = {
  title: string;
  description: string;
  onPing: () => void;
};

/** Tel elke render en geef een korte visuele pulse bij een nieuwe render. */
const MemoDemoChild = memo(function MemoDemoChild({
  title,
  description,
  onPing,
}: MemoDemoChildProps) {
  /* eslint-disable react-hooks/refs -- educatieve render-teller; in app-code liever vermijden */
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;
  /* eslint-enable react-hooks/refs */

  const surfaceRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = surfaceRef.current;
    if (!el) return;
    el.animate(
      [
        { backgroundColor: "#fff3cd" },
        { backgroundColor: "rgba(255, 243, 205, 0)" },
      ],
      { duration: 420, easing: "ease-out" },
    );
  });

  return (
    <div ref={surfaceRef} style={cardStyle}>
      <div style={labelStyle}>{title}</div>
      <p style={{ margin: "0 0 0.75rem", fontSize: "0.9rem", lineHeight: 1.45 }}>
        {description}
      </p>
      <div style={valueStyle}>
        Renders:{" "}
        {/* eslint-disable-next-line react-hooks/refs -- zelfde demo-teller */}
        {renderCountRef.current}
      </div>
      <p
        style={{
          margin: "0.5rem 0 0",
          fontSize: "0.75rem",
          color: "#856404",
        }}
      >
        Gele flash bij elke render van dit blok.
      </p>
      <button
        type="button"
        style={{ marginTop: "0.75rem" }}
        onClick={onPing}
      >
        Ping (parent-log)
      </button>
    </div>
  );
});

export function UseCallbackExample() {
  const [parentTick, setParentTick] = useState(0);
  const [pingLog, setPingLog] = useState<string[]>([]);

  const stableHandler = useCallback(() => {
    setPingLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString("nl-NL")}] stabiele callback`,
    ]);
  }, []);

  const unstableHandler = () => {
    setPingLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString("nl-NL")}] nieuwe functie per parent-render`,
    ]);
  };

  return (
    <div>
      <CollapsibleReadme useStateReadme={useCallbackReadme} />
      <div style={{ marginBottom: "1.5rem" }}>
        <p>
          De parent rendert opnieuw wanneer je Parent opnieuw renderen{" "}
          klikt. Beide children zijn met <code>React.memo</code> gewrapped: ze slaan een
          render over als hun props gelijk blijven.
        </p>
        <p style={{ marginBottom: 0 }}>
          Met <code>useCallback</code> blijft de functie-reference hetzelfde → het linker
          child rendert niet mee. Zonder <code>useCallback</code> is de
          handler-prop elke keer een nieuwe functie → het rechter child
          rendert wel opnieuw (gele flash + hogere teller).
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "stretch",
          marginBottom: "1.25rem",
        }}
      >
        <MemoDemoChild
          title="Met useCallback + memo"
          description="Deze handler is met useCallback gecachet (lege dependencylijst). Bij een parent re-render blijft de prop-reference gelijk."
          onPing={stableHandler}
        />
        <MemoDemoChild
          title="Zonder useCallback + memo"
          description="Deze handler wordt opnieuw aangemaakt bij elke parent-render, dus React.memo ziet een gewijzigde prop."
          onPing={unstableHandler}
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <div style={{ ...labelStyle, marginBottom: "0.35rem" }}>
          Parent state (triggert re-renders): <strong>{parentTick}</strong>
        </div>
        <button type="button" onClick={() => setParentTick((n) => n + 1)}>
          Parent opnieuw renderen
        </button>
      </div>

      <div>
        <div style={{ ...labelStyle, marginBottom: "0.35rem" }}>Log (handlers werken)</div>
        <ul
          style={{
            margin: 0,
            paddingLeft: "1.25rem",
            fontSize: "0.9rem",
            maxHeight: "8rem",
            overflow: "auto",
            border: "1px solid #e9ecef",
            borderRadius: 6,
            padding: "0.5rem 0.5rem 0.5rem 1.5rem",
          }}
        >
          {pingLog.length === 0 ? (
            <li style={{ listStyle: "none", marginLeft: "-1rem", color: "#6c757d" }}>
              Klik op Ping om te zien dat beide callbacks nog werken.
            </li>
          ) : (
            pingLog.map((line, i) => <li key={i}>{line}</li>)
          )}
        </ul>
      </div>
    </div>
  );
}
