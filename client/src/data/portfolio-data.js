// All site content lives here. Keep it in step with the CV in
// client/public/Mostafizur_resume/Mostafizur_resume.pdf
export const personalInfo = {
  name: "Md Mostafizur Rahaman",
  shortName: "Mostafizur Rahaman",
  title: "Lecturer in Software Engineering",
  affiliation: "Daffodil International University",
  affiliationShort: "DIU",
  email: "bsse1320@iit.du.ac.bd",
  location: "Dhaka, Bangladesh",
  github: "MdMostafizurRahaman",
  linkedin: "https://www.linkedin.com/in/md-mostafizur-rahaman-332941252/",
  building: ["AI-powered platforms", "full-stack web apps", "research tools"],
  intro:
    "I teach software engineering and put AI to practical use, from repository analysis and policy intelligence to reading handwritten prescriptions.",
  about: [
    "I am a Lecturer in the Department of Software Engineering at Daffodil International University, with a BSc in Software Engineering from the University of Dhaka.",
    "Alongside teaching I develop full-stack and AI-powered systems. At Aramco's SYNC project (Ithra) I built the Global Policy Tracker, and at the Bangladesh Institute of Development Studies I used satellite imagery to study how salinity relates to people's income.",
  ],
  profileImage: "/img/portrait-cutout.webp",
  profileImageAlt: "Md Mostafizur Rahaman wearing a navy suit",
  resumeUrl: "/Mostafizur_resume/Mostafizur_resume.pdf",
  resumeFileName: "Mostafizur_Rahaman_CV.pdf",
};

export const affiliations = [
  "Daffodil International University",
  "University of Dhaka",
  "BIDS",
  "Aramco, Ithra",
  "The Royal Scientific Publications",
  "Udvash",
  "Roots Edu",
];

export const focusAreas = [
  {
    id: "teaching",
    title: "Teaching",
    description:
      "Lecturer at DIU and short-course instructor at IIT, University of Dhaka, covering Python, data analysis and Microsoft Office.",
  },
  {
    id: "engineering",
    title: "Engineering",
    description:
      "Full-stack and AI platforms built with Next.js, FastAPI, Spring Boot and AWS, taken from first design to deployment.",
  },
  {
    id: "research",
    title: "Research",
    description:
      "Satellite imagery analysis at BIDS, and GitIntel, a tool that turns GitHub repositories into research-ready datasets.",
  },
];

export const stats = [
  { value: 40000, suffix: "+", label: "students sit exams using question sets I helped create and review" },
  { value: 1500, suffix: "+", label: "SMS sent every day by the messaging platform I built" },
  { value: 600, suffix: "+", label: "programming problems solved" },
  { value: 50, suffix: "+", label: "programming contests entered" },
];

export const education = [
  {
    id: 1,
    institution: "University of Dhaka",
    degree: "BSc in Software Engineering",
    duration: "January 2022 – January 2026",
  },
];

export const experience = [
  {
    id: 1,
    icon: "lecture",
    logo: "/img/diu.svg",
    role: "Lecturer, Department of Software Engineering",
    company: "Daffodil International University (DIU)",
    duration: "Nov 2026 – Present",
    current: true,
    description:
      "Appointed in November 2026, with teaching from January 2027. Responsible for academic teaching and related departmental activities.",
    skills: [],
  },
  {
    id: 2,
    icon: "satellite",
    logo: "/img/bids.png",
    role: "Research Assistant",
    company: "Bangladesh Institute of Development Studies (BIDS)",
    duration: "May 2026 – Jun 2026",
    description:
      "Analyzed satellite imagery to identify salinity-affected regions and examine how salinity relates to the income and socioeconomic conditions of the people living there.",
    skills: ["Satellite imagery", "Data analysis"],
  },
  {
    id: 3,
    icon: "code",
    logo: "/img/du.png",
    role: "Python & Microsoft Office Instructor",
    company: "Short Course, IIT, University of Dhaka",
    duration: "Apr 2026 – Present",
    current: true,
    description:
      "Teach core Python, data structures and file handling, then data analysis with Pandas and visualization with Matplotlib through hands-on exercises. Also train participants in Word, Excel and PowerPoint for everyday office work.",
    skills: ["Python", "Pandas", "Matplotlib", "Microsoft Office"],
  },
  {
    id: 4,
    icon: "message",
    logo: "/img/royal.webp",
    role: "Software Developer",
    company: "The Royal Scientific Publications",
    duration: "2025 – Present",
    current: true,
    description:
      "Built and maintain the Big Bang SMS Sender, a bulk messaging platform that sends 1,500+ SMS a day to students and guardians from Excel uploads.",
    skills: [],
  },
  {
    id: 5,
    icon: "globe",
    logo: "/img/aramco.png",
    role: "Software Engineering Intern",
    company: "Aramco (SYNC Project, Ithra)",
    duration: "Mar 2025 – Aug 2025",
    description:
      "Developed the Global Policy Tracker end to end, including global visualization, policy submission, admin approval, policy evaluation logic and AI-assisted analytics, and deployed the full system on Render.",
    skills: ["Next.js", "FastAPI", "AWS DynamoDB", "Render"],
  },
  {
    id: 6,
    icon: "database",
    logo: "/img/du.png",
    role: "ICT & Database Management Associate",
    company: "SPSU, University of Dhaka",
    duration: "May 2024 – Mar 2025",
    description:
      "Managed the SPSU student database and secure records, handled data entry, verification and troubleshooting, and provided ICT support to staff and students.",
    skills: ["Database management", "ICT support"],
  },
  {
    id: 7,
    icon: "pen",
    logo: "/img/udvash.png",
    role: "Teaching & Content Development",
    company: "Udvash & Roots Edu",
    duration: "Mar 2022 – Present",
    current: true,
    description:
      "Create and review question sets for admission test preparation exams taken by 40,000–50,000+ students nationwide.",
    skills: ["Assessment design", "Academic review"],
  },
];

