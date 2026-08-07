export interface SkillItem {
  name: string;
  iconName?: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  image: string;
  verificationUrl?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Devesh Gawas",
    role: "Third Year B.E. CS Student",
    headline: "Hi, I'm Devesh Gawas",
    subtitle:
      "Building intelligent applications with AI, Next.js, and modern web technologies.",
    location: "Maharashtra, India",
    relocateText: "Open to relocate",
    phone: "+91 8669056181",
    education: "Third Year B.E. CS",
    university: "Mumbai University",
    email: "deveshg986@gmail.com",
    github: "https://github.com/Deveshg986",
    linkedin: "https://www.linkedin.com/in/devesh-gawas-b8792733a/",
    resumeUrl: "/Devesh_Gawas_Resume.pdf",
  },

  about: {
    story:
      "I'm a Third Year B.E. CS student passionate about building intelligent and scalable web applications. I love working with modern technologies and solving real-world problems.",
    cards: [
      {
        id: "education",
        label: "Education",
        title: "Third Year B.E. CS",
        subtitle: "Mumbai University",
        icon: "GraduationCap",
      },
      {
        id: "location",
        label: "Location",
        title: "Mumbai, India",
        subtitle: "Open to relocate",
        icon: "MapPin",
      },
      {
        id: "interests",
        label: "Interests",
        title: "AI, Web Dev, Problem Solving, Reading",
        subtitle: "",
        icon: "Heart",
      },
      {
        id: "code",
        label: "Code",
        title: "2+ Years of Coding",
        subtitle: "",
        icon: "Code2",
      },
      {
        id: "projects",
        label: "Projects",
        title: "15+ Completed",
        subtitle: "",
        icon: "FolderGit2",
      },
      {
        id: "certifications",
        label: "Certifications",
        title: "7+ Earned",
        subtitle: "",
        icon: "Award",
      },
      {
        id: "learning",
        label: "Currently Learning",
        title: "Advanced ML, Itroduction to Deep Learning",
        subtitle: "",
        icon: "BookOpen",
      },
      {
        id: "goal",
        label: "Goal",
        title: "To build impactful products and solve real-world problems.",
        subtitle: "",
        icon: "Target",
      },
    ],
  },

  skills: [
    {
      title: "Frontend",
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "HTML5" },
        { name: "CSS3" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "REST APIs" },
        { name: "JWT" },
      ],
    },
    {
      title: "AI / ML",
      skills: [
        { name: "Python" },
        { name: "Machine Learning" },
        // { name: "Deep Learning" },
        { name: "Pandas" },
        { name: "NumPy" },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "SQL" },
        // { name: "Prisma" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "resumind-ai",
      title: "Resumind AI",
      description:
        "AI-powered resume analyzer that scores resumes and provides smart suggestions.",
      image: "/projects/resumind.jpg",
      tags: ["Next.js", "Python", "FastAPI", "AI"],
      githubUrl: "https://github.com/Deveshg986/resumind-ai",
      liveUrl: "https://resumind-ai.vercel.app",
    },
    {
      id: "lost-and-found",
      title: "Lost & Found Web App",
      description:
        "A full-stack platform to report and find lost items with real-time updates.",
      image: "/projects/code-analyzer.jpg",
      tags: ["React", "Node.js", "MySQL", "JWT"],
      githubUrl: "https://github.com/Deveshg986/lost-and-found",
      liveUrl: "https://lost-found-demo.vercel.app",
    },
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      description:
        "My personal portfolio built with Next.js and Tailwind CSS.",
      image: "/projects/saas-dashboard.jpg",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/Deveshg986/portfolio",
      liveUrl: "https://deveshgawas.vercel.app",
    },
  ] as Project[],

  certificates: [
    {
      id: "cert-python",
      title: "Complete 2026 Python Bootcamp: Learn Python From Scratch",
      issuer: "Udemy",
      issueDate: "Issued May 2026",
      image: "/certificates/learn_python_from_scrach.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-GenAi",
      title: "Introduction to Generative AI Studio",
      issuer: "Google Cloud",
      issueDate: "Issued June 2026",
      image: "/certificates/Generative_AI_studio.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-AI",
      title: "Google AI Essentials",
      issuer: "Google",
      issueDate: "Issued July 2026",
      image: "/certificates/Google_Ai_Essentials.jpg",
      verificationUrl: "#",
    },
  ] as Certificate[],
};
