import { useEffect } from "react";
import { ThemeProvider as PrimerThemeProvider, BaseStyles } from "@primer/react";
import { LANDING_META, LANDING_SECTIONS } from "./content/landingContent.ts";
import {
  LandingThemeContextProvider,
  useLandingTheme,
} from "./context/LandingThemeContext.tsx";
import LandingNavbar from "./components/LandingNavbar.tsx";
import LandingBlock from "./components/LandingBlock.tsx";
import LandingFooter from "./components/LandingFooter.tsx";
import styles from "./styles/landing.module.css";

// Alterações: define title e meta description da landing sem dependência de react-helmet
function useLandingMeta() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = LANDING_META.title;

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previousDescription = meta.getAttribute("content");
    meta.setAttribute("content", LANDING_META.description);

    return () => {
      document.title = previousTitle;
      if (created && meta?.parentNode) {
        meta.parentNode.removeChild(meta);
      } else if (previousDescription !== null) {
        meta?.setAttribute("content", previousDescription);
      }
    };
  }, []);
}

// Alterações: conteúdo da landing sincronizado ao tema exclusivo da página
function LandingPageContent() {
  useLandingMeta();
  const { colorMode } = useLandingTheme();

  return (
    <PrimerThemeProvider colorMode={colorMode}>
      <BaseStyles>
        <div className={styles.page}>
          <LandingNavbar />
          <main>
            {LANDING_SECTIONS.map((section, index) => (
              <LandingBlock
                key={`${section.type}-${section.id ?? index}`}
                section={section}
              />
            ))}
          </main>
          <LandingFooter />
        </div>
      </BaseStyles>
    </PrimerThemeProvider>
  );
}

// Alterações: composição da landing pública com contexto de tema isolado
export default function LandingPage() {
  return (
    <LandingThemeContextProvider>
      <LandingPageContent />
    </LandingThemeContextProvider>
  );
}