// `featured` projects are shown large with an image; the rest go in the compact list.
export const projects = [
  {
    id: 1,
    title: "GitIntel",
    featured: true,
    tone: "cobalt",
    description:
      "An autonomous repository analysis tool that computes 65 static metrics, uses multiple LLMs to independently validate the results, and generates benchmark-aligned datasets for software engineering research.",
    technologies: ["Python", "PyDriller", "GitPython", "Tkinter", "Gemini API", "AWS Bedrock"],
    githubLink: "https://github.com/MdMostafizurRahaman/GitIntel",
    liveLink: null,
    image: "/img/projects/gitintel.webp",
    imageAlt: "GitIntel architecture: interface, business logic, LLM service and file system layers",
    imageType: "diagram",
  },
  {
    id: 2,
    title: "Policy Tracker",
    featured: true,
    tone: "teal",
    description:
      "A platform for managing and comparing policies across countries, with an interactive dashboard, color-coded world maps, AI-powered analysis, real-time updates and document management.",
    technologies: ["Next.js", "FastAPI", "AWS", "ReactGlobe", "Render"],
    githubLink: "https://github.com/MdMostafizurRahaman/policy-tracker",
    liveLink: "https://policy-tracker-f.onrender.com",
    image: "/img/projects/policy-tracker.webp",
    imageAlt: "Color-coded world map in the Global Policy Tracker",
  },
  {
    id: 3,
    title: "PrescribeCorrect",
    featured: true,
    tone: "coral",
    award: "2nd Runner-Up, Industrial Responsible AI Summit 2026",
    description:
      "A healthcare platform that digitizes handwritten prescriptions in English and Bengali using OCR, structures medical reports, and supports doctor and patient management with real-time chat.",
    technologies: ["Spring Boot", "Next.js", "PostCSS", "Render"],
    githubLink: "https://github.com/MdMostafizurRahaman/PrescribeCorrect",
    liveLink: "https://prescribe-correct.vercel.app",
    image: "/img/projects/prescribe-correct.webp",
    imageAlt: "Home page of the PrescribeCorrect platform",
  },
  {
    id: 4,
    title: "IPOS",
    description:
      "Internship portal for IIT students, University of Dhaka, with company listings, skill-based filtering, CV uploads, automated emails and HR letter generation.",
    technologies: ["React", "Node.js", "MongoDB", "Express.js"],
    githubLink: "https://github.com/MdMostafizurRahaman/SPL-II/tree/main",
    liveLink: null,
  },
  {
    id: 5,
    title: "Stack Overflow clone",
    description:
      "MERN question-and-answer app with JWT authentication, post management, notification cleanup and MinIO storage for code snippets, moved to a distributed setup.",
    technologies: ["React", "Node.js", "MongoDB", "Express.js"],
    githubLink: "https://github.com/MdMostafizurRahaman/stack_over_flow",
    liveLink: null,
  },
  {
    id: 6,
    title: "Chat Server",
    description:
      "Secure chat system with AES encryption, retry-limited login, and real-time group and individual messaging.",
    technologies: ["C++"],
    githubLink: "https://github.com/MdMostafizurRahaman/SPL1",
    liveLink: null,
  },
];

