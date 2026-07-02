import LandingReveal from "./LandingReveal.tsx";
import { getLoginUrl } from "../utils/appUrl.ts";
import styles from "../styles/landing.module.css";

// Alterações: rodapé discreto da landing com links e copyright genéricos
export default function LandingFooter() {
  const year = new Date().getFullYear();
  const loginUrl = getLoginUrl();

  return (
    <LandingReveal
      as="footer"
      className={styles.section}
      style={{ borderTop: "1px solid var(--borderColor-default)" }}
    >
      <div className={styles.containerWide}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontSize: "0.875rem", color: "var(--fgColor-muted)" }}>
            © {year} Lorem Ipsum
          </span>
          <nav
            aria-label="Links do rodapé"
            style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}
          >
            <a href="#lorem" style={{ fontSize: "0.875rem", color: "var(--fgColor-muted)" }}>
              Lorem
            </a>
            <a href="#dolor" style={{ fontSize: "0.875rem", color: "var(--fgColor-muted)" }}>
              Dolor
            </a>
            <a href={loginUrl} style={{ fontSize: "0.875rem", color: "var(--fgColor-muted)" }}>
              Entrar
            </a>
          </nav>
        </div>
      </div>
    </LandingReveal>
  );
}
