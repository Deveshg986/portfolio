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
    location: "Mumbai, India",
    relocateText: "Open to relocate",
    phone: "+91 93725 36503",
    education: "Third Year B.E. CS",
    university: "Mumbai University",
    email: "deveshgawas03@gmail.com",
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
        title: "Advanced AI, System Design, and Cloud Technologies",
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
        { name: "Deep Learning" },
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
        { name: "Prisma" },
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
      title: "Python for Beginners",
      issuer: "(HackerRank)",
      issueDate: "Issued May 2024",
      image: "/certificates/python-ds-cert.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-ml",
      title: "Introduction to Machine Learning",
      issuer: "(Coursera)",
      issueDate: "Issued Apr 2024",
      image: "/certificates/ai-ml-cert.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-aws",
      title: "AWS Cloud Practitioner",
      issuer: "(Amazon)",
      issueDate: "Issued Mar 2024",
      image: "/certificates/fullstack-cert.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-sql",
      title: "SQL (Advanced)",
      issuer: "(HackerRank)",
      issueDate: "Issued Feb 2024",
      image: "/certificates/python-ds-cert.jpg",
      verificationUrl: "#",
    },
    {
      id: "cert-rwd",
      title: "Responsive Web Design",
      issuer: "(freeCodeCamp)",
      issueDate: "Issued Jan 2024",
      image: "/certificates/fullstack-cert.jpg",
      verificationUrl: "#",
    },
  ] as Certificate[],
};
