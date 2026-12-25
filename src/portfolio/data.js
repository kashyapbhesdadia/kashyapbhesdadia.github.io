// All the words on the portfolio live here.
// To update the site, you usually only need to edit this file.

const GITHUB = "https://github.com/kashyapbhesdadia";

export const profile = {
  name: "Kashyap Bhesdadia",
  firstName: "Kashyap",
  email: "kashyapbhesdadia1710@gmail.com",
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/kashyap-bhesdadia-65b7ab277/",
  intro:
    "I build full-stack web apps with React, Node.js and PostgreSQL. Right now I'm studying for a master's in International Information Systems at FAU Erlangen-Nürnberg.",
};

export const navLinks = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "open-source", label: "Open source" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
];

export const skills = [
  { title: "Frontend", color: "tomato", items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
  { title: "Backend", color: "cobalt", items: ["Node.js", "Express", "REST APIs", "Drizzle ORM"] },
  { title: "Databases", color: "teal", items: ["PostgreSQL", "MySQL"] },
  { title: "Languages and tools", color: "marigold", items: ["Python", "C++", "C", "Git", "GitHub", "Postman"] },
];

export const experience = {
  company: "TechSmith Solutions Pvt. Ltd.",
  role: "Software Development Intern",
  period: "December 2025 – May 2026",
  summary:
    "I worked on hospital management software (HIMS). I built the pharmacy token management system, and charts that show which medical store sells the most medicine and at what time of day.",
};

// Made-up numbers for the small demo next to the internship.
// Each "sold" list has one number per two-hour slot, starting at these hours.
export const hours = [8, 10, 12, 14, 16, 18];
export const stores = [
  { name: "Main store", sold: [42, 96, 71, 38, 64, 53] },
  { name: "OPD store", sold: [58, 84, 40, 29, 47, 22] },
  { name: "Night store", sold: [12, 9, 14, 18, 45, 88] },
];

export const busProject = {
  title: "Sleeper Bus Booking",
  period: "Dec 2025 – Jan 2026",
  text: "A full-stack booking system for overnight buses between Ahmedabad and Mumbai. Riders pick a berth on a live seat map, add meals and get their ticket by email. A nearest-neighbour model estimates how likely the bus is to sell out.",
  tech: ["React", "Node.js", "Express", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
  code: `${GITHUB}/Bus_Booking_System`,
};

export const projects = [
  {
    title: "Jobify",
    color: "tomato",
    text: "A recruitment platform where people browse jobs, upload a resume and follow the status of their applications.",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    code: `${GITHUB}/Jobify`,
  },
  {
    title: "Vulnerability Prediction",
    color: "marigold",
    text: "University coursework that collects npm, GitHub and security-advisory data to predict which packages will have a vulnerability next.",
    tech: ["Python", "FastAPI", "Docker"],
    code: `${GITHUB}/pcom-01-vulnerability-prediction`,
  },
];

// Open source projects I contribute to
export const openSource = [
  {
    name: "Oppia",
    color: "tomato",
    about: "A free learning platform that makes quality education available to everyone.",
    work: "Accessibility fixes, interface bugs and data validation jobs.",
    url: "https://github.com/oppia/oppia",
  },
  {
    name: "Elastic UI",
    color: "teal",
    about: "The React component library behind Elastic's products.",
    work: "Modernising the icon component by moving it from a class to a function.",
    url: "https://github.com/elastic/eui",
  },
  {
    name: "Hema",
    color: "pink",
    about: "A community app that connects people who urgently need blood with nearby donors.",
    work: "Page titles for every route and a friendlier 404 page.",
    url: "https://github.com/TheVicky1/Hema",
  },
];

export const education = [
  {
    place: "Nürnberg, Germany",
    school: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)",
    degree: "M.Sc. International Information Systems",
    period: "2026 – present",
  },
  {
    place: "Nadiad, India",
    school: "Dharmsinh Desai University",
    degree: "B.Tech. Information Technology",
    period: "2022 – 2026",
  },
  {
    place: "Rajkot, India",
    school: "Jay International School",
    degree: "Secondary and higher secondary",
    period: "2019 – 2022",
  },
];

export const achievements = [
  {
    title: "AWS Academy Graduate",
    text: "Completed AWS Academy Cloud Foundations.",
  },
  {
    title: "JPMorgan Chase virtual internship",
    text: "A Forage job simulation covering project setup, an H2 database and a REST API.",
  },
  {
    title: "DUHacks 3.0",
    text: "Hackathon web app that helps students find paying-guest rooms and owners list them.",
  },
];

// The resume card. Education, skills and certificates come from the lists above.
// This site is public, so keep your phone number and home address out of here.
export const resume = {
  title: "Full-stack developer",
  location: "Nürnberg, Germany",
  profile:
    "M.Sc. student in International Information Systems at FAU Erlangen-Nürnberg with a B.Tech. in Information Technology. I build full-stack web applications with React, Node.js, Express and PostgreSQL, and I contribute to open source.",
  lookingFor:
    "Looking for a working student (Werkstudent) role in frontend or full-stack development, 20 hours per week.",
  experience: [
    "Developed a pharmacy token management module for the company's hospital management software (HIMS).",
    "Built the backend and database logic for the token queue and the sales reports.",
  ],
  projects: [
    {
      name: "Sleeper Bus Booking",
      period: "Dec 2025 – Jan 2026",
      text: "Seat selection, booking confirmations and a sell-out risk prediction. React, Node.js, PostgreSQL, Drizzle ORM.",
    },
    {
      name: "Jobify",
      period: "Dec 2024 – Apr 2025",
      text: "Recruitment platform with job listings, resume uploads and application tracking. React, Node.js, PostgreSQL.",
    },
  ],
};
