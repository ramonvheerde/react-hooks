import { memo, useDeferredValue, useState } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useDeferredValueReadme from "./README.md?raw";

const SlowList = memo(function SlowList({ query }: { query: string }) {
  const items: string[] = [];
  for (let i = 0; i < 5000; i++) {
    items.push(query);
  }

  // Simuleer een zware render: pure CPU-belasting per item
  for (let j = 0; j < items.length; j++) {
    let x = 0;
    for (let k = 0; k < 500; k++) {
      x += Math.sqrt(k);
    }
    items[j] = items[j] + (x > 0 ? "" : "");
  }

  return (
    <ul>
      {items.map((text, i) => (
        <li key={i}>
          {text || <em>(typ iets)</em>} — item {i + 1}
        </li>
      ))}
    </ul>
  );
});

export function UseDeferredValueExample() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <div>
      <CollapsibleReadme useStateReadme={useDeferredValueReadme} />

      <p>
        Typ snel in het zoekveld. De input blijft responsief doordat React de
        zware lijst pas bijwerkt wanneer er ruimte is.
        <br />
        De lijst wordt
        half-transparant zolang de getoonde waarde achterloopt.
      </p>

      <div>
        <label>
          Zoek:{" "}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Typ om te zoeken…"
          />
        </label>
        <br />
        <small><i>Snel typen zorgt voor een goede visuele weergave</i></small>
      </div>

      <p>
        <code>query</code>: <strong>{query || "(leeg)"}</strong>
        {" — "}
        <code>deferredQuery</code>: <strong>{deferredQuery || "(leeg)"}</strong>
        {isStale && " ⏳ achterlopend…"}
      </p>

      <div style={{ opacity: isStale ? 0.5 : 1, transition: "opacity 0.2s" }}>
        <SlowList query={deferredQuery} />
      </div>
    </div >
  );
}
