# `useDeferredValue`

> Geeft een "vertraagde" versie van een waarde terug, zodat urgente UI-updates voorrang krijgen op zware re-renders.

---

## Wat doet het?

`useDeferredValue` vertelt React dat een bepaald deel van de UI mag achterlopen op de actuele state. React rendert eerst de urgente update (zoals een input), en werkt het zware onderdeel daarna bij op de achtergrond. De background re-render is interruptible — als de gebruiker intussen verder typt, gooit React die render weg en begint opnieuw.

---

## Signatuur

```ts
const deferredValue = useDeferredValue(value, initialValue?);
```

---

## Basisvoorbeeld

```tsx
import { useState, useDeferredValue, memo } from "react";

const SlowList = memo(function SlowList({ query }: { query: string }) {
  // Stel je voor: zware berekening of lange lijst
  return <div>Resultaten voor: {query}</div>;
});

function SearchPage() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {/* SlowList gebruikt de vertraagde waarde */}
      <SlowList query={deferredQuery} />
    </>
  );
}
```

---

## Wanneer gebruiken

- ✅ Wanneer een zware child-component (lijst, tabel, grafiek) typen of klikken blokkeert
- ✅ Wanneer je oude content wilt tonen terwijl nieuwe data laadt (samen met `<Suspense>`)
- ✅ Als alternatief voor debounce bij render-performance problemen

## Wanneer NIET gebruiken

- ❌ Niet als je minder netwerk requests wilt maken — gebruik dan debounce/throttle
- ❌ Niet nodig als het component al snel genoeg rendert

---

## Belangrijke regels & valkuilen

- `memo` is verplicht zonder `memo` op de child werkt de optimalisatie niet
- Geen vaste delay — React past zich aan het apparaat aan; op een snelle machine is het verschil nauwelijks merkbaar
- Geen debounce vervanging — dit stelt rendering uit, niet events of API-calls; je kunt beide combineren
- Stale UI is een feature — `query !== deferredQuery` kun je gebruiken om visueel aan te geven dat de content nog bijwerkt

---

## Cheatsheet samenvatting

> **Wanneer:** een zware child-component maakt typen of klikken traag

> **Waarom:** React geeft urgente updates voorrang en rendert de zware UI op de achtergrond

> **Tip:** combineer altijd met `memo` en gebruik `query !== deferredQuery` om stale content visueel te markeren
