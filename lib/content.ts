export const siteContent = {
  name: { first: "Mohammad", last: "Jabata" },
  title: "Mohammad Jabata — Robotics × Software × AI",
  description:
    "18 y/o robotics science freshman at JUST, Jordan. Building full-stack AI tools, RAG pipelines, and socially assistive robotics.",
  tagline:
    "18 y/o robotics science freshman at JUST, Jordan. I build full-stack AI tools, break them at 2am, and ship them anyway.",
  eyebrow: "Robotics × Software × AI",
  footer: "Built with motion",
  links: {
    github: "https://github.com/msjabata25",
    portfolio: "https://msjabata25.github.io/",
  },
  nav: {
    about: "About",
    work: "Work",
    cta: "Let's Talk",
  },
  about: {
    headline: "Still a freshman. Shipping anyway.",
    lead: "Hey, I'm Mohammad — robotics science student at JUST. I learned what a POST request was maybe six months ago and now I'm building full-stack AI security tools that impress faculty.",
    paragraphs: [
      "I don't wait for class to teach me things — I just build, break everything completely, then fix it at 2am. My debugging process: stare at it, give up, come back, find a typo. Very advanced.",
      "Currently deep into FastAPI, RAG pipelines, and trying to write Python that doesn't make senior devs cry. Progress: mixed.",
    ],
    skills: [
      "Python",
      "C++",
      "JavaScript",
      "FastAPI",
      "RAG",
      "Semgrep",
      "Gemini",
      "Supabase",
    ],
    stats: [
      { value: "JUST", label: "University" },
      { value: "2025", label: "Freshman" },
      { value: "🇯🇴", label: "Jordan" },
      { value: "Open", label: "To Opportunities" },
    ],
    awards: [
      {
        title: "English Language Olympics",
        description:
          "National-level competition sponsored by the U.S. Embassy. Yes, I was that kid. No, I will not elaborate.",
      },
      {
        title: "First Lego League (FLL)",
        description:
          "Built robots out of Legos and competed internationally. It was exactly as fun as it sounds and I'd do it again.",
      },
      {
        title: "Science & Arts Fair",
        description:
          "Showed up, made something, presented it confidently. Character-building experience. On the résumé it goes.",
      },
    ],
    participations: [
      {
        title: "IEEE IES",
        description:
          "Member of the Industrial Electronics Society on campus.",
      },
      {
        title: "Socially Assistive Robotics",
        description:
          "Building robots for autistic children — dual-role AI as companion and passive clinical observer.",
      },
      {
        title: "Quran Center Instructor",
        description: "Teaching at a Quran center — Mondays and Thursdays.",
      },
    ],
  },
  contact: {
    headline: "Let's Talk",
    instruction:
      "Enter your email, then your message — press Enter after each step to transmit to my inbox.",
    terminalTitle: "transmission@jabata",
    welcomeLine: "> secure channel open. identify yourself.",
    messageIntroLine: "> identity confirmed. enter your message.",
    prompts: {
      email: { label: "> enter email: ", phase: "email" as const },
      message: { label: "> enter message: ", phase: "message" as const },
    },
  },
} as const;

export type NavSection = "about" | "work" | "contact";
