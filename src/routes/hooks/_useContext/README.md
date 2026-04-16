# `useHookNaam`

> Geeft je toegang tot gedeelde data (context) in een component zonder props handmatig door te geven.

---

## Wat doet het?

## `useContext` laat je data lezen uit een Context die ergens hoger in de component tree is gedefinieerd. Dit voorkomt dat je props moet “doorgeven via tussenliggende componenten” (prop drilling). In plaats daarvan kan elke component direct de gedeelde waarde ophalen uit de context.

## Signatuur

```ts
const value = useContext(SomeContext);
```

`SomeContext` is het object dat je eerder met `createContext` hebt aangemaakt. De hook geeft altijd de **actuele** waarde terug — React zorgt automatisch voor updates.

---

---

## Basisvoorbeeld

```tsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function Button() {
  const theme = useContext(ThemeContext);

  return <button className={theme}>Klik mij</button>;
}

export default function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Button />
    </ThemeContext.Provider>
  );
}
```

---

## Wanneer gebruiken

- ✅ Wanneer meerdere componenten dezelfde data nodig hebben (bv. theme, user, language)
- ✅ Wanneer props door meerdere lagen doorgegeven moeten worden (prop drilling vermijden)

## Wanneer NIET gebruiken

- ❌ Voor data die alleen in één component gebruikt wordt (gebruik `useState`)
- ❌ Voor snel veranderende of complexe state-logica (kan onoverzichtelijk worden)
- ❌ Als eenvoudige props passing voldoende is

---

## Belangrijke regels & valkuilen

- Context updates zorgen ervoor dat alle consumers opnieuw renderen
- Te veel contexten kan code moeilijker leesbaar maken

---

## Cheatsheet samenvatting _(invullen bij finalisatie)_

> **Wanneer:** Als je data wilt delen tussen veel componenten zonder props door te geven

> **Waarom:** Omdat useContext directe toegang geeft tot gedeelde state in de component tree

> **Tip:** Gebruik het vooral voor globale, stabiele data zoals theme, auth of instellingen
