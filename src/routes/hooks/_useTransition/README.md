# `useTransition`

> Markeert state-updates als niet-urgent, zodat zware UI-updates op de achtergrond kunnen renderen zonder de pagina te blokkeren.

---

## Wat doet het?

`useTransition` geeft je twee dingen: een `startTransition`-functie om state-updates als "Transition" te markeren, en een `isPending`-vlag om bij te houden of die update nog bezig is. Updates binnen een Transition zijn niet-blokkerend — React kan ze onderbreken als er een urgentere update binnenkomt (zoals een nieuwe klik). Dit werkt zowel met synchrone als asynchrone acties.

---

## Signatuur

```ts
const [isPending, startTransition] = useTransition();
```

- `isPending` — `true` zolang de Transition nog bezig is
- `startTransition(action)` — functie die je aanroept met een callback; alles daarbinnen wordt als Transition gemarkeerd

---

## Basisvoorbeeld

```tsx
import { useState, useTransition } from "react";

function TabContainer() {
  const [isPending, startTransition] = useTransition();
  const [tab, setTab] = useState("about");

  function selectTab(nextTab: string) {
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <>
      <button onClick={() => selectTab("posts")}>
        {isPending ? "Laden..." : "Posts"}
      </button>
      <div>{tab === "posts" && <PostsTab />}</div>
    </>
  );
}
```

---

## Wanneer gebruiken

- ✅ Wanneer een tab-switch, paginanavigatie of zware re-render de UI blokkeert
- ✅ Wanneer je een `isPending` state wilt tonen (spinner, dimmed state) zonder een volledige loading fallback
- ✅ Wanneer je `<Suspense>`-boundaries hebt en de huidige content zichtbaar wilt houden tijdens het laden van nieuwe content
- ✅ Bij async acties (zoals een server request) die je niet-blokkerend wilt afhandelen

## Wanneer NIET gebruiken

- ❌ Niet voor het updaten van text inputs — Transition updates worden onderbroken, waardoor typen kapot gaat
- ❌ Niet als je geen toegang hebt tot de `set`-functie van de state — gebruik dan `useDeferredValue`
- ❌ Niet buiten een component of custom Hook — gebruik dan de standalone `startTransition` van React

---

## Belangrijke regels & valkuilen

- ⚠️ **`startTransition` voert de callback direct uit** — de markering als Transition geldt alleen voor synchrone state-updates die erin plaatsvinden; `setTimeout` of vergelijkbare constructies vallen er buiten
- ⚠️ **State updates na `await` vereisen een extra `startTransition`** — async calls worden wel meegenomen in de Transition, maar state-updates ná een `await` moet je opnieuw in `startTransition` wikkelen
- ⚠️ **Transitions zijn interruptible** — als de gebruiker iets anders doet terwijl de Transition bezig is, gooit React de render weg en start opnieuw; ontwerp je acties hier bewust op
- ⚠️ **`isPending` blijft `true` totdat alle acties klaar zijn** — ook async acties; dit is nuttig voor feedback, maar wees bewust van de scope
- ⚠️ **Meerdere gelijktijdige Transitions worden gebundeld** — dit is een huidige beperking van React

---

## Cheatsheet samenvatting

> **Wanneer:** een state-update blokkeert de UI of veroorzaakt een ongewenste `<Suspense>` fallback  
> **Waarom:** React mag de update uitstellen en onderbreken ten gunste van urgentere interacties  
> **Tip:** gebruik `isPending` om directe feedback te geven — en vergeet niet dat state-updates ná een `await` een extra `startTransition` nodig hebben
