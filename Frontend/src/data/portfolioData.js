import {
  MapPin,
  Briefcase,
  GraduationCap,
  Globe,
  Mail,
  Target,
  Code2,
  Puzzle,
  BookOpen,
  Users
} from 'lucide-react'

export const navLinks = ['Home', 'About', 'Projects', 'Skills', 'Achievements']

export const aboutDetails = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    colorClass: 'bg-rose-950/80 text-rose-400 group-hover:bg-rose-500 group-hover:shadow-[0_0_15px_rgba(244,63,94,0.4)]',
  },
  {
    icon: Briefcase,
    label: 'Freelance',
    value: 'Available for work',
    colorClass: 'bg-emerald-950/80 text-emerald-400 group-hover:bg-emerald-500 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech ECE (2023 – 2027)',
    colorClass: 'bg-indigo-950/80 text-indigo-400 group-hover:bg-indigo-500 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]',
  },
  {
    icon: Globe,
    label: 'Languages',
    value: 'English, Hindi',
    colorClass: 'bg-amber-950/80 text-amber-400 group-hover:bg-amber-500 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'shubhamyk6369@gmail.com',
    colorClass: 'bg-cyan-950/80 text-cyan-400 group-hover:bg-cyan-500 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]',
  },
  {
    icon: Target,
    label: 'Focus',
    value: 'Clean Code • Problem Solving • System Design',
    colorClass: 'bg-sky-950/80 text-sky-400 group-hover:bg-sky-500 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.4)]',
  },
]

export const aboutApproaches = [
  {
    icon: Code2,
    title: 'Build Real Projects',
    description: 'I learn best by building. I turn ideas into practical web applications and focus on solving real-world problems.',
    badgeColor: 'bg-cyan-950/80 text-cyan-400 border-cyan-500/40 group-hover:bg-cyan-500',
    cardHover: 'hover:border-cyan-500/60 hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]',
  },
  {
    icon: Puzzle,
    title: 'Problem Solver',
    description: 'DSA has helped me develop a structured approach to breaking down problems and finding efficient solutions.',
    badgeColor: 'bg-indigo-950/80 text-indigo-400 border-indigo-500/40 group-hover:bg-indigo-500',
    cardHover: 'hover:border-indigo-500/60 hover:shadow-[0_0_25px_rgba(99,102,241,0.25)]',
  },
  {
    icon: BookOpen,
    title: 'Explore & Learn',
    description: "I’m continuously exploring AI/ML and modern technologies to expand what I can build beyond traditional web development.",
    badgeColor: 'bg-blue-950/80 text-blue-400 border-blue-500/40 group-hover:bg-blue-500',
    cardHover: 'hover:border-blue-500/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]',
  },
  {
    icon: Users,
    title: 'Keep Improving',
    description: 'Every project is an opportunity to write better code, understand new concepts, and become a better developer.',
    badgeColor: 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 group-hover:bg-emerald-500',
    cardHover: 'hover:border-emerald-500/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]',
  },
]

export const projectsData = [
  {
    id: 1,
    title: 'CampusPath AI',
    description: 'AI-powered career guidance platform with roadmaps, GitHub analyzer, portfolio builder and more.',
    tags: ['MERN Stack', 'Socket.io', 'Three.js', 'AI'],
    github: 'https://github.com/Shubham-k-yadav/Campus-Path-Ai',
    githubText: 'github.com/Shubham-k-yadav/Campus-Path-Ai',
    image: '/campuspath.png',
    liveUrl: 'https://campus-path-ai-lsc5.onrender.com/',
  },
  {
    id: 2,
    title: 'MedLink',
    description: 'Blockchain-based healthcare platform for secure medical records and doctor-patient communication.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Solidity'],
    github: 'https://github.com/Shubham-k-yadav/medlink',
    githubText: 'github.com/Shubham-k-yadav/medlink',
    image: '/medlink.png',
    liveUrl: 'https://github.com/Shubham-k-yadav/medlink',
  },
  {
    id: 3,
    title: 'Prompt-Ops',
    description: 'LLM Prompt Management & Operations platform to organize, test and optimize prompts efficiently.',
    tags: ['MERN Stack', 'LLM', 'MongoDB'],
    github: 'https://github.com/Shubham-k-yadav/prompt-ops',
    githubText: 'github.com/Shubham-k-yadav/prompt-ops',
    image: '/promptops.png',
    liveUrl: 'https://github.com/Shubham-k-yadav/prompt-ops',
  },
]

