# `useId`

> Deze hook gebruik je om een stabiele, unieke ID-string te genereren binnen een component, meestal om elementen aan elkaar te koppelen voor accessibility (`aria-*`, `htmlFor`, `id`).

---

## Wat doet het?

`useId` genereert een unieke én stabiele ID per hook-call binnen een component.
React maakt een `ID` die consistent blijft tussen server render en client hydration, zodat accessibility-links en SSR geen mismatch krijgen.

Dit maakt het ideaal om inputvelden, labels, helpteksten en beschrijvingen veilig aan elkaar te koppelen.

---

## Signatuur

```ts
const id = useId();
```

---

## Basisvoorbeeld

```tsx
import { useId } from "react";

function PasswordField() {
  const passwordHintId = useId();

  return (
    <>
      <label>
        Wachtwoord:
        <input type="password" aria-describedby={passwordHintId} />
      </label>

      <p id={passwordHintId}>
        Het wachtwoord moet minimaal uit 18 karakters bestaan
      </p>
    </>
  );
}
```

---

## Wanneer gebruiken

- ✅ Wanneer je een uniek ID wil genereren om zo bijvoorbeeld HTML element met elkaar te linken

## Wanneer NIET gebruiken

- ❌ Niet gebruiken als key in een lijst. Gebruik altijd een unieke waarde uit je data
- ❌ Niet gebruiken voor cache keys van `use()`. De waarde kan veranderen na een re-render

---

## Belangrijke regels & valkuilen

- Gebruik prefixing voor meerdere velden. Efficiënter dan meerdere `useId()` calls (`${id}-password`, `${id}-email`)

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** wanneer je elementen veilig wilt koppelen voor accessibility of SSR

> **Waarom:** React garandeert unieke, hydration-veilige IDs

> **Tip:** gebruik één `useId()` als prefix voor meerdere gerelateerde velden
