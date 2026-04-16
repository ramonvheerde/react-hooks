# `useRef`

> Kan een variabele definieren dat informatie "inthoud" zonder dat het zorgt voor nieuwe re-renders.

---

## Wat doet het?

Met `useRef` kun je een waarde bewaren die blijft bestaan tussen renders, zonder dat een wijziging daarvan een re-render veroorzaakt. Dit is handig wanneer je bijvoorbeeld een waarde moet opslaan die je later moet hergebruiken. Met name handig om DOM elementen te manipuleren

---

## Signatuur

```ts
const ref = useRef(initialValue);
```

---

## Basisvoorbeeld

```tsx
import { useRef } from "react";

export default function Form() {
  const inputRef = useRef(null);

  function handleClick() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus the input</button>
    </>
  );
}
```

---

## Wanneer gebruiken

- ✅ Bijhouden en manipuleren van DOM elementen
- ✅ Opslaan van andere objecten wat niet nodig is voor het re-renderen

## Wanneer NIET gebruiken

- ❌ Wanneer de waarde invloed moet hebben op de UI → gebruik `useState` in plaats daarvan

---

## Belangrijke regels & valkuilen

- `ref.current` is in de eerste render vaak `null`, omdat de DOM pas na het renderen gekoppeld wordt

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je een DOM-element wilt benaderen of een waarde wilt bewaren die niet in de UI zichtbaar hoeft te zijn en geen re-render mag veroorzaken

> **Waarom:** Omdat `useRef` een persistente waarde tussen renders bewaart zonder dat het component opnieuw rendert

> **Tip:** In tegenstelling tot `useState`, wordt de waarde van een ref direct aangepast zonder re-render
