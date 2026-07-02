import { Link } from "react-router-dom";
import { Button } from "@primer/react";
import { ScrollText } from "lucide-react";
import { NAV_LINKS } from "../content/landingContent.ts";
import { getLoginUrl } from "../utils/appUrl.ts";
import LandingThemeToggle from "./LandingThemeToggle.tsx";
import navStyles from "../styles/LandingNavbar.module.css";

// Alterações: navbar genérica com links âncora e CTAs via URL externa do app
export default function LandingNavbar() {
  const loginUrl = getLoginUrl();

  return (
    <header className={navStyles.navbar}>
      <div className={navStyles.inner}>
        <Link to="/" className={navStyles.brand} aria-label="Lorem Ipsum — início">
          <ScrollText size={22} aria-hidden />
          <span>Lorem Ipsum</span>
        </Link>

        <nav className={navStyles.navLinks} aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={navStyles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={navStyles.actions}>
          <LandingThemeToggle />
          <Button as="a" href={loginUrl} variant="invisible" className={navStyles.loginLabel}>
            Entrar
          </Button>
          <Button as="a" href={loginUrl} variant="primary">
            Começar grátis
          </Button>
        </div>
      </div>
    </header>
  );
}
