export const profile = {
  name: "Pallavi  Dhope",
  shortName: "Pallavi",
  role: "Java Full-Stack Developer",
  subtitle: "Java Full-Stack Developer | Computer Engineering Student",
  location: "Pune, Maharashtra",
  relocation: "Open to relocation across India",
  email: "pallavidhope10m.4@gmail.com",
  phone: "+91 8799849790",
  phoneHref: "tel:+918799849790",
  linkedin: "https://www.linkedin.com/in/pallavidhope",
  github: "https://github.com/pallavid18",
  resume: "/Pallavi_Dhope_Java.pdf",
  portrait: "/profile.jpg",
  heroHeadline: "I turn complex problems into working software.",
  heroIntro:
    "I'm Pallavi Dhope — a Java Full-Stack Developer focused on building practical web applications with Java, Spring Boot, Hibernate, SQL databases, and React.js.",
  heroStack: ["Java", "Spring Boot", "Hibernate", "JPA", "REST APIs", "MySQL", "PostgreSQL", "React.js"],
};

export const about = {
  heading: "Beyond the code.",
  story:
    "Pursuing a B.E. in Computer Engineering at Siddhant College of Engineering (SPPU, 2023–2027), I focus on full-stack Java engineering—from relational data modeling and Spring Boot APIs to clean, maintainable frontend components.",
  approach:
    "I start from the database schema and domain workflow, keep backend services modular with clear validation, and pair them with predictable UI interfaces.",
  journey: [
    { year: "2023", label: "B.E. Computer Engineering", detail: "Siddhant College of Engineering, SPPU" },
    { year: "2025", label: "Java Full-Stack Intern", detail: "Cravita Technologies · Spring Boot, JPA & SQL" },
    { year: "2026", label: "Java Full-Stack Intern", detail: "Botmakers Pvt. Ltd. · BotLeague" },
  ],
};

export const skillGroups = [
  {
    id: "backend",
    title: "Backend Development",
    items: ["Core Java", "Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "JPA", "JDBC", "REST APIs"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Responsive Design", "State Management"],
  },
  {
    id: "database",
    title: "Database",
    items: ["MySQL", "PostgreSQL", "SQL", "Relational Databases", "CRUD Operations"],
  },
  {
    id: "languages",
    title: "Programming Languages",
    items: ["Java", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    items: ["Git", "GitHub", "Eclipse", "Visual Studio Code", "JSON", "Debugging"],
  },
];

export const experience = [
  {
    id: "botmakers",
    type: "Internship",
    title: "Java Full-Stack Developer Intern",
    company: "Botmakers Pvt. Ltd.",
    location: "Pune, Maharashtra",
    period: "Jul 2026 – Present",
    project: "BotLeague",
    responsibilities: [
      "Developing responsive UI features for BotLeague using React.js, JavaScript, TypeScript, HTML5, CSS3, and Bootstrap.",
      "Integrating application APIs, managing component state, and building reusable interface components.",
      "Debugging issues, refining existing functionality, and collaborating with Git and GitHub.",
    ],
    technologies: ["React.js", "TypeScript", "JavaScript", "Bootstrap", "Git", "GitHub"],
  },
  {
    id: "cravita",
    type: "Internship",
    title: "Java Full-Stack Developer Intern",
    company: "Cravita Technologies India Private Limited",
    location: null,
    period: "Aug 2025 – May 2026",
    project: null,
    responsibilities: [
      "Built backend modules using Core Java, Spring Boot, Spring MVC, Hibernate, JPA, and REST APIs.",
      "Implemented CRUD workflows, authentication, and database connectivity with MySQL and PostgreSQL.",
      "Developed frontend interfaces using React.js, JavaScript, HTML, CSS, and Bootstrap.",
    ],
    technologies: ["Java", "Spring Boot", "Spring MVC", "Hibernate", "JPA", "MySQL", "PostgreSQL", "React.js"],
  },
];

export const projects = [
  {
    id: "civic",
    name: "AI Smart Civic Issue Reporting & Resolution System",
    period: "2026 – 2027",
    status: "In development",
    description:
      "Full-stack platform for reporting, categorizing, and tracking municipal complaints such as potholes, garbage overflow, and water leakage.",
    features: [
      "Complaint submission with AI/NLP categorization and priority identification",
      "Role-based access across citizens, staff, and administrators",
      "Status history, citizen feedback, and resolution evidence tracking",
    ],
    technologies: ["Java", "Spring Boot", "JPA", "MySQL", "React.js", "AI/NLP API"],
    github: null,
    demo: null,
  },
  {
    id: "hospital",
    name: "Hospital Management System",
    period: "Academic Project",
    status: "Completed",
    description:
      "Role-authenticated healthcare management application coordinating patient records, doctor profiles, and appointment schedules.",
    features: [
      "Patient, doctor, and appointment management modules",
      "Role-based authentication and access control via Spring Security",
      "Relational MySQL persistence using Spring Data JPA and Hibernate",
    ],
    technologies: ["Java", "Spring Boot", "Spring Security", "Hibernate", "MySQL", "React.js"],
    github: "https://github.com/pallavid18/projects/tree/main/hospital-management-system",
    demo: null,
  },
  {
    id: "leave",
    name: "Employee Leave Management System",
    period: "Academic Project",
    status: "Completed",
    description:
      "Java MVC web application for employee leave applications, manager approvals, leave balance calculation, and attendance tracking.",
    features: [
      "Leave request submission, approval workflows, and balance tracking",
      "User authentication and employee administration modules",
      "Direct relational persistence implemented with JDBC and MySQL",
    ],
    technologies: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "Bootstrap"],
    github: "https://github.com/pallavid18/projects/tree/main/EmployeeLeaveManagementSystem",
    demo: null,
  },
];

export const education = [
  {
    id: "be",
    period: "Aug 2023 – Jun 2027",
    degree: "B.E. in Computer Engineering",
    school: "Siddhant College of Engineering",
    detail: "Savitribai Phule Pune University (SPPU)",
  },
  {
    id: "hsc",
    period: "Aug 2021 – Jul 2023",
    degree: "Higher Secondary Certificate (HSC)",
    school: "Pratibha Junior College, Chinchwad",
    detail: null,
  },
  {
    id: "ssc",
    period: "Feb 2020 – Mar 2021",
    degree: "Secondary School Certificate (SSC)",
    school: "Ganesh International School, Chikhali",
    detail: null,
  },
];

export const certifications = [
  { id: "fortune", title: "Java Full-Stack Development", issuer: "Fortune Cloud Technologies" },
  { id: "deloitte-cyber", title: "Cyber Security Job Simulation", issuer: "Deloitte" },
  { id: "deloitte-tech", title: "Technology Job Simulation", issuer: "Deloitte" },
  { id: "excelr", title: "Vibe Coding with Generative AI", issuer: "ExcelR" },
  { id: "nptel", title: "Cyber Security", issuer: "NPTEL" },
  { id: "be10x", title: "AI Tools Workshop", issuer: "be10x" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About & Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
