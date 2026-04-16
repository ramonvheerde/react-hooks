import { useId } from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useIdReadme from "./README.md?raw";

export function UseIdExample() {
  const id = useId();

  return (
    <div>
      <CollapsibleReadme useStateReadme={useIdReadme} />
      <div>
        <label>
          Wachtwoord:
          <input
            type="password"
            aria-describedby={id}
          />
        </label>

        <p
          id={id}
        >
          Het wachtwoord moet minimaal 18 karakters lang zijn
        </p>
      </div>
    </div>
  );
}
