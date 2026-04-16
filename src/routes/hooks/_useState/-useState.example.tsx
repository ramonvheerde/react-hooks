import { useState } from "react"
import { CollapsibleReadme } from "./-CollapsibleReadme"
import useStateReadme from "./README.md?raw"

export function UseStateExample() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <CollapsibleReadme useStateReadme={useStateReadme} />
      <p>Geklikt: {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        Klik
      </button>
    </div>
  )
}
