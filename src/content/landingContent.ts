export type NavLink = {
  label: string;
  href: string;
};

export type TextItem = {
  title: string;
  description: string;
};

export type CardItem = TextItem & {
  icon?: "message" | "table" | "mail";
};

export type ScreenshotItem = {
  src: string;
  alt: string;
  caption?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  audience: string;
  price: string;
  priceNote?: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

type SectionBase = {
  id?: string;
  navLabel?: string;
  muted?: boolean;
  wide?: boolean;
};

export type HeroSection = SectionBase & {
  type: "hero";
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta?: string;
  secondaryHref?: string;
  screenshot: string;
  screenshotAlt: string;
};

export type CardsSection = SectionBase & {
  type: "cards";
  title: string;
  subtitle?: string;
  closing?: string;
  items: CardItem[];
};

export type SplitSection = SectionBase & {
  type: "split";
  title: string;
  body: string;
  screenshot: string;
  screenshotAlt: string;
};

export type StepsSection = SectionBase & {
  type: "steps";
  title: string;
  subtitle?: string;
  items: TextItem[];
};

export type GridSection = SectionBase & {
  type: "grid";
  title: string;
  subtitle?: string;
  items: TextItem[];
};

export type ShowcaseSection = SectionBase & {
  type: "showcase";
  title: string;
  subtitle?: string;
  items: ScreenshotItem[];
};

export type CtaSection = SectionBase & {
  type: "cta";
  title: string;
  subtitle: string;
  cta: string;
};

export type FaqSection = SectionBase & {
  type: "faq";
  title: string;
  items: FaqItem[];
};

export type PricingSection = SectionBase & {
  type: "pricing";
  title: string;
  plans: PricingPlan[];
};

export type TestimonialsSection = SectionBase & {
  type: "testimonials";
  title: string;
  disclaimer?: string;
  items: TestimonialItem[];
};

export type LandingSectionConfig =
  | HeroSection
  | CardsSection
  | SplitSection
  | StepsSection
  | GridSection
  | ShowcaseSection
  | CtaSection
  | FaqSection
  | PricingSection
  | TestimonialsSection;

// Alterações: meta genérica em Lorem Ipsum para landing portátil
export const LANDING_META = {
  title: "Lorem Ipsum — Dolor sit amet consectetur",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
};

// Alterações: seções ativas com Lorem Ipsum — demonstra todos os tipos de bloco
export const LANDING_SECTIONS: LandingSectionConfig[] = [
  {
    type: "hero",
    title: "Lorem ipsum dolor sit amet.",
    subtitle:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    primaryCta: "Lorem ipsum",
    secondaryCta: "Dolor sit amet",
    secondaryHref: "#lorem",
    screenshot: "/placeholder.svg",
    screenshotAlt: "Lorem ipsum dolor sit amet consectetur adipiscing",
  },
  {
    type: "cards",
    id: "problema",
    title: "Sed ut perspiciatis unde omnis?",
    closing:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
    muted: true,
    items: [
      {
        icon: "message",
        title: "Lorem ipsum",
        description:
          "Dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero.",
      },
      {
        icon: "table",
        title: "Consectetur",
        description:
          "Sed cursus ante dapibus diam. Sed nisi nulla quis sem at nibh elementum imperdiet.",
      },
      {
        icon: "mail",
        title: "Adipiscing elit",
        description:
          "Duis sagittis ipsum. Praesent mauris fusce nec tellus sed augue semper porta.",
      },
    ],
  },
  {
    type: "split",
    title: "Ut enim ad minim veniam.",
    body: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    screenshot: "/placeholder.svg",
    screenshotAlt: "Excepteur sint occaecat cupidatat non proident",
  },
  {
    type: "steps",
    id: "lorem",
    navLabel: "Lorem",
    title: "Sunt in culpa qui officia.",
    muted: true,
    items: [
      {
        title: "Deserunt mollit",
        description:
          "Anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.",
      },
      {
        title: "Accusantium doloremque",
        description:
          "Laudantium totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
      },
      {
        title: "Quasi architecto",
        description:
          "Beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas.",
      },
    ],
  },
  {
    type: "showcase",
    id: "dolor",
    navLabel: "Dolor",
    title: "Neque porro quisquam est.",
    subtitle: "Qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    wide: true,
    items: [
      {
        src: "/placeholder.svg",
        alt: "Lorem ipsum dolor sit amet",
        caption: "Sed ut perspiciatis unde omnis",
      },
      {
        src: "/placeholder.svg",
        alt: "Consectetur adipiscing elit",
        caption: "Nemo enim ipsam voluptatem",
      },
      {
        src: "/placeholder.svg",
        alt: "Sed do eiusmod tempor",
        caption: "Ut enim ad minima veniam",
      },
    ],
  },
  {
    type: "grid",
    id: "beneficios",
    navLabel: "Benefícios",
    title: "Quis autem vel eum iure.",
    items: [
      {
        title: "Repudiandae sint",
        description:
          "Et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus.",
      },
      {
        title: "Ut aut reiciendis",
        description:
          "Voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
      },
      {
        title: "Nam libero tempore",
        description:
          "Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime.",
      },
    ],
  },
  {
    type: "grid",
    id: "recursos",
    navLabel: "Recursos",
    title: "Placeat facere possimus.",
    subtitle: "Omnis voluptas assumenda est, omnis dolor repellendus.",
    muted: true,
    items: [
      {
        title: "Temporibus autem",
        description:
          "Quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.",
      },
      {
        title: "Itaque earum rerum",
        description:
          "Hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias.",
      },
      {
        title: "Consequatur aut",
        description:
          "Perferendis doloribus asperiores repellat. At vero eos et accusamus et iusto odio.",
      },
    ],
  },
  {
    type: "faq",
    id: "faq",
    navLabel: "FAQ",
    title: "Dignissimos ducimus blanditiis.",
    items: [
      {
        question: "Lorem ipsum dolor sit amet?",
        answer:
          "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        question: "Ut enim ad minim veniam?",
        answer:
          "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      },
      {
        question: "Duis aute irure dolor?",
        answer:
          "In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      },
    ],
  },
  {
    type: "pricing",
    id: "planos",
    navLabel: "Planos",
    title: "Excepteur sint occaecat.",
    muted: true,
    plans: [
      {
        id: "starter",
        name: "Lorem",
        audience: "Dolor sit amet consectetur",
        price: "R$ 0",
        priceNote: "adipiscing elit",
        features: [
          "Sed do eiusmod tempor",
          "Incididunt ut labore",
          "Et dolore magna aliqua",
        ],
        cta: "Lorem ipsum",
      },
      {
        id: "business",
        name: "Ipsum",
        audience: "Ut enim ad minim veniam",
        price: "Sob consulta",
        features: [
          "Quis nostrud exercitation",
          "Ullamco laboris nisi",
          "Ut aliquip ex ea commodo",
        ],
        cta: "Dolor sit amet",
        highlighted: true,
      },
    ],
  },
  {
    type: "testimonials",
    id: "depoimentos",
    title: "Quis autem vel eum iure reprehenderit.",
    disclaimer: "Depoimentos fictícios — Lorem Ipsum placeholder.",
    muted: true,
    items: [
      {
        quote:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
        name: "Lorem Ipsum",
        role: "Dolor sit",
        company: "Amet Corp",
      },
      {
        quote:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
        name: "Consectetur Elit",
        role: "Sed do",
        company: "Eiusmod Ltda",
      },
      {
        quote:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
        name: "Adipiscing Sit",
        role: "Amet con",
        company: "Sectetur SA",
      },
    ],
  },
  {
    type: "cta",
    title: "Nam libero tempore, cum soluta nobis est eligendi.",
    subtitle:
      "Optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
    cta: "Lorem ipsum dolor",
    muted: true,
  },
];

// Alterações: links da navbar derivados das seções que expõem âncora
export const NAV_LINKS: NavLink[] = LANDING_SECTIONS.filter(
  (section): section is LandingSectionConfig & { id: string; navLabel: string } =>
    Boolean(section.id && section.navLabel)
).map((section) => ({
  label: section.navLabel,
  href: `#${section.id}`,
}));
