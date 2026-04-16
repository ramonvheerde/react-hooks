import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useLayoutEffectReadme from "./README.md?raw";

export function UseLayoutEffectExample() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [useLayout, setUseLayout] = useState(true);
  const [containerWidth, setContainerWidth] = useState(520);
  const [tooltip, setTooltip] = useState<{ top: number; left: number } | null>(
    null
  );

  const measureKey = `${containerWidth}`;

  function measureAndPositionTooltip() {
    const el = targetRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    setTooltip({
      // Just below the target element
      top: rect.bottom + 8,
      left: rect.left,
    });
  }

  useLayoutEffect(() => {
    if (!useLayout) return;
    measureAndPositionTooltip();
  }, [useLayout, measureKey]);

  useEffect(() => {
    if (useLayout) return;
    measureAndPositionTooltip();
  }, [useLayout, measureKey]);

  return (
    <div>
      <CollapsibleReadme useStateReadme={useLayoutEffectReadme} />

      <p>
        Zet de toggle op <code>useEffect</code> en verander de breedte. Je ziet
        de tooltip heel kort op de verkeerde plek renderen (0,0) en daarna
        “springen”. Met <code>useLayoutEffect</code> gebeurt de meting vóór de
        paint, waardoor je dat geflikker niet ziet.
      </p>

      <label style={{ display: "block", marginBottom: 12 }}>
        <input
          type="checkbox"
          checked={useLayout}
          onChange={(e) => {
            setUseLayout(e.target.checked);
            setTooltip({ top: 0, left: 0 });
          }}
        />
        Gebruik {useLayout ? "useLayoutEffect" : "useEffect"}
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Breedte:
        <input
          type="range"
          min={260}
          max={820}
          value={containerWidth}
          onChange={(e) => {
            setTooltip({ top: 0, left: 0 });
            setContainerWidth(Number(e.target.value));
          }}
          style={{ width: 260, verticalAlign: "middle" }}
        />{" "}
        <code>{containerWidth}px</code>
      </label>

      <div
        style={{
          width: containerWidth,
          border: "1px solid #ddd",
          borderRadius: 12,
          padding: 16,
          background: "white",
          position: "relative",
        }}
      >
        <div
          ref={targetRef}
        >
          Meet mijn positie
        </div>

        <div style={{ height: 14 }} />
      </div>

      {tooltip && (
        <div
          style={{
            position: "fixed",
            top: tooltip.top,
            left: tooltip.left,
            background: useLayout ? "#111827" : "#7c2d12",
            color: "white",
            padding: "8px 10px",
            borderRadius: 10,
            boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
            pointerEvents: "none",
            maxWidth: 280,
          }}
        >
          {useLayout ? (
            <>
              <strong>useLayoutEffect:</strong> gemeten vóór paint (geen
              flikkering)
            </>
          ) : (
            <>
              <strong>useEffect:</strong> gemeten ná paint (tooltip springt)
            </>
          )}
        </div>
      )}
    </div>
  );
}
