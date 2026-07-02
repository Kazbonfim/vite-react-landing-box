import { Button } from "@primer/react";
import { Mail, MessageCircle, Table } from "lucide-react";
import type { LandingSectionConfig } from "../content/landingContent.ts";
import { getLoginUrl } from "../utils/appUrl.ts";
import LandingReveal from "./LandingReveal.tsx";
import LandingSection from "./LandingSection.tsx";
import ScreenshotFrame from "./ScreenshotFrame.tsx";
import styles from "../styles/landing.module.css";

const CARD_ICONS = {
  message: MessageCircle,
  table: Table,
  mail: Mail,
} as const;

type LandingBlockProps = {
  section: LandingSectionConfig;
};

// Alterações: componente genérico que renderiza qualquer bloco da landing por tipo
export default function LandingBlock({ section }: LandingBlockProps) {
  const loginUrl = getLoginUrl();

  switch (section.type) {
    case "hero":
      return (
        <LandingReveal className={styles.section} style={{ borderTop: "none" }}>
          <div className={styles.containerWide}>
            <div className={styles.heroGrid}>
              <div>
                <h1 className={styles.heroTitle}>{section.title}</h1>
                <p className={styles.heroSubtitle}>{section.subtitle}</p>
                <div className={styles.heroActions}>
                  <Button as="a" href={loginUrl} variant="primary">
                    {section.primaryCta}
                  </Button>
                  {section.secondaryCta && section.secondaryHref && (
                    <Button as="a" href={section.secondaryHref} variant="default">
                      {section.secondaryCta}
                    </Button>
                  )}
                </div>
              </div>
              <ScreenshotFrame src={section.screenshot} alt={section.screenshotAlt} />
            </div>
          </div>
        </LandingReveal>
      );

    case "cards":
      return (
        <LandingSection id={section.id} title={section.title} subtitle={section.subtitle} muted={section.muted}>
          <div className={styles.grid3}>
            {section.items.map((item) => {
              const Icon = item.icon ? CARD_ICONS[item.icon] : null;
              return (
                <article key={item.title} className={styles.card}>
                  {Icon && (
                    <div className={styles.iconWrap}>
                      <Icon size={18} aria-hidden />
                    </div>
                  )}
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardText}>{item.description}</p>
                </article>
              );
            })}
          </div>
          {section.closing && <p className={styles.closingText}>{section.closing}</p>}
        </LandingSection>
      );

    case "split":
      return (
        <LandingSection id={section.id} muted={section.muted} wide={section.wide}>
          <div className={styles.heroGrid}>
            <div>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.sectionSubtitle}>{section.body}</p>
            </div>
            <ScreenshotFrame src={section.screenshot} alt={section.screenshotAlt} />
          </div>
        </LandingSection>
      );

    case "steps":
      return (
        <LandingSection
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          muted={section.muted}
          wide={section.wide}
        >
          <div className={styles.grid3}>
            {section.items.map((item, index) => (
              <article key={item.title} className={styles.card}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.description}</p>
              </article>
            ))}
          </div>
        </LandingSection>
      );

    case "grid":
      return (
        <LandingSection
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          muted={section.muted}
          wide={section.wide}
        >
          <div className={styles.grid3}>
            {section.items.map((item) => (
              <article key={item.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.description}</p>
              </article>
            ))}
          </div>
        </LandingSection>
      );

    case "showcase":
      return (
        <LandingSection
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          muted={section.muted}
          wide={section.wide ?? true}
        >
          <div className={styles.grid3}>
            {section.items.map((item) => (
              <ScreenshotFrame
                key={item.src + item.alt}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
              />
            ))}
          </div>
        </LandingSection>
      );

    case "cta":
      return (
        <LandingReveal
          className={`${styles.section} ${styles.sectionMuted} ${styles.ctaSection}`}
        >
          <div className={styles.container}>
            <h2 className={styles.ctaTitle}>{section.title}</h2>
            <p className={styles.ctaSubtitle}>{section.subtitle}</p>
            <Button as="a" href={loginUrl} variant="primary">
              {section.cta}
            </Button>
          </div>
        </LandingReveal>
      );

    case "faq":
      return (
        <LandingSection id={section.id} title={section.title} muted={section.muted}>
          <div className={styles.faqList}>
            {section.items.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary className={styles.faqSummary}>{item.question}</summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </LandingSection>
      );

    case "pricing":
      return (
        <LandingSection id={section.id} title={section.title} muted={section.muted}>
          <div className={styles.pricingGrid}>
            {section.plans.map((plan) => (
              <article
                key={plan.id}
                className={`${styles.pricingCard} ${
                  plan.highlighted ? styles.pricingCardHighlighted : ""
                }`.trim()}
              >
                <h3 className={styles.pricingName}>{plan.name}</h3>
                <p className={styles.pricingAudience}>{plan.audience}</p>
                <p className={styles.pricingPrice}>{plan.price}</p>
                {plan.priceNote ? (
                  <p className={styles.pricingNote}>{plan.priceNote}</p>
                ) : (
                  <div className={styles.pricingNote}>&nbsp;</div>
                )}
                <ul className={styles.pricingFeatures}>
                  {plan.features.map((feature) => (
                    <li key={feature} className={styles.pricingFeature}>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  as="a"
                  href={loginUrl}
                  variant={plan.highlighted ? "primary" : "default"}
                  block
                >
                  {plan.cta}
                </Button>
              </article>
            ))}
          </div>
        </LandingSection>
      );

    case "testimonials":
      return (
        <LandingSection id={section.id} title={section.title} muted={section.muted}>
          <div className={styles.grid3}>
            {section.items.map((item) => (
              <blockquote key={item.name} className={styles.card}>
                <p className={styles.testimonialQuote}>&ldquo;{item.quote}&rdquo;</p>
                <footer>
                  <p className={styles.testimonialAuthor}>{item.name}</p>
                  <p className={styles.testimonialMeta}>
                    {item.role} · {item.company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
          {section.disclaimer && <p className={styles.disclaimer}>{section.disclaimer}</p>}
        </LandingSection>
      );

    default:
      return null;
  }
}
