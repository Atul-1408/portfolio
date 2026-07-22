// ============================================================
// portfolioData.js — Centralized configuration for Atul's Portfolio
// ============================================================

export const personalInfo = {
  name: "Atul Krishna Thakur",
  firstName: "Atul",
  brandName: "Atul Krishna Thakur",
  title: "Aspiring AI/ML & Full-Stack Developer",
  location: "Mumbai, Maharashtra, India",
  phone: "+91 7208511080",
  emails: {
    primary: "thakuratulkrishna@gmail.com",
    secondary: "thakuratulkrishna@gmail.com",
  },
  summary:
    "Aspiring AI/ML and Full-Stack Developer with hands-on experience building production-grade AI-integrated applications using modern LLM tools (Ollama, NLP pipelines) and rapid AI-assisted development workflows. Seeking an internship or entry-level role to apply and grow technical skills within a real-world team environment.",
  resumeUrl: "/Atul_Krishna_Thakur_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/Atul-1408",
  linkedin: "https://linkedin.com/in/atul-krishna-thakur",
  portfolio: "https://atul-1408.github.io",
};

export const heroContent = {
  greeting: "Hi, I'm Atul",
  titleHighlight: "Aspiring AI/ML & Full-Stack Developer",
  subtitle:
    "I build production-grade, AI-integrated applications using modern LLM tools, NLP pipelines, and rapid AI-assisted development workflows.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:thakuratulkrishna@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Atul,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Atul_Krishna_Thakur_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-amber-400 text-xl font-black mx-1 tracking-wide uppercase">Atul Krishna Thakur</span>, an aspiring AI/ML and Full-Stack Developer based in Mumbai. I recently completed my BSc in Computer Science and am currently pursuing admission into an MCA program, while building production-grade AI-integrated applications in the meantime.`,
  techStack: ["Python", "AI / ML", "React / Full Stack"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, AI-augmented development approach — combining agentic workflows with solid software engineering fundamentals.",
  cards: [
    {
      number: "01",
      title: "Architecture & Research",
      text: "Analyzing project requirements, defining clean system architecture, and selecting the optimal stack (Python, LLMs, React).",
    },
    {
      number: "02",
      title: "UI/UX & System Design",
      text: "Crafting modern, responsive user interfaces and engineering robust API contracts & multi-agent logic flow.",
    },
    {
      number: "03",
      title: "AI & Full-Stack Development",
      text: "Building high-performance backends, integrating local LLMs (Ollama) or cloud APIs, and rapid AI-assisted development.",
    },
    {
      number: "04",
      title: "Testing & Deployment",
      text: "Rigorous testing, performance benchmarking, and seamless production deployment for reliable, live web apps.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data — from resume
export const technicalSkills = {
  categories: [
    {
      title: "Languages",
      skills: [
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 82 },
        { name: "TypeScript", level: 75 },
        { name: "C++", level: 70 },
        { name: "SQL", level: 72 }
      ]
    },
    {
      title: "Web / Frontend",
      skills: [
        { name: "React", level: 75 },
        { name: "HTML5", level: 92 },
        { name: "CSS3", level: 90 },
        { name: "Electron", level: 70 },
        { name: "Vanilla JS", level: 88 }
      ]
    },
    {
      title: "AI / ML",
      skills: [
        { name: "NLP", level: 72 },
        { name: "Sentiment Analysis", level: 70 },
        { name: "Ollama (Local LLM Inference)", level: 78 },
        { name: "LangChain / LangGraph", level: 55 },
        { name: "Prompt Engineering", level: 80 }
      ]
    },
    {
      title: "Backend / APIs",
      skills: [
        { name: "REST APIs", level: 78 },
        { name: "Firebase", level: 72 },
        { name: "Python Backend Architecture", level: 75 }
      ]
    },
    {
      title: "Tools & Dev Practice",
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Cursor", level: 85 },
        { name: "Windsurf", level: 80 },
        { name: "Claude", level: 88 },
        { name: "VS Code / Monaco Editor", level: 90 },
        { name: "Agentic Workflows", level: 65 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Beyond Code",
  heading: "Agentic AI & AI-Augmented Development",
  description: "Currently deepening my AI/ML skillset through a self-structured, hands-on roadmap.",
  categories: [
    {
      title: "Agentic AI Roadmap",
      description: "Pursuing a self-structured 12-week roadmap in LangGraph, CrewAI, and RAG with ChromaDB to build job-ready multi-agent systems expertise.",
      stats: "In Progress",
      icon: "🤖"
    },
    {
      title: "Local LLM Tooling",
      description: "Benchmarking local models (qwen2.5-coder, deepseek-coder) for on-device code completion in AtherCode.",
      stats: "RTX 2050, 4GB VRAM",
      icon: "💻"
    },
    {
      title: "Vibe Coding",
      description: "Applying rapid AI-augmented development to ship complex features in days instead of weeks.",
      stats: "Daily Practice",
      icon: "⚡"
    },
    {
      title: "Wellness Tech",
      description: "Building applications that combine software engineering with mental health & wellbeing support.",
      stats: "VibeZone — Live",
      icon: "🌈"
    }
  ]
};

export const leadershipList = [];

export const internshipsList = [];

export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks and AI tools like LangGraph, CrewAI, and Ollama." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both technical and non-technical contexts." },
  { name: "Time Management", icon: "⏰", desc: "Balancing academics with building and shipping real, deployed projects." },
  { name: "Self-Learning", icon: "📚", desc: "Deepening AI/ML and agentic AI skills continuously through a self-structured roadmap." },
  { name: "Creativity", icon: "🎨", desc: "Blending technical skill with product thinking, as seen in VibeZone's design." },
];

export const projects = [
  {
    id: "vibezone",
    number: "01",
    badge: "🌈 Flagship Project · Live",
    title: "VibeZone — Mental Wellness Web App",
    description:
      "Shipped 5 production versions of a mood-tracking wellness app with 15+ features and 10+ mini-games, built with zero external dependencies. Implemented a mood tracker with voice notes, habit/sleep tracking, and a global XP leaderboard system with real-time chat. Applied rapid AI-augmented development (\"vibe coding\") to ship complex features in days instead of weeks.",
    techTags: ["HTML5", "CSS3", "Vanilla JS", "Canvas API", "Web Audio API"],
    links: {
      github: "https://github.com/Atul-1408/vibezone",
      demo: "https://atul-1408.github.io/vibezone",
    },
    isFlagship: true,
  },
  {
    id: "athercode",
    number: "02",
    badge: null,
    title: "AtherCode — Local AI Code Editor",
    description:
      "Built a fully local AI-powered code editor using Electron + React + Monaco Editor, integrating Ollama for on-device LLM inference with real-time streaming. Benchmarked local LLMs (qwen2.5-coder:3b, deepseek-coder:6.7b) on constrained hardware (RTX 2050, 4GB VRAM), analyzing speed vs. quality tradeoffs. Engineered model auto-launch, streaming pipeline optimization, and context-aware code completion.",
    techTags: ["Electron", "React", "Ollama", "Monaco Editor", "LLM Streaming"],
    links: {
      github: "https://github.com/Atul-1408",
    },
    isFlagship: false,
  },
  {
    id: "mental-health-assistant",
    number: "03",
    badge: null,
    title: "AI Mental Health Assistant",
    description:
      "Built a full-stack AI chatbot with an NLP pipeline covering intent classification, sentiment analysis, and context-aware response generation. Designed a Python REST API backend with multi-step AI workflows and real-time response routing, implementing conversation context tracking and emotional state modeling.",
    techTags: ["TypeScript", "Python", "NLP", "REST APIs"],
    links: {
      github: "https://github.com/Atul-1408/ai-mental-health-assistant",
    },
    isFlagship: false,
  },
  {
    id: "insightai",
    number: "04",
    badge: null,
    title: "InsightAI — Automated ML Analytics",
    description:
      "Built an automated data analysis pipeline applying ML pattern recognition and trend detection to convert manual analysis into AI-driven insights. Designed an end-to-end reporting workflow: data ingestion → preprocessing → model inference → output generation.",
    techTags: ["Python", "Machine Learning", "Data Automation"],
    links: {
      github: "https://github.com/Atul-1408/-InsightAI",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    { name: "Oracle Cloud Infrastructure 2025", issuer: "Oracle", icon: "☁️" },
    { name: "Programming in Java (94%)", issuer: "NPTEL", icon: "☕" },
    { name: "C Programming & Assembly Language", issuer: "NPTEL", icon: "⚙️" },
    { name: "Technology Job Simulation", issuer: "Forage", icon: "💼" },
    { name: "Career Edge – IT Proctor", issuer: "TCS iON", icon: "🎓" },
  ],
  viewAllUrl: "https://github.com/Atul-1408",
};

export const education = {
  degree: "Bachelor of Science – Computer Science",
  institution: "Mumbai University",
  duration: "2023 – 2026",
  cgpaBySemester: {
    "Sem 1": "7.60", "Sem 2": "7.60", "Sem 3": "8.35",
    "Sem 4": "8.30", "Sem 5": "7.70", "Sem 6": "8.20"
  },
  twelfth: "Higher Secondary Certificate (12th) – 46.17% (2023)",
  tenth: "Secondary School Certificate (10th) – 60% (2021)",
  currentStatus: "BSc Completed · Pursuing MCA Admission",
};

export const footerContent = {
  taglines: [
    "AI / ML & Full-Stack Development",
    "Python · TypeScript · Agentic AI",
    "Building Real, Shipped Products",
  ],
  credential: "BSc CS, Mumbai University · Pursuing MCA",
  copyright: `© ${new Date().getFullYear()} Atul Krishna Thakur | Built with React`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
