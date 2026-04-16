import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useReducerReadme from "./README.md?raw";
import { useReducer } from "react";

type State = {
  count: number;
  name: string;
  isAdmin: boolean;
}

type Action = {
  type: "increment" | "changeName" | "setIsAdmin";
  name?: string;
  isAdmin?: boolean;
}

/**
 * 
 * @param state - De huidige state
 * @param action - De actie die moet worden uitgevoerd
 * @returns De nieuwe state
 */
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "changeName":
      return { ...state, name: action.name ?? state.name };
    case "setIsAdmin":
      return { ...state, isAdmin: action.isAdmin ?? state.isAdmin };
    default:
      return state;
  }
}

export function UseReducerExample() {
  const [state, dispatch] = useReducer(reducer, {
    count: 0,
    name: "John",
    isAdmin: false,
  });

  return (
    <div>
      <CollapsibleReadme useStateReadme={useReducerReadme} />
      <p>Klik: {state.count}</p>
      <button type="button" onClick={() => dispatch({ type: "increment" })}>
        Klik
      </button>

      <p>Naam: {state.name}</p>
      <button type="button" onClick={() => dispatch({ type: "changeName", name: "Jane" })}>
        Naam wijzigen
      </button>

      <p>Is Admin: {state.isAdmin ? "Ja" : "Nee"}</p>
      <button type="button" onClick={() => dispatch({ type: "setIsAdmin", isAdmin: true })}>
        Admin maken
      </button>
    </div>
  )
}
