# `useMemo`

> Zorgt ervoor dat een dure berekening niet onnodig opnieuw wordt uitgevoerd tussen re-renders, zolang de dependencies niet veranderen.

---

## Wat doet het?

Sommige berekeningen kosten relatief veel tijd, bijvoorbeeld het filteren van grote lijsten of het transformeren van complexe data.

Normaal gesproken wordt deze berekening bij iedere render opnieuw uitgevoerd, ook wanneer de gebruikte waardes niet zijn veranderd.

Met `useMemo` kan React het vorige resultaat onthouden (memoizen).
Als de dependency-waardes hetzelfde blijven, geeft React het gecachete resultaat terug in plaats van de berekening opnieuw uit te voeren.

---

## Signatuur

```ts
const cachedValue = useMemo(calculateValue, dependencies);
```

---

## Basisvoorbeeld

```tsx
import { useMemo } from "react";
import { filterTodos } from "./utils.js"; // dure berekening

export default function TodoList({ todos, theme, tab }) {
  const visibleTodos = useMemo(() => filterTodos(todos, tab), [todos, tab]);

  return (
    <div className={theme}>
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Wanneer gebruiken

- ✅ Als je een dure berekening hebt
- ✅ Als re-renders merkbaar traag worden
- ✅ Bij grote arrays, complexe filters of zware data-transformaties

## Wanneer NIET gebruiken

- ❌ Voor simpele berekeningen
- ❌ "Voor de zekerheid"

---

## Belangrijke regels & valkuilen

- Je moet `useMemo` alleen toepassen als dit een perfomance optimalisatie is.
- Het maakt de eerste render niet sneller
- Te veel `useMemo` kan code juist moeilijker leesbaar maken

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je een dure berekening hebt die tijdens re-renders performance issues veroorzaakt

> **Waarom:** Zodat React het vorige resultaat kan hergebruiken zolang de dependency-waardes niet veranderen

> **Tip:** Gebruik `useMemo` spaarzaam. Eerst meten, daarna pas optimaliseren.
