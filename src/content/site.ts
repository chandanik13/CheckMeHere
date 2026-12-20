// Edit the portfolio here. The rest of the site just presents this information.
export const profile = {
  name: "Chandani Kumari",
  location: "Pune, Maharashtra, India",
  role: "Information Technology student · Full-stack, AI & DevOps",
  tagline: "A little magic, one line of code at a time.",
  email: "it.kumarichandani27@gmail.com",
  github: "https://github.com/chandanik13",
  linkedin: "https://www.linkedin.com/in/chandani-kumari-3a6668315/",
  bio: "Information Technology student skilled in Python, Java, React.js, Node.js and REST APIs, with experience in Android development, AI-based applications and Linux automation. I organized college technical events and a hackathon, and I focus on building practical, reliable software.",
  education: "B.E. in Information Technology (SPPU)",
  college: "International Institute of Information Technology (I2IT), Pune.",
  graduation: "Expected 2027",
  grade: "SGPA 9.2/10",
  quest: "Final year, 2027 grad · open to internships and SDE / AI roles",
};

export const chapters = [
  { id: "home", label: "Prologue", title: "The Journey Begins" },
  { id: "about", label: "Chapter 1", title: "The Traveler" },
  { id: "skills", label: "Chapter 2", title: "The Grimoire" },
  { id: "work", label: "Chapter 3", title: "Treasure Chests" },
  { id: "path", label: "Chapter 4", title: "The Road Behind Me" },
  { id: "contact", label: "Epilogue", title: "A Letter to the Next Adventure" },
];

export const schools = [
  { name: "Languages", topics: ["Java", "Python", "SQL", "JavaScript", "Kotlin"] },
  { name: "Frameworks & APIs", topics: ["React.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"] },
  { name: "Databases", topics: ["MongoDB", "Firebase Realtime Database"] },
  { name: "DevOps & Cloud", topics: ["CI/CD (Jenkins)", "Docker", "AWS (EC2, S3, IAM)", "Linux", "Bash"] },
  { name: "AI/ML", topics: ["LSTM", "Random Forest", "SVR", "SBERT Embeddings"] },
  { name: "Core concepts", topics: ["OOP", "Networking", "DSA"] },
];

// Put a score from 0 to 100 beside any topic you want to rate.
// Example format: "Python": 80,  (leave blank to hide personal ratings).
export const ratings: Record<string, number> = {};

// An empty repo means the link will go to your profile.
export const projects = [
  {
    name: "Hybrid Resume Screener", title: "AI Resume Ranking App", year: "2026",
    repo: "", mimic: false,
    stack: ["Python", "FastAPI", "PyMuPDF", "SBERT", "Docker Compose", "pytest"],
    details: [
      "Ranks resumes against a job description by combining SBERT semantic similarity, keyword matching and an optional LLM score with weighted fusion.",
      "Adds PDF integrity checks that detect and remove hidden white text, tiny fonts and copied job-description sentences before scoring.",
      "Measured ranking quality with nDCG@k against HR labels and tuned fusion weights across 66 combinations.",
      "Containerized backend and nginx frontend with Docker Compose, health checks and pytest tests.",
    ],
  },
  {
    name: "AtomAlign", title: "Goal Setting & Tracking Portal", year: "2025",
    repo: "", mimic: true,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT"],
    details: [
      "Full-stack portal for goal setting and performance tracking with Employee, Manager and Admin roles.",
      "Uses JWT authentication and role-based access control, REST APIs and MongoDB Atlas.",
    ],
  },
  {
    name: "Linux Log Analyzer and Automated Intrusion Blocker", title: "", year: "2026",
    shortName: "Linux Log Analyzer",
    repo: "", mimic: false,
    stack: ["Bash", "Ubuntu", "AWS EC2", "UFW", "cron", "logrotate", "ShellCheck"],
    details: [
      "Analyzes SSH auth logs, counts failed logins per IP and flags suspicious IPs. Sends daily security reports via cron and uses logrotate for retention.",
      "Supports IP whitelisting and UFW blocking with a configurable threshold and a dry-run mode on by default.",
      "Deployed on AWS EC2 and validated with ShellCheck.",
    ],
  },
  {
    name: "TenantSplice", title: "Tenant-Level Database Backup & Recovery System",
    year: "", repo: "", mimic: false,
    stack: ["Java", "Spring Boot", "JDBC", "PostgreSQL", "Maven", "AWS S3", "Docker"],
    details: [
      "Designed a scalable database backup and selective recovery system to restore accidentally deleted tenant records without affecting unrelated data.",
      "Architected recovery mechanisms using CDC, WAL, PITR, JDBC, and batch processing for large-scale database environments.",
      "Designed a modular Spring Boot architecture incorporating REST APIs, automated scheduling, secure cloud storage, and multi-database support.",
    ],
  },
];

export const milestones = [
  {
    date: "Jan 2025 – Apr 2025", name: "Android Developer Intern",
    where: "Pralhad P. Chhabria Research Centre (PPCRC)",
    notes: [
      "Built a rental management Android app in Kotlin and Firebase using MVVM with LiveData and ViewModel.",
      "Integrated REST APIs with Retrofit for user authentication and dynamic fee calculation.",
      "Built camera and video features, and image comparison for item verification and damage detection.",
    ],
  },
  {
    date: "Dec 2025 – Mar 2026", name: "Pragati: Path to Future (Cohort 7)",
    where: "Infosys Springboard · Generative AI, Leadership",
  },
  { date: profile.graduation, name: profile.education, where: profile.college + " " + profile.grade },
  { date: "Competition", name: "2nd Runner-Up", where: "Job-A-Thon Competition organized by RSquaresoft" },
  { date: "ITSA, I2IT", name: "Department Head", where: "Organized coding contests, technical events and a hackathon." },
  { date: "ACM Student Chapter, I2IT", name: "Content Team Head" },
  { date: "National Service Scheme, I2IT", name: "NSS Volunteer" },
];

export const links = [
  { label: "Email", icon: "mail", href: "mailto:" + profile.email },
  { label: "GitHub", icon: "github", href: profile.github },
  { label: "LinkedIn", icon: "linkedin", href: profile.linkedin },
] as const;

export const ui = {
  skip: "Skip to portfolio", skipIntro: "Skip intro", back: "Back to the prologue",
  nav: "Chapters", menu: "Chapter menu", close: "Close", next: "Scroll to follow the journey",
  sound: "Sound", volume: "Master volume", on: "On", off: "Off",
  enter: "Enter with sound", silent: "Enter silently", work: "Explore projects", contact: "Get in touch",
  guide: "Elf guide. Press to wave or drag to pick her up.",
  quest: "Current quest", education: "Education", spell: "Open a spellbook to explore a school of skills.",
  skillCount: "skills", score: "Self-assessment", open: "Open project", repo: "View repository", github: "GitHub profile",
  treasure: "Open a chest to see what I built. One of them bites.",
  letter: "Have a project in mind or a role to share? I’d love to hear from you.",
  end: "The journey continues…", nap: "z", secret: "frieren",
};
