// ---------- Content — pulled from your resume, edit freely ----------
export const PROFILE = {
  name: "Sowmiya ",
  initials: "SP",
  role: "Full Stack Developer",
  currentRole: "Web Developer @ Techleafe Technologies",
  tagline:
    "Web Developer at Techleafe Technologies with experience in modern frontend development, Java, and Spring Boot, building and delivering real-world web applications.",
  phone: "+91 9626345080",
  email: "sowmiyatechleafe@gmail.com",
  location: "Mudichur, Tambaram, Chennai",
  hometown: "Vadamathimangalam, Tiruvannamalai",
};

export const TYPED_PHRASES = [
  "Full Stack Developer",
  "Java & Spring Boot Developer",
  "Web Developer",
  "Problem Solver",
  "Backend Developer",
];

export const SUMMARY =
  "Motivated Computer Science graduate currently working as a Web Developer at Techleafe Technologies, with knowledge of Java, Spring Boot, and modern frontend technologies. Passionate about clean coding, problem-solving, and building scalable web applications.";

export const SUMMARY_2 =
  "From Core Java fundamentals to Spring Boot services and JDBC-backed applications, I enjoy building features end-to-end and continuously expanding my technical skills.";

export const STATS = [
  { label: "Companies", value: "2" },
  { label: "Projects", value: "2+" },
  { label: "CGPA", value: "8.1" },
  { label: "Curiosity", value: "∞" },
];

export const EDUCATION = [
  {
    school: "University College of Engineering, Arni",
    detail: "Bachelor's Degree in Computer Science Engineering",
    meta: "2019 – 2023 · CGPA: 8.10",
  },
  {
    school: "Govt. Hr. Sec. School, Vadamathimangalam",
    detail: "HSC",
    meta: "2018 – 2019 · 69%",
  },
  {
    school: "Govt. Hr. Sec. School, Vadamathimangalam",
    detail: "SSLC",
    meta: "2016 – 2017 · 86%",
  },
];

export const MARQUEE_ITEMS = [
  { icon: "fa-brands fa-java", color: "text-orange-400", label: "Java" },
  { icon: "fa-solid fa-leaf", color: "text-green-400", label: "Spring Boot" },
  { icon: "fa-solid fa-database", color: "text-violet-400", label: "MySQL" },
  { icon: "fa-brands fa-html5", color: "text-orange-500", label: "HTML5" },
  { icon: "fa-brands fa-css3-alt", color: "text-blue-400", label: "CSS3" },
  { icon: "fa-brands fa-js", color: "text-yellow-400", label: "JavaScript" },
  { icon: "fa-brands fa-git-alt", color: "text-pink-400", label: "Git" },
  { icon: "fa-solid fa-server", color: "text-cyan-400", label: "JSP / Servlets" },
  { icon: "fa-brands fa-react", color: "text-cyan-400", label: "React" },
];

export const SKILLS = [
  { icon: "fa-brands fa-html5", color: "text-orange-400", label: "HTML / CSS / JavaScript", pct: 95 },
  { icon: "fa-brands fa-java", color: "text-orange-500", label: "Core Java (OOP, Collections)", pct: 85 },
  { icon: "fa-solid fa-leaf", color: "text-green-400", label: "Spring Boot / Hibernate", pct: 80 },
  { icon: "fa-solid fa-server", color: "text-cyan-400", label: "JDBC / Servlets / JSP", pct: 94 },
  { icon: "fa-solid fa-database", color: "text-violet-400", label: "MySQL / SQL", pct: 90 },
  { icon: "fa-brands fa-git-alt", color: "text-pink-400", label: "Git / Maven / Eclipse", pct: 75 },
];

export const EXPERIENCE = [
  {
    title: "Web Developer",
    org: "Techleafe Technologies",
    duration: "Present",
    current: true,
    points: [
      "Working as a Web Developer at Techleafe Technologies, contributing to real-world web application development.",
      "Building responsive, user-friendly, and modern web applications using frontend technologies and modern development tools.",
    ],
    tags: ["React", "HTML/CSS", "JavaScript", "Bootstrap"],
  },
  {
    title: "Software Trainer",
    org: "Apollo Computer Education, Chennai",
    duration: "May 2025 – May 2026",
    current: false,
    points: [
      "Delivered training in Java, Spring Boot, HTML, CSS, and JavaScript.",
      "Conducted hands-on coding sessions and real-time project guidance.",
      "Developed and demonstrated full-stack web applications using MVC architecture.",
      "Assisted students in building projects using JDBC, Servlets, JSP, and MySQL.",
      "Debugged and optimized code for performance and scalability.",
    ],
    tags: ["Java", "Spring Boot", "MySQL", "Python", "C/C++", "HTML/CSS", "Javascript", "Training"],
  },
  {
    title: "Java Full Stack Developer — Training",
    org: "JSpiders, Chennai",
    duration: "Training Program",
    current: false,
    points: [
      "Completed hands-on training in Core Java, J2EE (Servlets, JSP), Spring Boot, SQL, MySQL, HTML, CSS, and JavaScript.",
      "Developed end-to-end web applications with JDBC-based database connectivity following the MVC architecture.",
      "Worked on real-time project implementations during training sessions.",
    ],
    tags: ["Core Java", "J2EE", "Web Development", "MVC", "Mysql", "Springboot"],
  },
];

export const PROJECTS = [
  {
    id: "todo-app",
    title: "To-Do List Web Application",
    tag: "Full-Stack",
    tagColor: "violet",
    icon: "fa-solid fa-list-check",
    desc: "A full-stack task manager built with Java, Servlets, JSP, and JDBC — with CRUD operations, session-based user data, and optimized SQL queries.",
    tech: ["Java", "Servlets", "JSP", "JDBC", "MySQL"],
  },
  {
    id: "ecommerce-frontend",
    title: "E-Commerce Web Application",
    tag: "Frontend",
    tagColor: "cyan",
    icon: "fa-solid fa-cart-shopping",
    desc: "A responsive, product-based storefront with dynamic product display and shopping cart functionality, focused on usability and clean UI.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export const SOCIAL_LINKS = [
  {
    icon: "fa-brands fa-linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sowmiya-parasuraman",
  },
];

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const TAG_COLOR_MAP = {
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
};
