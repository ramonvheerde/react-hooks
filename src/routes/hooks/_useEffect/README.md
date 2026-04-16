# `useEffect`

> Is een hook die je component kan synchroniseren met een extern systeem, zoals browser API, third-party widget, netwerk etc.

---

## Wat doet het?

De code in the useEffect wordt uitgevoerd bij de eerste render of wanneer de dependencies wijzigen. Effects zorgen ervoor dat je na rendering je component kan synchroniseren met een systeem buiten React.

---

## Signatuur

```ts
useEffect(setup, dependencies?)
```

---

## Basisvoorbeeld

```tsx
import { useState, useEffect } from "react";
import { externeConnectie } from "./extern-systeem.js";

function ChatRoom({ propId }) {
  useEffect(() => {
    const connection = externeConnectie("https://localhost:1234", propId);
    connection.connect();

    return () => {
      connection.disconnect();
    };
  }, [propId]);
}
```

Wanneer wordt de code binnen `useEffect` uitgevoerd?

1. _Bij mount_ — de Effect draait één keer wanneer ChatRoom voor het eerst op het scherm verschijnt.
2. _Bij elke render waarbij propId is veranderd_ — React draait eerst de cleanup (connection.disconnect()), daarna de setup opnieuw met de nieuwe propId.
3. _Bij unmount_ — alleen de cleanup draait één laatste keer.

---

## Wanneer gebruiken

- ✅ Wanneer je met een extern systeem moet communiceren na de eerste render
- ✅ Of wanneer je met een extern systeem moet communiceren na de wijziging van de dependency

## Wanneer NIET gebruiken

- ❌ Je hebt vaak geen `useEffect` nodig, als je niet probeert te synchroniseren met een extern systeem, heb je waarschijnlijk geen Effect nodig.

---

## Belangrijke regels & valkuilen

- Dependencies die je niet kunt "weglaten". Als die waarden later veranderen, draait je Effect niet opnieuw — hij werkt dan nog steeds met de oude, verouderde waarden
- Effects draaien alleen client-side, niet bij server rendering.

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** ...
> **Waarom:** ...
> **Tip:** Denk goed na of het gebruik van `useEffect` echt nodig is, vaak is dit niet het geval.
