export const profile = {
  name: "Naveenkumar S",
  role: "Aspiring Software Developer",
  location: "Karur, Tamilnadu, India",
  email: "naveenkumar68545@gmail.com",
  phone: "+91 78710 00211",
  intro:
    "I'm a Software Developer passionate about building modern, responsive, and scalable web applications. I enjoy solving real-world problems through clean code, efficient system design, and continuous learning. My expertise includes Java, web development, and creating user-focused digital solutions.",
  aboutLong:
    "I am currently pursuing my B.E. in Electronics and Communication Engineering at Mahendra Engineering College. My academic journey is coupled with a strong interest in full-stack web development and software engineering. I am eager to apply my skills to real-world projects and gain hands-on industry experience through internship opportunities.",
  aboutFacts: [] as { label: string; value: string }[],
  social: {
    github: "https://github.com/Naveenkumar072006",
    linkedin: "https://www.linkedin.com/in/naveenkumar-s-499156340",
    email: "mailto:naveenkumar68545@gmail.com",
  },
  resumeUrl: "/resume.pdf",
}

export type Skill = { name: string; level: number; category: "software" | "hardware" }

export const skills: Skill[] = [
  { name: "Java", level: 85, category: "software" },
  { name: "Python", level: 80, category: "software" },
  { name: "C/C++", level: 75, category: "software" },
  { name: "JavaScript", level: 75, category: "software" },
  { name: "SQL", level: 80, category: "software" },
  { name: "HTML & CSS", level: 85, category: "software" },
  { name: "Git & GitHub", level: 80, category: "software" },
  { name: "Embedded Systems", level: 70, category: "hardware" },
  { name: "Arduino & Raspberry Pi", level: 75, category: "hardware" },
  { name: "MATLAB", level: 65, category: "hardware" },
]

export type Project = {
  title: string
  description: string
  image: string
  tech: string[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    title: "Smart Home Automation System",
    description:
      "Developed a smart home dashboard for monitoring and controlling devices in real time. Implemented energy tracking, security management, and automation features using modern web technologies.",
    image: "/project-1.png",
    tech: ["React", "Vite", "Node.js", "IoT", "Arduino"],
    github: "https://github.com/Naveenkumar072006/Home-Automation-system",
    demo: "https://home-automation-system-beta.vercel.app/",
  },
  {
    title: "AI-Powered Learning Platform",
    description:
      "Built an AI-based learning platform that visualizes concepts through dynamic knowledge graphs. Improved learning experience with interactive and personalized content organization.",
    image: "/project-2.png",
    tech: ["React", "TypeScript", "Python", "Neo4j"],
    github: "https://github.com/Naveenkumar072006/AI-Learning-Assistant",
    demo: "https://ai-learning-assistant-umber.vercel.app/",
  },
  {
    title: "NovaMart Full Stack E-Commerce",
    description:
      "Developed a full-stack e-commerce application with authentication, product management, and shopping cart features. Designed a responsive and user-friendly interface for seamless online shopping.",
    image: "/project-3.png",
    tech: ["React", "Express", "Node.js", "MongoDB"],
    github: "https://github.com/Naveenkumar072006/Novamart-India",
    demo: "https://novamart-india-mhlw.vercel.app/",
  },
]

export type TimelineItem = {
  title: string
  org: string
  period: string
  description: string
}

export const experience: TimelineItem[] = [
  {
    title: "Coding & Electronics Instructor (Volunteer)",
    org: "School Outreach Programs",
    period: "2024 — Present",
    description:
      "Teaching coding and electronics basics to local school students, fostering early interest in technology and engineering.",
  },
  {
    title: "Event Organizer (Volunteer)",
    org: "College Tech Fests",
    period: "2024 — Present",
    description:
      "Helping organize college technical festivals and hackathons, managing registration, logistics, and student coordination.",
  },
  {
    title: "Lab & Project Mentor (Volunteer)",
    org: "Academic Labs",
    period: "2024 — Present",
    description:
      "Mentoring juniors in practical labs and project work, explaining concepts, and troubleshooting circuits.",
  },
]

export const education: TimelineItem[] = [
  {
    title: "B.E in Electronics & Communication Engineering",
    org: "Mahendra Engineering College",
    period: "2024 — 2028",
    description:
      "Focusing on software development, Java programming, web technologies, data structures, and problem-solving. Building responsive web applications and continuously improving coding skills. Maintaining a current CGPA of 8.5/10.",
  },
]

export type Achievement = {
  icon: string
  value: string
  label: string
}

export const achievements: Achievement[] = [
  { icon: "rocket", value: "15+", label: "Projects Completed" },
  { icon: "lightbulb", value: "500+", label: "Problems Solved" },
  { icon: "trophy", value: "3+", label: "Hackathons Won" },
  { icon: "laptop", value: "10,000", label: "Lines of Clean Code" },
]

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
]
