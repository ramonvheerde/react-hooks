# `useState`

> Slaat een waarde op in een component en zorgt ervoor dat React de component opnieuw rendert wanneer die waarde verandert.

---

## Wat doet het?

`useState` geeft je een stukje geheugen binnen een component. Je geeft een beginwaarde mee, deze geldt alleen voor de eerste render, en React onthoudt de huidige waarde tussen renders. Zodra je de waarde bijwerkt via de setter-functie, rendert de component opnieuw met de nieuwe waarde.

---

## Signatuur

```ts
const [value, setValue] = useState<Type>(initialValue);
```

---

## Basisvoorbeeld

```tsx
const [count, setCount] = useState(0);

return <button onClick={() => setCount(count + 1)}>Geklikt: {count}</button>;
```

---

## Wanneer gebruiken

- ✅ Een waarde die de UI beïnvloedt, zoals een teller, toggle of formulierveld
- ✅ Lokale UI-state die niet gedeeld hoeft te worden met andere componenten
- ✅ Wanneer een waardeverandering een re-render moet triggeren

## Wanneer NIET gebruiken

- ❌ Als de waarde niet zichtbaar is in de UI — gebruik dan `useRef`
- ❌ Als de state complex is met meerdere sub-waarden die samen veranderen — overweeg `useReducer`

---

## Belangrijke regels & valkuilen

- State-updates zijn asynchroon — direct na `setValue` lees je nog de oude waarde
- Gebruik de functionele vorm wanneer de nieuwe waarde afhangt van de vorige: `setCount(prev => prev + 1)`

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Lokale UI-state die een re-render moet triggeren

> **Waarom:** React onthoudt de waarde tussen renders en updatet de UI automatisch

> **Tip:** Hangt de nieuwe waarde af van de vorige? Gebruik altijd `prev => prev + 1`
