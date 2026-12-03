export const DATA = {
  nav: {
    badge: "SM",
    name: "Samuel Michael",
    links: [
      { label: "Work", href: "#work" },
      { label: "Stack", href: "#stack" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // Put your PDF in "public/assets/". Currently resolves to /assets/resume.pdf
  resume: { label: "Resume", href: "assets/resume.pdf" },

  hero: {
    status: { show: true, text: "Open to opportunities" },

    headline: "Backend-focused developer building <em>reliable software.</em>",

    sub: "I build APIs, developer tools and full-stack products in JavaScript and the MERN stack. Backend first, because the data model and the API are the parts that have to keep working long after the UI is rewritten.",

    meta: [
      "JavaScript / TypeScript",
      "Node.js · Express · MongoDB",
      "React · Vite",
      "Postgres · Redis",
    ],

    actions: [
      { label: "View my work", href: "#work", variant: "primary" },
      { label: "Get in touch", href: "#contact", variant: "ghost" },
    ],
  },

  projectsEyebrow: "01 / Selected work",
  projectsTitle: "Things I've built",

  projects: [
    {
      title: "Tracecode",
      former: "formerly Prism",
      description:
        'A local-first CLI that indexes your git history and code structure, so you can ask "why does this code exist?" and "what will this break?" without leaving the terminal. Built for developers onboarding into codebases they did not write.',
      tags: ["Node.js", "TypeScript", "SQLite", "Git", "AST parsing"],
      stats: [
        { value: "Local-first", label: "no server or account" },
        { value: "3 output modes", label: "terminal, JSON, HTML" },
        { value: "163 npm downloads", label: "installs to date" },
      ],
      links: [
        { label: "GitHub ↗", href: "https://github.com/Ayomidade/prism" },
        {
          label: "npm ↗",
          href: "https://www.npmjs.com/package/tracecode",
        },
      ],
    },

    {
      title: "Atelier",
      former: "formerly Tàilé",
      description:
        "An operations platform for independent tailors and small fashion houses: an Express and MongoDB API with a React client, replacing the spreadsheets and scattered DMs that run a one-person studio.",
      tags: ["Express", "MongoDB", "React", "Vite"],
      stats: [
        { value: "Deployed", label: "live on Vercel" },
        { value: "3 studios using it", label: "real adoption" },
      ],
      links: [
        { label: "GitHub ↗", href: "https://github.com/Ayomidade/TAILE" },
        { label: "Live demo ↗", href: "https://taile-one.vercel.app/" },
      ],
    },

    {
      title: "Conclave",
      description:
        "A team messaging app built around rooms, decisions and tasks. Built as a team project. I own most of the messaging backend: real-time delivery and presence over Socket.IO and Redis, a re-runnable PostgreSQL migration runner, refresh-token rotation with revocable sessions, read receipts and a sync log, plus uploads, mentions, reactions and the tasks API.",
      tags: ["Node.js", "PostgreSQL", "Socket.IO", "Redis", "React"],
      stats: [
        { value: "Team project", label: "I own the messaging backend" },
        { value: "Deployed", label: "first release shipped" },
      ],
      links: [
        {
          label: "GitHub ↗",
          href: "https://github.com/conclave-admin/conclave-main",
        },
        { label: "Live demo ↗", href: "https://conclave.com.ng/" },
      ],
    },

    {
      title: "Queue Management System",
      description:
        "A multi-branch queue and ticketing system for banks. The backend covers branch-scoped staff and counters, manager ticket overrides, branch analytics, end-of-day reports and staff performance views, with a React and Vite frontend and an AI agent as one of its core features.",
      tags: ["Node.js", "React", "Vite", "AI agent"],
      stats: [
        { value: "In progress", label: "actively building" },
        {
          value: "Verified auth",
          label: "email verification, password reset",
        },
      ],
      links: [
        {
          label: "GitHub ↗",
          href: "https://github.com/Ayomidade/queue-management-system",
        },
      ],
      note: "Work in progress",
    },
  ],

  stackEyebrow: "02 / Stack",
  stackTitle: "What I build with",

  stack: [
    {
      group: "Languages",
      items: ["JavaScript", "TypeScript", "SQL", "Python"],
    },
    { group: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
    {
      group: "Backend & Data",
      items: [
        "Node.js",
        "Express",
        "MongoDB",
        "SQLite",
        "PostgreSQL",
        "Redis",
        "REST APIs",
        "JWT",
        "OpenAPI & Swagger",
        "Postman & Hoppscotch",
      ],
    },
    {
      group: "Tools",
      items: ["Git", "GitHub", "GitHub Actions"],
    },
    {
      group: "Other",
      items: ["Docker", "Vercel", "Netlify", "Render", "Supabase"],
    },
  ],

  aboutEyebrow: "03 / About",
  aboutTitle: "How I work",

  about: {
    lead: "I'm a full-stack developer with a backend focus, working mostly in<strong>JavaScript and the MERN stack.</strong>",

    paragraphs: [
      "I like building tools that make hard things feel simple, and systems that have to stay correct as they grow. I start from the problem rather than the framework, and I would rather ship a small reversible change than a clever one nobody can maintain. Most of the complexity I have seen survive a rewrite was accidental, added by someone solving a problem that was never there.",
    ],

    principles: [
      {
        title: "Understand before building",
        text: "Pin down the real requirement and the constraints first. Most complexity is accidental.",
      },
      {
        title: "Optimize for the reader",
        text: "Code is read far more than it is written. Name things for the next person.",
      },
      {
        title: "Ship, then iterate",
        text: "A working version in front of a real user teaches more than a perfect plan in a doc.",
      },
    ],

    avatar: {
      text: "S",
      image: {
        src: "/profile.png",
        alt: "Samuel Michael",
      },
    },
  },

  contactEyebrow: "04 / Contact",
  contactTitle: "Let's build something.",

  contact: {
    email: "ayomikesam@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/Ayomidade" },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/michael-samuel-522341386",
      },
    ],

    form: {
      // FormSubmit sends a one-time activation email on the first submission.
      endpoint: "https://formsubmit.co/ajax/ayomikesam@gmail.com",
      subject: "New portfolio message",
      labels: { name: "Name", email: "Email", message: "Message" },
      placeholders: {
        name: "Your name",
        email: "you@example.com",
        message: "What are you building, and where could a backend dev help?",
      },
      submit: "Send message",
      success: "Thanks, your message was sent.",
      error: "Something went wrong. Please email me directly instead.",
    },
  },

  footer: {
    copyright: "© 2026 Samuel Michael",
    note: "Let's build together.",
  },
};
