import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ColorMode = "light" | "dark";

type LandingThemeContextValue = {
  colorMode: ColorMode;
  toggleTheme: () => void;
};

// Alterações: chave neutra para não colidir com outros apps no mesmo domínio
const LANDING_THEME_KEY = "landing_theme";

const LandingThemeContext = createContext<LandingThemeContextValue | null>(null);

export function LandingThemeContextProvider({ children }: { children: ReactNode }) {
  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    const stored = localStorage.getItem(LANDING_THEME_KEY);
    return stored === "dark" ? "dark" : "light";
  });

  const toggleTheme = useCallback(() => {
    setColorMode((current) => {
      const next: ColorMode = current === "light" ? "dark" : "light";
      localStorage.setItem(LANDING_THEME_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo<LandingThemeContextValue>(
    () => ({ colorMode, toggleTheme }),
    [colorMode, toggleTheme]
  );

  return (
    <LandingThemeContext.Provider value={value}>{children}</LandingThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- hook compartilhado com o provider
export function useLandingTheme(): LandingThemeContextValue {
  const context = useContext(LandingThemeContext);

  if (!context) {
    throw new Error("useLandingTheme deve ser usado dentro de LandingThemeContextProvider");
  }

  return context;
}
