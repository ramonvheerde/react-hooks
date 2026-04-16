import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme";
import useContextReadme from "./README.md?raw";

type Theme = "light" | "dark";

const ThemeContext = createContext<Theme>("light");

const demoWrapStyle: React.CSSProperties = {
  marginTop: "1.5rem",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  alignItems: "flex-start",
};

/** Tussencomponent zonder theme-prop: onderliggende UI leest zelf uit context. */
function Tussenlaag({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        padding: "0.75rem",
        border: "1px dashed #adb5bd",
        borderRadius: 8,
        width: "100%",
        maxWidth: "22rem",
      }}
    >
      <span style={{ fontSize: "0.8rem", color: "#6c757d" }}>
        Tussenlaag (geen theme via props)
      </span>
      {children}
    </div>
  );
}

function ThemaPaneel() {
  const theme = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <div
      role="status"
      aria-label={`Thema uit context: ${theme}`}
      style={{
        marginTop: "0.5rem",
        padding: "1rem 1.25rem",
        borderRadius: 8,
        border: `2px solid ${isDark ? "#495057" : "#dee2e6"}`,
        background: isDark ? "#212529" : "#ffffff",
        color: isDark ? "#f8f9fa" : "#212529",
        fontWeight: 600,
      }}
    >
      useContext leest: <strong>{theme}</strong>
    </div>
  );
}

function UseContextDemo() {
  const [theme, setTheme] = useState<Theme>("light");

  return (
    <ThemeContext.Provider value={theme}>
      <div style={demoWrapStyle}>
        <p>
          De knop zit naast de context; het gekleurde vak zit dieper in de boom.
          Alleen <code>useContext</code> in het paneel zorgt dat de kleuren mee
          veranderen — zonder theme door elke laag te prop-en.
        </p>

        <Tussenlaag>
          <ThemaPaneel />
        </Tussenlaag>

        <button
          type="button"
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          Wissel thema (Provider-waarde)
        </button>
      </div>
    </ThemeContext.Provider>
  );
}

export function UseContextExample() {
  return (
    <div>
      <CollapsibleReadme useStateReadme={useContextReadme} />
      <UseContextDemo />
    </div>
  );
}
