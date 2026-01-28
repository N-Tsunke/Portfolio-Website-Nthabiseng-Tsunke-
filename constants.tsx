import { Project, Education, Experience, SkillCategory, Certificate } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Resume AI",
    description: "An AI-powered application designed to analyze, optimize, and enhance resumes using large language models for better job matching and visibility.",
    link: "https://github.com/N-Tsunke/Resume-AI.git",
    tech: ["Python", "Gen AI", "NLP", "Streamlit"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Smart Gadget Dashboard",
    description: "An intelligent dashboard concept designed to manage connected devices and visualize system data in real time.",
    link: "https://smart-gadget-chi.vercel.app/",
    tech: ["React", "AI Integration", "Data Vis", "IoT Concepts"],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Human Resourcing & Hiring System",
    description: "A data-driven recruitment platform focused on optimizing hiring workflows and decision support. Leverages automation to streamline candidate evaluation.",
    link: "https://github.com/Evelyn95-dotcom/Human-Resourcing-and-Hiring/deployments/Production%20%E2%80%93%20human-resourcing-and-hiring-7luy",
    tech: ["Python", "Hiring Analytics", "Workflow Automation", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Account Tech Buddy",
    description: "A support-oriented application aimed at improving technical assistance and account management processes through intuitive UI and automated guidance.",
    link: "https://account-tech-buddy.vercel.app/",
    tech: ["Support Automation", "UI/UX", "Management", "Help Desk API"],
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Python Development & AI Foundations",
    issuer: "CAPACITI",
    date: "2024",
    description: "In-depth development program covering Python core concepts, algorithmic thinking, and foundational AI principles.",
    icon: "Cpu",
    link: "https://capeitinitiative-my.sharepoint.com/:b:/g/personal/nthabiseng_tsunke_capaciti_org_za/IQDHRZIqpQjMRYraJy0rSVutAUh1GUu8OVqxclYaV3JkqQo?e=g7zWx5"
  },
  {
    title: "Developing Interpersonal Skills",
    issuer: "Coursera",
    date: "2024",
    description: "Focused on communication, emotional intelligence, and building professional relationships to enhance workplace collaboration.",
    icon: "Users",
    link: "https://www.coursera.org/account/accomplishments/records/E6EK0O18D43M"
  },
  {
    title: "Write Professional Emails in English",
    issuer: "Coursera",
    date: "2024",
    description: "Mastering professional written communication and business etiquette for effective email correspondence.",
    icon: "Mail",
    link: "https://www.coursera.org/account/accomplishments/records/HWKCPP3VHPQH"
  },
  {
    title: "Verbal Communication and Presentation Skills",
    issuer: "Coursera",
    date: "2024",
    description: "Developing clear verbal communication and effective presentation techniques for professional settings.",
    icon: "MessageSquare",
    link: "https://www.coursera.org/account/accomplishments/records/160TUZI46RMY"
  },
  {
    title: "Introduction to Responsible AI",
    issuer: "Coursera",
    date: "2024",
    description: "Exploring the ethical considerations and frameworks for developing and implementing responsible AI technologies.",
    icon: "Shield",
    link: "https://www.coursera.org/account/accomplishments/records/SBLY8UBL57OB"
  },
  {
    title: "Generative AI with Large Language Models",
    issuer: "Coursera",
    date: "2024",
    description: "In-depth understanding of LLMs, their architecture, and applications in the generative AI landscape.",
    icon: "Cpu",
    link: "https://www.coursera.org/account/accomplishments/records/V6KZENNTHBPD"
  },
  {
    title: "Generative AI for Everyone",
    issuer: "Coursera",
    date: "2024",
    description: "A comprehensive overview of how Generative AI works and its impact on various industries and daily life.",
    icon: "Brain",
    link: "https://www.coursera.org/account/accomplishments/records/UUGWAFLGU17F"
  },
  {
    title: "Active Listening: Enhancing Communication Skills",
    issuer: "Coursera",
    date: "2024",
    description: "Techniques for better engagement and understanding through active listening in professional environments.",
    icon: "Users",
    link: "https://www.coursera.org/account/accomplishments/records/GS9GXO1G2Y62"
  },
  {
    title: "Work Smarter, Not Harder: Time Management",
    issuer: "Coursera",
    date: "2024",
    description: "Strategic time management for personal and professional productivity and goal achievement.",
    icon: "Award",
    link: "https://www.coursera.org/account/accomplishments/records/KS7W308GIZP9"
  },
  {
    title: "Emotional Intelligence",
    issuer: "Coursera",
    date: "2024",
    description: "Developing self-awareness and social skills to navigate workplace dynamics and lead effectively.",
    icon: "Users",
    link: "https://www.coursera.org/account/accomplishments/records/KMJ2B7NYUCWC"
  },
  {
    title: "AI Essentials",
    issuer: "Coursera",
    date: "2024",
    description: "Foundational concepts and essential skills for understanding and utilizing AI in modern workflows.",
    icon: "Cpu",
    link: "https://www.coursera.org/account/accomplishments/records/HCQV8QROUX3Q"
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Coursera",
    date: "2024",
    description: "Foundational knowledge of generative models and their underlying technology.",
    icon: "Sparkles",
    link: "https://www.coursera.org/account/accomplishments/records/08Z4FMDC133E"
  },
  {
    title: "AI For Everyone",
    issuer: "Coursera",
    date: "2024",
    description: "A high-level look at AI technology, its business implications, and how to build AI strategies.",
    icon: "Brain",
    link: "https://www.coursera.org/account/accomplishments/records/CMYQRCZCBFCS"
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "CAPACITI",
    qualification: "IT Support, Artificial Intelligence & Machine Learning (AI/ML)",
    duration: "Ongoing Learnership",
    description: "I am currently enrolled in an ongoing IT Support Learnership with a strong focus on Artificial Intelligence (AI) and Machine Learning (ML). This program is developing my practical skills in end-user support, system troubleshooting, and intelligent technologies, while introducing AI/ML concepts applied to real-world IT environments.",
    skills: [
      "Programming: Python (beginner–intermediate)",
      "Development Tools: Jupyter Notebook, Google AI Studio",
      "Libraries: NumPy, Pandas, Matplotlib (introductory level)",
      "Machine Learning Concepts: Data preprocessing, supervised learning fundamentals, model evaluation",
      "AI Tools: ChatGPT, Google AI tools, basic prompt engineering"
    ]
  },
  {
    institution: "Cisco Networking Academy",
    qualification: "Cybersecurity Certificate",
    duration: "Ongoing Learning",
    description: "I am currently pursuing an ongoing Cybersecurity certificate through Cisco Networking Academy, focused on building foundational and practical skills in network security, threat awareness, and secure system practices. This training strengthens my understanding of cybersecurity principles while supporting my growth in IT support and emerging technologies.",
    skills: [
      "Cybersecurity fundamentals",
      "Network security concepts",
      "Threats, vulnerabilities, and risk management",
      "Malware, phishing, and social engineering awareness",
      "Security policies and best practices",
      "Basic incident response and security monitoring",
      "Ethical and responsible use of technology"
    ]
  },
  {
    institution: "Skills Junction",
    qualification: "Generic Management NQF 5",
    duration: "Jan 2024 - Jan 2025",
    skills: [
      "Team leadership and supervision",
      "Performance management",
      "Project coordination",
      "Problem-solving and decision-making",
      "Risk management principles",
      "Business planning and reporting",
      "Communication and conflict management"
    ]
  },
  {
    institution: "People Solutions",
    qualification: "Business Administration NQF 4",
    duration: "Jan 2020 - Jan 2021",
    skills: [
      "Office administration processes",
      "Record and document management",
      "Customer and stakeholder support",
      "Data capturing and reporting",
      "Microsoft Office (Excel, Word, Outlook)",
      "Time management and organizational skills"
    ]
  },
  {
    institution: "Altron",
    qualification: "End User Computing NQF 3",
    duration: "Jan 2018 - Jan 2019",
    skills: [
      "IT end-user support",
      "Windows operating systems",
      "Hardware and software troubleshooting",
      "Microsoft Office support",
      "Basic networking concepts",
      "IT service desk fundamentals",
      "User support and ticket handling"
    ]
  },
  {
    institution: "Flavius Mareka TVET College",
    qualification: "Business Management N6",
    duration: "Jan 2015 - Nov 2017",
    skills: [
      "Business operations and administration",
      "Financial management principles",
      "Strategic planning and decision-making",
      "Customer service management",
      "Microsoft Office (Word, Excel, PowerPoint)",
      "Business communication and report writing"
    ]
  },
  {
    institution: "Secondary Education",
    qualification: "National Senior Certificate (Grade 12)",
    duration: "Completed 2014",
    skills: [
      "Commercial studies foundation",
      "Business Studies principles",
      "Accounting fundamentals",
      "Economics basics",
      "Communication skills",
      "Basic computer literacy",
      "Problem-solving and teamwork"
    ]
  }
];

