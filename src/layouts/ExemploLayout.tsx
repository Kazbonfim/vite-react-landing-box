import { Link, Outlet } from "react-router-dom";
import { BaseStyles, ThemeProvider } from "@primer/react";
import styles from "../styles/exemplo.module.css";

export default function ExemploLayout() {
  return (
    <ThemeProvider colorMode="light">
      <BaseStyles>
        <div className={styles.page}>
          <header className={styles.header}>
            <nav className={styles.nav} aria-label="Exemplo de navegação">
              <Link to="/" className={styles.navLink}>
                Landing
              </Link>
              <Link to="/exemplo" className={styles.navLink}>
                Lista
              </Link>
            </nav>
          </header>
          <main className={styles.main}>
            <Outlet />
          </main>
        </div>
      </BaseStyles>
    </ThemeProvider>
  );
}
