import {
  Coffee, Braces, Terminal, FileCode, Atom, Globe, Paintbrush, Wind,
  Server, Database, Flame, Boxes, Network, Code, Palette, GitBranch, Laptop,
  Music, LayoutDashboard, MapPinned, Users, Puzzle, MessageCircle, Clock, Compass,
} from "lucide-react";

export const profile = {
  name: "Dinesh M",
  logo: "PORTFOLIO",
  title: "B.Tech Information Technology Student | Aspiring Software Developer",
  subtitle: "Aspiring Software Developer",
  intro:
    "I'm Dinesh, an Information Technology student passionate about software development, web technologies, and building innovative digital solutions. I enjoy learning new technologies, solving problems, and transforming ideas into practical applications.",
  location: "Chennai, Tamil Nadu, India",
  email: "dineshm2716@gmail.com",
  linkedin: "https://linkedin.com/in/dinesh-m-a058522a0",
  github: "https://github.com/dineshm2716-hash",
  photo: "/profile.jpeg",
  resume: "/Dinesh_M_Resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 3, suffix: "+", label: "Projects" },
  { value: 3, suffix: "+", label: "Certifications" },
  { value: 5, suffix: "-Star", label: "Java HackerRank Achievement" },
  { value: 2027, suffix: "", label: "Graduate" },
];

export const about = {
  heading: "A Little About Me",
  text: "I'm currently pursuing B.Tech in Information Technology at Panimalar Engineering College. I have a strong interest in Java programming, web development, and software engineering. I enjoy developing applications, exploring new technologies, and improving my problem-solving skills. My goal is to build efficient and scalable software solutions while continuously learning and growing as a developer.",
};

export const skillGroups = [
  {
    title: "Programming Languages",
    items: [
      { name: "Java", icon: Coffee },
      { name: "C", icon: Terminal },
      { name: "Python", icon: FileCode },
      { name: "JavaScript", icon: Braces },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: Atom },
      { name: "HTML5", icon: Globe },
      { name: "CSS3", icon: Paintbrush },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { name: "Node.js", icon: Server },
      { name: "SQL", icon: Database },
      { name: "Firebase", icon: Flame },
    ],
  },
  {
    title: "Core Computer Science",
    items: [
      { name: "Object-Oriented Programming", icon: Boxes },
      { name: "Data Structures and Algorithms", icon: Network },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Eclipse IDE", icon: Laptop },
      { name: "VS Code", icon: Code },
      { name: "Figma", icon: Palette },
      { name: "GitHub", icon: GitBranch },
    ],
  },
];

// `github` and `demo` stay empty until real URLs exist. The GitHub button then
// falls back to the profile link and the Live Demo button is hidden.
export const projects = [
   {
    title: "Grand Line AI – AI Productivity Dashboard",
    icon: Compass,
    tone: "sky",
    tags: ["React", "Spring Boot", "MongoDB", "Gemini API", "JWT"],
    points: [
      "Built a full-stack web app with a React frontend, a Spring Boot REST API and a MongoDB Atlas database.",
      "Integrated Google Gemini through the backend to power the AI features, with retry handling.",
      "Secured the API with Spring Security, JWT authentication and BCrypt password hashing.",
      "Designed a responsive interface with dark and light themes, and deployed it on Vercel, Render and Atlas.",
    ],
    github: "https://github.com/dineshm2716-hash/grand-line-ai",
    demo: "https://dineshmproject2.vercel.app",
  },
  {
    title: "Student ERP System",
    icon: LayoutDashboard,
    tone: "sky",
    tags: ["React", "Spring Boot", "SQL", "OOP"],
    points: [
      "Designed a full-stack ERP system to manage student records and attendance.",
      "Built REST APIs using Spring Boot.",
      "Developed a responsive React interface.",
      "Used SQL for structured data storage and retrieval.",
    ],
    github: "https://github.com/dineshm2716-hash/Student-erp",
    demo: "https://dineshmproject1.vercel.app",
  },
  {
    title: "GeoValueAnalyzer",
    icon: MapPinned,
    tone: "blue",
    tags: ["HTML", "CSS"],
    points: [
      "Built an interactive web page demonstrating a machine learning-based geospatial analysis system.",
      "Designed a clean interface to present geospatial data and property value insights.",
      "Structured the layout to communicate analysis results clearly.",
    ],
    github: "",
    demo: "",
  },
  {
    title: "Musify – Music Streaming Web Application",
    icon: Music,
    tone: "lavender",
    tags: ["React.js", "Node.js", "Firebase", "Cloudinary"],
    points: [
      "Developed a full-stack music streaming application.",
      "Used React.js for the frontend and Node.js for the backend.",
      "Integrated Firebase for real-time data storage and user management.",
      "Used Cloudinary for media uploads, storage, and audio streaming.",
    ],
    github: "",
    demo: "",
  },
  
];

export const education = [
  {
    degree: "B.Tech Information Technology",
    school: "Panimalar Engineering College",
    period: "2023 – 2027",
    score: "CGPA: 7.7 / 10",
  },
  {
    degree: "Higher Secondary Education",
    school: "Aim Matric Higher Secondary School",
    period: "2021 – 2023",
    score: "Class XII: 70.6%",
  },
];

export const certifications = [
  { title: "Data Science for Engineers", issuer: "NPTEL" },
  { title: "Web Development", issuer: "TestYantra" },
  { title: "Introduction to Java", issuer: "Infosys Springboard" },
];

export const achievements = [
  "Earned 5-star in Java on HackerRank.",
  "Participated in Smart India Hackathon (SIH).",
  "Collaborated with a team to develop an innovative solution.",
];

export const softSkills = [
  { name: "Teamwork", icon: Users },
  { name: "Problem-Solving", icon: Puzzle },
  { name: "Communication", icon: MessageCircle },
  { name: "Time Management", icon: Clock },
];
