import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import styles from "../styles/landing.module.css";

type LandingRevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
};

// Alterações: revela a seção com fade-in gradual ao entrar na viewport
export default function LandingReveal({
  as: Tag = "section",
  children,
  className,
  id,
  style,
}: LandingRevealProps) {
  const ref = useRef<HTMLElement>(null);
  // Alterações: estado inicial respeita prefers-reduced-motion sem setState no effect
  const [visible, setVisible] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  const revealClass = visible
    ? `${styles.sectionReveal} ${styles.sectionRevealVisible}`
    : styles.sectionReveal;

  return (
    <Tag
      ref={ref}
      id={id}
      style={style}
      className={`${revealClass} ${className ?? ""}`.trim()}
    >
      {children}
    </Tag>
  );
}
