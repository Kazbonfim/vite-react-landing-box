import type { ReactNode } from "react";
import LandingReveal from "./LandingReveal.tsx";
import styles from "../styles/landing.module.css";

type LandingSectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  muted?: boolean;
  wide?: boolean;
  className?: string;
  children: ReactNode;
};

// Alterações: wrapper padronizado das seções da landing com âncora, título e fade-in gradual
export default function LandingSection({
  id,
  title,
  subtitle,
  muted = false,
  wide = false,
  className,
  children,
}: LandingSectionProps) {
  const containerClass = wide ? styles.containerWide : styles.container;
  const sectionClass = `${styles.section} ${muted ? styles.sectionMuted : ""} ${className ?? ""}`.trim();

  return (
    <LandingReveal id={id} className={sectionClass}>
      <div className={containerClass}>
        {(title || subtitle) && (
          <header className={styles.sectionHeader}>
            {title && <h2 className={styles.sectionTitle}>{title}</h2>}
            {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </LandingReveal>
  );
}