export const WORK_EXPERIENCE: Experience[] = [
  {
    company: "Afrocentric Technologies",
    role: "IT Service Desktop Engineer",
    duration: "Nov 2021 - Jun 2023"
  },
  {
    company: "South African National Blood Service",
    role: "Business Administration Learner",
    duration: "Oct 2018 - Apr 2019"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "IT Support & Systems Administration",
    icon: "Monitor",
    skills: [
      "Windows 10/11 & Server Troubleshooting",
      "Microsoft Office Suite Support (Word, Excel, Outlook, PowerPoint)",
      "Incident Management & Ticketing Systems",
      "Desktop, Application & Basic Network Troubleshooting",
      "End-User Technical Guidance & Documentation",
      "Workflow Optimization & Time Management"
    ]
  },
  {
    title: "AI & Machine Learning",
    icon: "Brain",
    skills: [
      "Python for Scripting & Automation",
      "Data Preprocessing, Cleaning & Visualization",
      "Supervised & Unsupervised Learning",
      "Prompt Engineering",
      "Model Evaluation & Deployment Concepts",
      "AI Workflow Integration"
    ]
  },
  {
    title: "Professional & Soft Skills",
    icon: "Users",
    skills: [
      "Microsoft Office Proficiency",
      "Integrity & Accountability",
      "Time Management",
      "Team Collaboration",
      "Adaptability",
      "Strong Work Ethic",
      "Problem Solving"
    ]
  }
];

export const ABOUT_TEXT = {
  summary: "IT Support Technician and AI enthusiast with a strong focus on emerging technologies. I am building skills in artificial intelligence, machine learning, and cybersecurity while strengthening my foundation in user support, system troubleshooting, and secure technology practices. Passionate about problem-solving, continuous learning, and delivering effective technology support in evolving IT environments.",
  background: "I have a solid IT support foundation with hands-on exposure to troubleshooting Windows operating systems, managing help desk tickets, and assisting users with Microsoft Office applications in a structured support environment. I am currently expanding my skills in Artificial Intelligence and Machine Learning, with practical experience in Python, data analysis, machine learning fundamentals, and prompt engineering. In parallel, I am developing cybersecurity knowledge through the Cisco Networking Academy, focusing on networking fundamentals, security principles, and system protection"
};