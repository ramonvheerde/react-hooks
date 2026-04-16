# `useReducer`

> Kan complexe state logica verplaatsen naar een toegankelijke plek om overzicht binnnen je componenten te behouden

---

## Wat doet het?

Wanneer een component veel state-updates heeft verspreid over meerdere _event handlers\*_, kan het onoverzichtelijk worden. Met `useReducer` verplaats je alle state-logica naar één reducer-functie buiten je component. Event handlers dispatchen dan acties (wat er is gebeurd), en de reducer bepaalt hoe de state verandert.

_\*Event handlers_: functies die reageren op gebruikersinteractie zoals een klik.

## Signatuur

```ts
const [state, dispatch] = useReducer<Type>(reducer, {});
```

---

## Basisvoorbeeld

```tsx
import { useReducer } from "react";

function reducer(state, action) {
  // ...
}

function MyComponent() {
  const [state, dispatch] = useReducer(reducer, { age: 42 });
  // ...
}
```

---

## Wanneer gebruiken

- ✅ Een component heeft meerdere event handlers die allemaal state aanpassen

## Wanneer NIET gebruiken

- ❌ Simpele state zoals een toggle of een inputwaarde → gebruik gewoon `useState`

---

## Belangrijke regels & valkuilen

- De reducer moet puur zijn — geen side effects zoals API calls of `setTimeout`
- State nooit direct muteren — altijd een nieuw object/array returnen

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je component complexe state logica heeft

> **Waarom:** Om overzicht te creëren voor je state logica

> **Tip:** Bedenk vooraf goed of het gebruik van `useReducer` opweegt tegen `useState`
