export const content = {
  personalInfo: {
    name: "Kunal Sharma",
    title: "Brooklyn's One and Only Spider-Man & Creative Developer",
    alias: "Spider-Man",
    bio: "Just a kid from Brooklyn who got bitten by a radioactive spider. Now, when I'm not balancing school and saving the city, I design and build highly interactive web experiences that bend gravity.",
    email: "s733749@gmail.com",
    socials: [
      { name: "GitHub", url: "https://github.com/SPIDEY777" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/kunal-sharma-penetration-tester/" },
      { name: "Twitter", url: "https://x.com/KUNALSHARMA_490" }
    ]
  },
  skills: [
    { category: "Web Tech", items: ["React", "JavaScript (ES6+)", "Vite", "HTML5 & CSS3"] },
    { category: "Creative & Motion", items: ["GSAP", "tsParticles", "SVG Animation", "WebGL"] },
    { category: "Spidey Powers", items: ["Web-swings", "Bio-electrokinesis (Venom Strike)", "Active Camouflage", "Spidey-Sense API"] }
  ],
  projects: [
    {
      id: "web-shooter-hud",
      title: "Web-Shooter HUD Dashboard",
      description: "A real-time telemetry dashboard for monitoring web-fluid levels, pressure, and trajectory calculations. Built with React and GSAP.",
      tags: ["React", "GSAP", "CSS Variables"],
      link: "#"
    },
    {
      id: "multiverse-portal",
      title: "Alchemax Multiverse Portal",
      description: "An interactive visualization of dimensional anomalies and portal coordinates across the Spider-Verse. Uses tsParticles for collider visualization.",
      tags: ["JavaScript", "tsParticles", "Canvas"],
      link: "#"
    },
    {
      id: "brooklyn-beats",
      title: "Brooklyn Beats",
      description: "A custom audio visualizer app playing local Brooklyn tracks with customized interactive sound waves.",
      tags: ["React", "Web Audio API", "CSS Grid"],
      link: "#"
    }
  ],
  skillsData: [
    {
      category: "Languages",
      items: [
        { name: "Java", proficiency: 92, icon: "Java" },
        { name: "Python", proficiency: 85, icon: "Python" },
        { name: "C", proficiency: 75, icon: "C" },
        { name: "JavaScript", proficiency: 88, icon: "JavaScript" }
      ]
    },
    {
      category: "Backend & Databases",
      items: [
        { name: "Spring Boot", proficiency: 95, icon: "SpringBoot" },
        { name: "Spring Security", proficiency: 88, icon: "SpringSecurity" },
        { name: "JWT", proficiency: 85, icon: "Jwt" },
        { name: "Hibernate", proficiency: 82, icon: "Hibernate" },
        { name: "PostgreSQL", proficiency: 86, icon: "Postgresql" },
        { name: "Maven", proficiency: 80, icon: "Maven" }
      ]
    },
    {
      category: "DevOps & Tooling",
      items: [
        { name: "Docker", proficiency: 84, icon: "Docker" },
        { name: "Git", proficiency: 90, icon: "Git" },
        { name: "GitHub", proficiency: 92, icon: "Github" },
        { name: "Linux", proficiency: 85, icon: "Linux" },
        { name: "Postman", proficiency: 87, icon: "Postman" },
        { name: "IntelliJ IDEA", proficiency: 94, icon: "Intellij" }
      ]
    }
  ],
  projectsData: [
    {
      name: "Web-Shooter Diagnostics API",
      description: "High-performance endpoint telemetry tracking chamber pressure, discharge velocity, and fluid viscosity in real-time. Prevents nozzle failure under critical load.",
      stack: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
      github: "https://github.com/SPIDEY777/web-shooter-api",
      status: "Completed"
    },
    {
      name: "Alchemax Intrusion Detector",
      description: "An automated threat intelligence scanner that monitors unauthorized dimension-hops and network anomalies across alternate spider-verses.",
      stack: ["Python", "Docker", "Linux", "Git"],
      github: "https://github.com/SPIDEY777/alchemax-detector",
      status: "In Progress"
    },
    {
      name: "Oscorp Secure Vault Shield",
      description: "A cryptographically locked Spring Boot microservice designed to protect genetic database files from unauthorized cross-network access.",
      stack: ["Java", "Spring Boot", "JWT", "PostgreSQL"],
      github: "https://github.com/SPIDEY777/oscorp-vault",
      status: "In Progress"
    },
    {
      name: "Multiverse Anomaly Mapper",
      description: "An interactive React visualization portal mapping coordinate collisions and temporal tears. Consumes collision logs from a secured Postgres server.",
      stack: ["JavaScript", "Spring Boot", "PostgreSQL", "Maven"],
      github: "https://github.com/SPIDEY777/anomaly-mapper",
      status: "Completed"
    }
  ]
};