export const tagColorMap = {
  'MERN Stack': 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300',
  'Socket.io': 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300',
  'Three.js': 'bg-sky-950/70 border-sky-500/40 text-sky-300',
  'AI': 'bg-rose-950/70 border-rose-500/40 text-rose-300',
  'Next.js': 'bg-slate-800/80 border-slate-600/40 text-slate-200',
  'Node.js': 'bg-green-950/70 border-green-500/40 text-green-300',
  'MongoDB': 'bg-teal-950/70 border-teal-500/40 text-teal-300',
  'Solidity': 'bg-amber-950/70 border-amber-500/40 text-amber-300',
  'LLM': 'bg-blue-950/70 border-blue-500/40 text-blue-300',
}

export const technicalSkillsCategories = [
  {
    id: 'programming',
    title: 'Programming Languages',
    iconType: 'code',
    borderColor: ' group-hover:border-purple-500/70',

    iconBg: 'bg-purple-500',
    glowColor: 'shadow-[0_0_25px_rgba(168,85,247,0.15)]',
    items: [
      { name: 'C', key: 'c' },
      { name: 'C++', key: 'cpp' },
      { name: 'Python', key: 'python' },
      { name: 'Java', key: 'java' },
      { name: 'JavaScript', key: 'javascript' },
      { name: 'SQL', key: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconType: 'monitor',
    borderColor: 'border-emerald-500/30 group-hover:border-emerald-500/70',

    iconBg: 'bg-emerald-500',
    glowColor: 'shadow-[0_0_25px_rgba(16,185,129,0.15)]',
    items: [
      { name: 'React.js', key: 'react' },
      { name: 'Redux', key: 'redux' },
      { name: 'Tailwind CSS', key: 'tailwind' },
      { name: 'HTML5', key: 'html5' },
      { name: 'CSS3', key: 'css3' },
      { name: 'Figma', key: 'figma' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    iconType: 'server',
    borderColor: 'border-indigo-500/30 group-hover:border-indigo-500/70',

    iconBg: 'bg-indigo-500',
    glowColor: 'shadow-[0_0_25px_rgba(99,102,241,0.15)]',
    items: [
      { name: 'Node.js', key: 'nodejs' },
      { name: 'Express.js', key: 'express' },
      { name: 'MongoDB', key: 'mongodb' },
      { name: 'MySQL', key: 'mysql' },
      { name: 'Firebase', key: 'firebase' },
      { name: 'REST APIs', key: 'rest' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Others',
    iconType: 'tools',
    borderColor: 'border-sky-500/30 group-hover:border-sky-500/70',

    iconBg: 'bg-sky-500/70',
    glowColor: 'shadow-[0_0_25px_rgba(56,189,248,0.15)]',
    items: [
      { name: 'Git & GitHub', key: 'github' },
      { name: 'VS Code', key: 'vscode' },
      { name: 'IntelliJ IDEA', key: 'intellij' },
      { name: 'Postman', key: 'postman' },
    ],
  },
]

export const coreCompetencies = [
  {
    title: 'Data Structures & Algorithms',
    description: 'Strong problem-solving skills with 450+ problems solved on LeetCode.',
    iconType: 'code',
    accentColor: 'border-purple-500/30 hover:border-purple-500',
    iconBg: 'bg-purple-950/80 text-purple-400 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.3)]',
    hover: "group-hover:bg-purple-500 group-hover:text-white"
  },
  {
    title: 'Full Stack Development',
    description: 'Building end-to-end web applications with MERN stack and modern tools.',
    iconType: 'rocket',
    accentColor: 'border-sky-500/30 hover:border-sky-500/70',
    iconBg: 'bg-sky-950/80 text-sky-400 border-sky-500/40 shadow-[0_0_15px_rgba(56,189,248,0.3)]',
    hover: "group-hover:bg-sky-500 group-hover:text-white",
  },
  {
    title: 'System Design',
    description: 'Knowledge of scalable system design, architecture patterns and best practices.',
    iconType: 'layers',
    accentColor: 'border-emerald-500/30 hover:border-emerald-500/70',
    iconBg: 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
    hover: "group-hover:bg-emerald-500 group-hover:text-white",
  },
  {
    title: 'Problem Solving',
    description: 'Analytical thinking and ability to solve complex real-world problems efficiently.',
    iconType: 'puzzle',
    accentColor: 'border-amber-500/30 hover:border-amber-500/70',
    iconBg: 'bg-amber-950/80 text-amber-400 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.3)]',
    hover: "group-hover:bg-amber-500 group-hover:text-white",
  },
]




