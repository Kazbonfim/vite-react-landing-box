import { IconButton } from "@primer/react";
import { MoonIcon, SunIcon } from "@primer/octicons-react";
import { useLandingTheme } from "../context/LandingThemeContext.tsx";

// Alterações: toggle de tema exclusivo da landing
export default function LandingThemeToggle() {
  const { colorMode, toggleTheme } = useLandingTheme();

  return (
    <IconButton
      icon={colorMode === "light" ? MoonIcon : SunIcon}
      aria-label={
        colorMode === "light" ? "Ativar modo escuro" : "Ativar modo claro"
      }
      variant="invisible"
      onClick={toggleTheme}
    />
  );
}
