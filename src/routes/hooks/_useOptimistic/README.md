# `useOptimistic`

> `useOptimistic` laat je de UI direct meteen de verwachte uitkomst tonen terwijl een async actie nog loopt, zodat je app sneller aanvoelt.

---

## Wat doet het?

`useOptimistic` is een React hook waarmee je tijdelijk een “optimistische” versie van state toont voordat de server bevestigt dat de actie gelukt is. Je gebruikt hem bijvoorbeeld om een like, todo of formulierwijziging direct zichtbaar te maken, terwijl de echte API-call nog bezig is. Zodra de actie klaar is, vervangt React die tijdelijke state automatisch door de echte state (of valt terug op de vorige waarde bij een fout).

---

## Signatuur

```ts
const [optimisticLikes, setOptimisticLikes] = useOptimistic(likes);
```

---

## Basisvoorbeeld

```tsx
import { useOptimistic, startTransition } from "react";

export default function EditName() {
  const [isLiked, setIsLiked] = useState(false);
  const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(isLiked);

  async function submitAction(formData) {
    startTransition(() => {
      const newIsLiked = !isLiked;
      setOptimisticIsLiked(newIsLiked);

      await updateLike(newIsLiked); // takes about 1 second for example
      setIsLiked(newIsLiked);
    });
  }

  return <button>{optimisticIsLiked ? "Liked" : "Not liked"}</button>;
}
```

---

## Wanneer gebruiken

- ✅ Als je het verwachte async resultaat alvast aan de gebruiker wilt tonen.
- ✅ Als de rollback (dus de async actie fout gaat) makkelijk te begrijpen is voor de gebruiker

## Wanneer NIET gebruiken

- ❌ Wanneer de async actie al heel snel is, dan is het daadwerlijke resultaat al bijna direct zichtbaar
- ❌ De kans op fouten relatief groot is

---

## Belangrijke regels & valkuilen

- `useOptimistic` gaat bijna altijd samen met `useTransition` (behalve bij form/server actions, die zitten bij default al in een `useTransition`)

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je het verwachte resultaat van een async actie alvast wilt tonen aan de gebruiker
> **Waarom:** Zodat de gebruiker direct resultaat ziet na de actie, ondanks dat de async actie nog niet is voltooid
> **Tip:** Gebruik deze hook alleen wanneer de async response een lange wachttijd heeft en de rollback makkelijk te begrijpen is voor de gebruiker (Zoals; like, comments en niet; forms, betalingen, toasts)
