export interface PortfolioProject {
  title: string;
  description: string;
  image: string;
  github?: string;
  live?: string;
  tags: string[];
  category: string;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  label: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillGroup {
  category: string;
  symbol: string;
  items: string[];
}

export interface PortfolioData {
  identity: {
    name: string;
    age?: number;
    sex?: string;
    country: string;
    specialization: string;
    focus: string;
    summary: string;
    roles: string[];
    education: {
      degree: string;
      abbreviation: string;
      field: string;
      institution: string;
      durationYears: number;
      details: string;
    };
  };
  contact: {
    phone: string;
    email: string;
  };
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    telegramUsername: string;
  };
  resumePath: string;
  profileImage: string;
  biography: string[];
  skills: SkillGroup[];
  projects: PortfolioProject[];
  experiences: ExperienceEntry[];
}

export const portfolio: PortfolioData = {
  identity: {
    name: "Henok Eshetu",
    country: "Ethiopia",
    specialization: "Backend & full-stack systems",
    focus: "Scalable software",
    summary:
      "Backend-focused full stack developer specializing in systems. Building elegant solutions with Java, Python, and React.",
    roles: [
      "Front-end Developer",
      "Back-end Developer",
      "Full-Stack Developer",
    ],
    education: {
      degree: "Bachelor of Science",
      abbreviation: "B.Sc.",
      field: "Computer Engineering",
      institution: "Bahir Dar University",
      durationYears: 5,
      details:
        "My education laid a strong foundation in computer architecture, software design patterns, algorithm optimization, and network systems.",
    },
  },
  contact: {
    phone: "+251967468126",
    email: "henokeshe2@gmail.com",
  },
  socials: {
    github: "https://github.com/HenzoZgreat",
    linkedin: "https://www.linkedin.com/in/henokeshe2/",
    instagram: "https://www.instagram.com/henzo_z_great/",
    telegramUsername: "henokeshe2",
  },
  resumePath: "/Henok_Eshetu_General_Professional_CV.pdf",
  profileImage: "/ProfilePic.png",
  biography: [
    "I’m a developer focused on backend systems, distributed architectures, and full-stack web applications.",
    "I build elegant solutions with Java, Python, and React, with a focus on scalable systems and maintainable software.",
  ],
  skills: [
    {
      category: "Frontend",
      symbol: "🎨",
      items: [
        "React",
        "Next.js",
        "Vite",
        "TailwindCSS",
        "Bootstrap",
        "TypeScript",
      ],
    },
    {
      category: "Backend",
      symbol: "⚙️",
      items: ["Java", "Spring Boot", "Python", "FastAPI"],
    },
    {
      category: "Database",
      symbol: "🗄️",
      items: ["MySQL", "MongoDB", "PostgreSQL"],
    },
    {
      category: "Tools & Platforms",
      symbol: "🛠️",
      items: ["Git", "GitHub", "Docker", "Railway", "Vercel", "Linux"],
    },
  ],
  projects: [
    {
      title: "Habesha Treasure",
      description:
        "Full-stack e-commerce platform for selling Ethiopian traditional products. Features admin panel, shopping cart, favorites, and Amharic language support with integrated payment methods.",
      image: "/habeshaTreasure.PNG",
      github: "https://github.com/HenzoZgreat/Habesha-Treasure-FullStack",
      live: "https://habesha-treasure-frontend.vercel.app/",
      tags: ["React", "Tailwind", "E-commerce", "Java Spring Boot", "MySQL"],
      category: "Full-Stack",
    },
    {
      title: "Student Managment System for Deutsche Medizin Collage",
      description:
        "A comprehensive student management system developed for a real college that currently uses it. Handles student registration, transcripts, assessment reports, student records, and administrative operations.",
      image: "/DeutscheLandingPage.PNG",
      live: "https://xn--deutsche-hochschule-fr-medizin-college-17d.tech/",
      tags: ["React", "Tailwind", "E-commerce", "Java Spring Boot", "MySQL"],
      category: "Full-Stack",
    },
    {
      title: "Workiye Baltena (ወርቅዬ ባልተና)",
      description:
        "A modern e-commerce platform designed to bring traditional Ethiopian baltena products to customers across Ethiopia, featuring product browsing, online ordering, Progressive Web Apps (PWA), and Telegram integration for product discovery and customer orders.",
      image: "/workiye-baltena.png",
      live: "https://workeye-baltena.vercel.app/",
      tags: [
        "Next.js",
        "Supabase",
        "Tailwind CSS",
        "PWA",
        "Telegram Integration",
      ],
      category: "Full-Stack",
    },
    {
      title: "Adinas General Hospital",
      description:
        "A professional hospital website designed to establish a strong online presence, showcase healthcare services, and provide visitors with easy access to important hospital information.",
      image: "/adinas.PNG",
      live: "https://afilass-general-pro-wg4z.vercel.app/",
      tags: ["Next.js", "Node.js", "Tailwind CSS"],
      category: "Business Websites",
    },
    {
      title: "Genesis Agricultural Business",
      description:
        "A modern business website developed to showcase agricultural products and services, strengthen the company's digital presence, and provide customers with an accessible online experience.",
      image: "/genesis.JPG",
      live: "https://genesis-mu-amber.vercel.app/",
      tags: ["Next.js", "Tailwind CSS", "TypeScript"],
      category: "Business Websites",
    },
    {
      title: "Matrix Calculator App",
      description:
        "A sophisticated matrix calculation application with intuitive UI for performing advanced matrix operations, easy manipulation and seamless copy-paste functionality.",
      image: "/matrixCalculator.PNG",
      github: "https://github.com/HenzoZgreat/Matrix-Calculator-App",
      live: "https://matrix-calculator-app.vercel.app/",
      tags: ["Next.js", "Tailwind", "ShadCn"],
      category: "Web Applications",
    },
  ],
  experiences: [
    {
      role: "Database Administrator",
      organization: "Amhara Civil Service",
      label: "Current",
      responsibilities: [
        "Work with an existing information management system and large databases.",
        "Access server environments to manage and maintain data.",
        "Process digital and scanned documents and transfer the information accurately into databases.",
      ],
      technologies: ["Databases", "Servers", "Data Entry & Migration"],
    },
    {
      role: "Full-Stack Developer",
      organization: "DreamMore",
      label: "DreamMore",
      responsibilities: [
        "Developed websites for different businesses, including Adinas General Hospital and Genesis Agricultural Business.",
        "Built responsive, performant interfaces and server logic with Next.js and Node.js.",
      ],
      technologies: ["Next.js", "Node.js", "Tailwind CSS"],
    },
    {
      role: "Software Development Intern",
      organization: "ANRS Innovations and Technology Bureau",
      label: "Internship",
      responsibilities: [
        "Worked on Habesha Treasure, an Ethiopian cultural-products e-commerce platform.",
        "Contributed to both frontend and backend development.",
      ],
      technologies: ["React", "Spring Boot", "MySQL"],
    },
  ],
};