export const training = {
  title: "Two-Day Technical Workshop on Agentic AI",
  organization: "Institute of Information Technology (IIT), University of Dhaka",
  partners: "Organized with ICSETEP (UGC education project) and the DSSE Research Group",
  topics: [
    "LLM foundations",
    "Agentic systems",
    "Coding agents",
    "Agentic Software Engineering",
    "RAG",
    "MCP",
    "Advanced agentic architectures",
  ],
  project: {
    name: "ClubOps",
    description:
      "A full-stack expense planner for club events built with a team and presented at the Day 2 showcase. An OpenAI-powered chat agent works through an MCP server, and a person approves the plan before it goes ahead.",
    technologies: ["JavaScript", "TypeScript", "Python"],
    flow: ["Chat agent", "MCP server", "Human approval"],
  },
  scenarios: ["Normal planning", "Budget boundary", "Over-budget request", "Ambiguous request", "Prompt-injection attempt"],
};

export const achievements = [
  {
    id: 1,
    kind: "top",
    title: "2nd Runner-Up, Industrial Responsible AI Summit",
    organization: "MIST",
    description:
      "Project showcase award for PrescribeCorrect, an AI-powered prescription analysis platform in English and Bengali, including MediBot, a context-aware assistant for general healthcare guidance.",
    year: 2026,
  },
  {
    id: 2,
    kind: "major",
    title: "Top 10 of 50 finalist teams, Micro-Ops Hackathon",
    organization: "CUET CSE Fest",
    description:
      "Worked with Docker, CI/CD pipelines, cloud deployment, system architecture design, and monitoring with Prometheus and Sentry.",
    year: 2025,
  },
  {
    id: 3,
    kind: "major",
    title: "Finalist, AI Olympiad Bangladesh",
    organization: "DIPTI & Daffodil International University, with Prothom Alo",
    description: "Selected as a finalist in the national-level AI Olympiad.",
    year: 2025,
  },
  {
    id: 4,
    kind: "activity",
    title: "Participant, Javafest 2025",
    organization: "Therap (BD)",
    description:
      "Built MediLens, a medical prescription analysis platform with Bengali and English support, OCR-based reading and real-time AI analysis.",
    year: 2025,
  },
  {
    id: 5,
    kind: "activity",
    title: "Attendee, BEAR Summit & National Semiconductor Symposium",
    organization: "ICT Division & Bangladesh Computer Council (BCC)",
    description: "National sessions on semiconductor innovation, ICT infrastructure and future digital technologies.",
    year: 2025,
  },
  {
    id: 6,
    kind: "champion",
    title: "District Champion, Creative Talent Hunt Competition",
    organization: "Math & Computer",
    description: null,
    year: 2019,
  },
  {
    id: 7,
    kind: "champion",
    title: "National Champion, Essay Writing",
    organization: "Bangladesh Red Crescent Society",
    description: null,
    year: 2014,
  },
];

export const skills = [
  { id: 1, category: "Programming", items: ["Python", "C++", "C", "JavaScript", "Java"] },
  {
    id: 2,
    category: "Software engineering & tools",
    items: ["Git", "GitHub", "Docker", "PyDriller", "GitPython", "FastAPI", "Next.js", "React", "Node.js", "Express.js"],
  },
  { id: 3, category: "AI & data", items: ["Gemini API", "AWS Bedrock", "Pandas", "Matplotlib"] },
  {
    id: 4,
    category: "Cloud & systems",
    items: ["AWS", "MongoDB", "SQLite", "Render", "Vercel", "Linux", "Wireshark"],
  },
];

export const competitiveProgramming = {
  figures: [
    { value: "600+", label: "problems solved" },
    { value: "50+", label: "contests entered" },
    { value: "Top 28%", label: "on LeetCode" },
  ],
  profiles: [
    { name: "Codeforces", url: "https://codeforces.com/profile/Error003" },
    { name: "LeetCode", url: "https://leetcode.com/u/Error003/" },
    { name: "CodeChef", url: "https://www.codechef.com/users/error003" },
    { name: "HackerRank", url: "https://www.hackerrank.com/bsse1320" },
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/user/bsse11mil/" },
    {
      name: "Coding Ninjas",
      url: "https://www.naukri.com/code360/profile/38423620-041c-4fe7-8d20-9f0ef0b6d104",
    },
  ],
};

export const sections = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "training", label: "Training" },
  { id: "awards", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
