// Photos live in the /public/photos folder. photo("name.jpg") builds the right
// path (it also works if the site is hosted under a sub-folder URL).
const photo = (file) => `${import.meta.env.BASE_URL}photos/${file}`;

export const PROFILE = {
  name: "Krissa Jiyani",
  fullName: "Krissa Piyushkumar Jiyani",
  role: "Full-Stack Developer & CS Student",
  bio: "B.Tech CSE student at PDEU who likes building full-stack projects that help people.",
  about: [
    "I'm enthusiastic about learning and exploring new things, and I like connecting with new people. I'm calm and steady, and ready to take things on.",
    "My main interest in technology is using it to help people and society. Outside of code, dancing and singing are my hobbies, and I'm passionate about creating new things.",
  ],
  photo: photo("krissa.jpg"), // main picture in the hero (round frame)
  email: "krissajiyani020@gmail.com",
  github: "https://github.com/kshine612",
  linkedin: "https://www.linkedin.com/in/krissa-jiyani-48115631b/",
  twitter: "https://x.com/JiyaniKris91740",
};

export const EDUCATION = [
  {
    period: "2024 – 2028",
    title: "B.Tech, Computer Science & Engineering",
    place: "Pandit Deendayal Energy University (PDEU)",
    detail: "CGPA 9.65",
  },
  {
    period: "",
    title: "Bachelor of Arts, Bharatnatyam",
    place: "",
    detail: "",
  },
  {
    period: "",
    title: "Higher & Secondary Schooling",
    place: "Atul Vidyalaya (CISCE)",
    detail: "Class 12 — 94.2% · Class 10 — 97.3%",
  },
];

export const EXPERIENCE = [
  {
    period: "May 2026 – Jul 2026",
    title: "SDE Intern",
    place: "Atul Ltd · Valsad, Gujarat (on-site)",
    points: [
      "Built and maintained Java modules for internal web applications.",
      "Worked with senior engineers to design, build and test new features.",
      "Took part in code reviews and debugging sessions to improve code quality.",
      "Saw the full software development cycle in a professional engineering team.",
    ],
  },
  {
    period: "Jul 2026 – Present",
    title: "Webmaster",
    place: "ACM PDEU Student Chapter",
    points: [
      "Maintain the chapter website and keep event and member information up to date.",
    ],
  },
  {
    period: "Aug 2025 – Jul 2026",
    title: "Competitive Programming Core",
    place: "ACM PDEU Student Chapter",
    points: [
      "Helped organize the chapter's competitive programming training program with PDEU's Training & Placement office.",
      "Phase 1 covered C++/Java basics, arrays and strings, number theory and binary search, with peer review sessions and regular Codeforces and LeetCode contests.",
    ],
  },
  {
    period: "May 2026 – Present",
    title: "Student Ambassador",
    place: "Cisco Networking Academy",
    points: [],
  },
  {
    period: "2026",
    title: "Code for Good Hackathon",
    place: "JPMorgan Chase & Co. · Participant",
    points: [],
  },
];

