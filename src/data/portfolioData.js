export const personalInfo = {
  name: "Prathmesh Mishra",
  firstName: "Prathmesh",
  brandName: "Prathmesh",
  title: "Electronics & Computer Engineering Student",
  location: "Mumbai, India",
  phone: "",
  emails: {
    primary: "prathmeshmishra234@gmail.com",
    secondary: "",
  },
  summary:
    "Motivated student with an interest in programming, electronics, and embedded systems. Currently learning programming fundamentals in Python and Java while exploring practical technologies such as Arduino and ESP32.",
  resumeUrl: "/Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/prathmeshmishra088",
  linkedin: "#",
  instagram: "#",
};

export const heroContent = {
  greeting: "Hi, I'm Prathmesh Mishra",
  titleHighlight: "Electronics & Computer Student",
  subtitle:
    "I build practical projects using Python, Java, Arduino, ESP32, and Unity.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:prathmeshmishra234@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Prathmesh,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Prathmesh Mishra</span>, a motivated student based in Mumbai, India, dedicated to crafting and exploring electronics, embedded systems, and software development.`,
  techStack: ["Python", "Arduino", "Unity"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into practical projects",
  description:
    "I follow a structured approach to integrate electronics and software.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals and constraints to lay a rock-solid foundation.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean circuit designs and intuitive architecture.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building solutions using Arduino, ESP32, Python, and Java.",
    },
    {
      number: "04",
      title: "Test",
      text: "Rigorous testing and debugging of hardware and software components.",
    },
  ],
  endText: "Ready to innovate!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python (Basic)", level: 80 },
        { name: "Java (Basic)", level: 75 }
      ]
    },
    {
      title: "Technologies & Tools",
      skills: [
        { name: "Arduino", level: 85 },
        { name: "ESP32", level: 80 },
        { name: "Unity (2D)", level: 80 },
        { name: "Sensors", level: 85 },
        { name: "Basic Circuit Design", level: 75 }
      ]
    },
    {
      title: "Core Concepts",
      skills: [
        { name: "Object-Oriented Programming", level: 80 },
        { name: "Debugging", level: 85 },
        { name: "Basic Electronics", level: 85 }
      ]
    }
  ]
};

// Emptied unused data
export const contentCreation = { categories: [] };
export const certificates = { featured: [] };

export const leadershipList = [];

// Reusing internshipsList for Technical Activities / Experience
export const internshipsList = [
  {
    organization: "Technical Hackathon",
    role: "Participant",
    duration: "Event",
    skills: ["Game Development", "Team Collaboration"],
    tech: ["Unity (2D)", "Programming"]
  },
  {
    organization: "Technical Workshops",
    role: "Attendee",
    duration: "Various",
    skills: ["Electronics", "Programming Fundamentals"],
    tech: ["Arduino", "ESP32"]
  },
  {
    organization: "Collaborative Learning",
    role: "Active Member",
    duration: "Ongoing",
    skills: ["Problem-Solving", "Analytical Thinking"],
    tech: ["Python", "Java"]
  }
];

export const softSkillsList = [
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating with a team to develop functional projects." },
  { name: "Problem-Solving", icon: "🧩", desc: "Contributing to team discussions and problem-solving during development." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new tools and programming fundamentals." },
  { name: "Analytical Thinking", icon: "🧠", desc: "Analyzing problems to implement effective solutions." },
  { name: "Communication", icon: "💬", desc: "Clear and concise interaction with team members." },
  { name: "Languages", icon: "🌐", desc: "Fluent in English, Hindi, and Marathi." }
];

export const projects = [
  {
    id: "unity-2d-game",
    number: "01",
    badge: "🎮 Game Dev",
    title: "Unity 2D Game Development",
    description:
      "Collaborated with a team to develop a functional 2D game using Unity. Assisted in implementing basic gameplay mechanics and testing game functionality. Contributed to team discussions and problem-solving during the development process.",
    techTags: [
      "Unity (2D)",
      "Game Mechanics",
      "Testing",
      "Team Collaboration"
    ],
    links: {
      github: "https://github.com/prathmeshmishra088",
      demo: null,
    },
    isFlagship: true,
  }
];

export const education = {
  degree: "Diploma in Electronics and Computer Engineering",
  institution: "Vidyalankar Polytechnic, Mumbai",
  cgpa: "Currently in Second Year",
  graduation: "2027",
  twelfth: "",
  tenth: "SSC (Vidyamandir English High School) – 79.60%",
};

export const footerContent = {
  taglines: [
    "Electronics & Computer Engineering",
    "Python · Java · Arduino",
    "Embedded Systems",
  ],
  credential: "Diploma Student",
  copyright: `© ${new Date().getFullYear()} Prathmesh Mishra | Built with React`,
};

