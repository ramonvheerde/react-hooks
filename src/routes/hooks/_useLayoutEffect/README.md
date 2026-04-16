# `useLayoutEffect`

> Is een zelfde versie die wordt afgevuurd voordat the browser het scherm tekent.

---

## Wat doet het?

Met dez hook kan je bijvoorbeeld de de afmetingen van een HMTL element berekenen voordat er uberhaupt iets op het scherm getoond wordt door de browser. Het blokkeert als het ware de repaint en voorkomt flikkering wanneer `useEffect` wordt gebruikt. Let op; dit kan voor performance issues zorgen.

---

## Signatuur

```ts
useLayoutEffect(setup, dependencies?)
```

---

## Basisvoorbeeld

```tsx
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export function Demo() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [useLayout, setUseLayout] = useState(true);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  function measure() {
    const el = targetRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ top: rect.bottom + 8, left: rect.left });
  }

  // Belangrijk: hooks niet conditioneel aanroepen.
  // We roepen ze allebei aan, maar voeren er steeds maar 1 uit.
  useLayoutEffect(() => {
    if (!useLayout) return;
    measure(); // vóór paint → geen flicker
  }, [useLayout]);

  useEffect(() => {
    if (useLayout) return;
    measure(); // ná paint → kan “jump”/flicker geven
  }, [useLayout]);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={useLayout}
          onChange={(e) => {
            setUseLayout(e.target.checked);
            setPos({ top: 0, left: 0 }); // maak het verschil zichtbaar
          }}
        />{" "}
        Gebruik {useLayout ? "useLayoutEffect" : "useEffect"}
      </label>

      <div ref={targetRef} style={{ marginTop: 16, display: "inline-block" }}>
        Meet mijn positie
      </div>

      {pos && (
        <div style={{ position: "fixed", top: pos.top, left: pos.left }}>
          Tooltip
        </div>
      )}
    </div>
  );
}
```

---

## Wanneer gebruiken

- ✅ Als je layout berekeningen moet doen, voordat er browser een repaint doet.

## Wanneer NIET gebruiken

- ❌ Als een `useEffect` genoeg is

---

## Belangrijke regels & valkuilen

- Omdat `useLayoutEffect` de browser repaint blokkeert, kan deze hook voor performance issues zorgen.

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je een layout berekening wilt doen, voor dat de browser een repaint heeft gedaan
> **Waarom:** Zo zorg je ervoor dat de gebruiker geen flikkering ervaart.
> **Tip:** Gebruik met wijsheid, omdat dit de browser repaint blokkeert kan het zorgen voor performance issues