// Skills come from the resume's Technical Skills section, plus the tools named
// in its project lines. Each category becomes a tab on the site.
export const SKILLS = [
  {
    category: "Languages",
    items: ["Java", "C", "C++", "PHP", "TypeScript", "JavaScript"],
  },
  {
    category: "Web & Frameworks",
    items: ["React", "Node.js", "Express.js", "MongoDB (MERN)", "FastAPI", "Bootstrap 5"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Concepts",
    items: ["Object-Oriented Programming", "DBMS", "REST APIs"],
  },
  {
    category: "Tools & APIs",
    items: ["Git", "GitHub", "Twilio", "Gemini API"],
  },
  {
    category: "Competitive Programming",
    items: ["LeetCode (Knight)", "CodeChef (2-star)"],
  },
];

export const PROJECTS = [
  {
    name: "FinRisk",
    tagline: "Risk and portfolio tools for equities and gold",
    description:
      "A platform for tracking risk and optimizing portfolios across Indian and US equities and Indian and international gold. Each asset gets an outlook score from 0 to 100, built from momentum, trend, volatility, drawdown and RSI, and every part of the score is shown. Profit and loss use the exchange rate on each trade date. I'm building the backend first, and it uses synthetic data instead of real market data. Still in progress.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Celery", "React", "TypeScript"],
    link: "https://github.com/kshine612/FinRisk",
  },
  {
    name: "MentorConnect",
    tagline: "Mentoring platform for an NGO, built at a hackathon",
    description:
      "A MERN app built with a hackathon team for ETASHA, an NGO. Admins, mentors and students each get their own dashboard. Admins create courses in six categories, assign mentors and set schedules. Mentors enroll students and mark attendance, and students can send counselling requests. Twilio sends notifications, and the Gemini API powers the chatbot, document storage and PDF text reading.",
    stack: ["React", "Express", "Node.js", "MongoDB", "Twilio", "Gemini API"],
    link: "",
  },
  {
    name: "StayScape",
    tagline: "Find a place to stay, or list your own",
    description:
      "A responsive full-stack website for finding a place to stay. Users can browse listings, add a new place and delete a listing.",
    stack: ["JavaScript"],
    link: "",
  },
  {
    name: "SEO_GEO_Analyzer",
    tagline: "PHP tool for SEO work, with a sitemap generator",
    description:
      "A PHP tool for SEO work. I built its sitemap generator, which removes duplicate URLs, supports image sitemaps and splits large sites into a sitemap index automatically. The code follows PSR-4, and the Bootstrap 5 page runs the generator through AJAX.",
    stack: ["PHP", "PSR-4", "Bootstrap 5", "AJAX"],
    link: "https://github.com/kshine612/seo-geo-analyzer",
  },
  {
    name: "TransitOps",
    tagline: "Fleet management app",
    description:
      "An app for tracking vehicles, drivers, trips, maintenance, fuel logs and expenses. I'm building the FastAPI backend and the React 19 and TypeScript frontend. Still in progress.",
    stack: ["FastAPI", "React 19", "TypeScript"],
    link: "",
  },
  {
    name: "GFG-Website",
    tagline: "Website for the PDEU GeeksforGeeks Student Chapter",
    description: "The website for the GeeksforGeeks Student Chapter at PDEU, written in TypeScript.",
    stack: ["TypeScript"],
    link: "",
  },
  {
    name: "Netflix-clone",
    tagline: "A Netflix front end in plain HTML and CSS",
    description: "A Netflix look-alike made with only HTML and CSS, to practise basic front-end skills.",
    stack: ["HTML", "CSS"],
    link: "",
  },
];

export const ACHIEVEMENTS = [
  "Knight on LeetCode and 2-star on CodeChef.",
  "Selected for the JPMorgan Chase Code for Good 2026 hackathon.",
  "Ranked 1st in Class 10 at Atul Vidyalaya (CISCE), with 97.3%.",
  "Highest marks in Physics and Mathematics in Class 12, and third highest overall.",
  "Took part in several Olympiads.",
];

// Each section shows a small grey `label` (same name as the navbar link) above
// a brown `title`. Edit the wording here.
export const SECTION_HEADINGS = {
  about: { label: "About", title: "A little about me" },
  education: { label: "Education", title: "Where I've studied" },
  skills: { label: "Skills", title: "What I work with" },
  projects: { label: "Projects", title: "Selected work" },
  experience: { label: "Experience", title: "Where I've worked" },
  achievements: { label: "Achievements", title: "Things I'm proud of" },
  contact: { label: "Contact", title: "Let's talk" },
};

export const NAV = [
  { id: "about", label: "About", type: "section" },
  { id: "education", label: "Education", type: "section" },
  { id: "skills", label: "Skills", type: "section" },
  { id: "projects", label: "Projects", type: "section" },
  { id: "experience", label: "Experience", type: "section" },
  { id: "achievements", label: "Achievements", type: "section" },
  { id: "contact", label: "Contact", type: "section" },
  { id: "gallery", label: "Gallery", type: "route", path: "/gallery" },
];

// Gallery items. Each entry needs a `src` (import an image and reference it here,
// or use a data URL / hosted URL) plus a caption and category for the filter tabs.
// Add as many as you like — the Gallery page and its filters are fully data-driven.
export const GALLERY_CATEGORIES = ["All", "Portraits", "Hackathons", "Campus Life"];

// To add a gallery photo: put the file in public/photos/ and add one entry here.
// `category` must be one of GALLERY_CATEGORIES above (or add a new category).
export const GALLERY = [
  { src: photo("krissa.jpg"), caption: "Krissa Jiyani", category: "Portraits" },
  { src: photo("cp1.jpg"), caption: "Mentoring DSA", category: "Campus Life" },
  { src: photo("acm1.jpg"), caption: "WebMaster of ACM", category: "Campus Life" },
  { src: photo("cp2.jpg"), caption: "Mentoring at ACM", category: "Campus Life" },
  { src: photo("k1.jpg"), caption: "Krissa", category: "Portraits" },
  { src: photo("jpmc1.jpg"), caption: "JPMC CodeForGood 2026", category: "Hackathons" },
];
