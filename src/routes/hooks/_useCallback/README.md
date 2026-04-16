# `useCallback`

> Zorgt ervoor dat een functie definitie niet onnodig opnieuw wordt uitgevoerd tussen re-renders, zolang de dependencies niet veranderen.

---

## Wat doet het?

Een child component re-rendert wanneer props veranderen.

Wanneer een parent component opnieuw rendert, worden functies opnieuw aangemaakt.
Daardoor krijgt het child component een nieuwe functie-reference als prop, waardoor het opnieuw kan renderen.

Met `useCallback` blijft dezelfde functie-reference behouden zolang dependencies niet wijzigen.
In combinatie met `React.memo` kunnen onnodige child re-renders hierdoor worden voorkomen.

---

## Signatuur

```ts
const cachedFn = useCallback(fn, dependencies);
```

---

## Basisvoorbeeld

```tsx
import { useCallback } from "react";

function ProductPage({ productId, referrer, theme }) {
  // Tell React to cache your function between re-renders...
  const handleSubmit = useCallback(
    (orderDetails) => {
      post("/product/" + productId + "/buy", {
        referrer,
        orderDetails,
      });
    },
    [productId, referrer], // ...so as long as these dependencies don't change...
  );

  return (
    <div className={theme}>
      {/* ...ShippingForm will receive the same props and can skip re-rendering */}
      <ShippingForm onSubmit={handleSubmit} />
    </div>
  );
}
```

---

## Wanneer gebruiken

- ✅ Wanneer je een functie als prop doorgeeft aan een child component
- ✅ In combinatie met React.memo
- ✅ In custom hooks APIs

## Wanneer NIET gebruiken

- ❌ Als het child component toch altijd rerendert
- ❌ Wanneer een functie buiten het component kan worden gedeclareerd

---

## Belangrijke regels & valkuilen

- Zonder React.memo vaak weinig winst
- Overmatig gebruik maakt code moeilijker leesbaar

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Wanneer je een functie als prop doorgeeft aan een child component dat geoptimaliseerd is met `React.memo`

> **Waarom:** Zodat dezelfde functie-reference behouden blijft en onnodige child re-renders kunnen worden overgeslagen

> **Tip:** u`seCallback` is vooral nuttig in combinatie met React.memo; zonder `memo` heeft het vaak weinig effect
