export const content = {
  personalInfo: {
    name: "Miles Morales",
    title: "Brooklyn's One and Only Spider-Man & Creative Developer",
    alias: "Spider-Man",
    bio: "Just a kid from Brooklyn who got bitten by a radioactive spider. Now, when I'm not balancing school and saving the city, I design and build highly interactive web experiences that bend gravity.",
    socials: [
      { name: "GitHub", url: "https://github.com" },
      { name: "LinkedIn", url: "https://linkedin.com" },
      { name: "Twitter", url: "https://twitter.com" }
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
  ]
};
