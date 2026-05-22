import React, { useState, useEffect } from 'react';
import profileImg from './assets/profile.png';
import { 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Server, 
  Database, 
  Wrench, 
  Award, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  Send, 
  Cpu, 
  Layers, 
  Terminal, 
  CheckCircle2, 
  User, 
  ArrowUpRight 
} from 'lucide-react';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


// Define Interface for Projects
interface Project {
  title: string;
  category: 'Full-Stack' | 'Frontend';
  tech: string[];
  date: string;
  description: string[];
  github?: string;
  demo?: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<'All' | 'Full-Stack' | 'Frontend'>('All');
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    'Full-Stack Developer',
    'ECE Student @ BIT Mesra',
    'Open Source Contributor',
    'Problem Solver'
  ];

  // Typing Effect
  useEffect(() => {
    const currentRole = roles[textIndex];
    let timer: number;

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 50);
    } else {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIndex === currentRole.length) {
      timer = window.setTimeout(() => setIsDeleting(true), 1500); // Wait before starting to delete
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex(prev => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  // Project List
  const projects: Project[] = [
    {
      title: "ESTORE Full-Stack E-Commerce Platform",
      category: "Full-Stack",
      tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT"],
      date: "May 2026",
      description: [
        "Engineered a full-stack e-commerce platform featuring a dual-interface system for seamless customer shopping and comprehensive administrative inventory management.",
        "Developed a secure RESTful API leveraging Node.js, Express, and TypeScript, integrating JWT authentication and encrypted MongoDB storage to ensure stringent data privacy."
      ],
      github: "https://github.com/rajkeshav0012-pixel/estore",
      demo: "https://estore-frontend-xi.vercel.app/",
    },
    {
      title: "AI Study Helper",
      category: "Full-Stack",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "LLM APIs"],
      date: "Mar 2026",
      description: [
        "Architected a full-stack educational platform integrating an AI-powered tutor, secure user authentication, and dynamic study progress tracking mechanisms.",
        "Constructed a robust Node.js backend proxy to securely interface with LLM APIs, effectively bypassing CORS restrictions to stream real-time, markdown-formatted responses."
      ],
      github: "https://github.com/rajkeshav0012-pixel/project-",
      demo: "https://project-tau-one-61.vercel.app/",
    },
    {
      title: "ECE Society Official Website",
      category: "Frontend",
      tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Radix UI"],
      date: "May 2025",
      description: [
        "Launched the official Next.js website for the Electronics and Communication Engineering Society of BIT Mesra, serving as a central hub for departmental events, blogs, and initiatives.",
        "Crafted a modern user interface utilizing Radix UI and Tailwind CSS, incorporating custom visual effects to establish a premium and professional brand identity."
      ],
      github: "https://github.com/rajkeshav0012-pixel/ECESocWeb",
      demo: "http://ece-soc-web-rho.vercel.app/events",
    }
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  // Form Submit Handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Sticky Header Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#hero" className="text-2xl font-bold font-heading text-white flex items-center gap-1 hover:opacity-85 transition-opacity">
            Keshav<span className="text-indigo-500">.</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-slate-300 hover:text-white hover:underline hover:underline-offset-4 decoration-indigo-500 transition-colors">About</a>
            <a href="#skills" className="text-sm font-medium text-slate-300 hover:text-white hover:underline hover:underline-offset-4 decoration-indigo-500 transition-colors">Skills</a>
            <a href="#projects" className="text-sm font-medium text-slate-300 hover:text-white hover:underline hover:underline-offset-4 decoration-indigo-500 transition-colors">Projects</a>
            <a href="#experience" className="text-sm font-medium text-slate-300 hover:text-white hover:underline hover:underline-offset-4 decoration-indigo-500 transition-colors">Experience</a>
            <a href="#achievements" className="text-sm font-medium text-slate-300 hover:text-white hover:underline hover:underline-offset-4 decoration-indigo-500 transition-colors">Achievements</a>
            <a href="#contact" className="px-5 py-2.5 rounded-full bg-indigo-600/90 text-white text-sm font-semibold hover:bg-indigo-500 border border-indigo-500/20 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-500/20 hover:scale-105 transition-all">Get in Touch</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-[10%] left-[5%] w-[30rem] h-[30rem] bg-indigo-900/20 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[10%] right-[5%] w-[25rem] h-[25rem] bg-cyan-950/20 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
          <div className="lg:col-span-8 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-sm font-semibold w-fit">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for Internships & Projects
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold font-heading text-white tracking-tight leading-none">
              Hi, I'm <span className="text-gradient">Keshav Raj</span>
            </h1>
            
            <div className="h-10 text-2xl md:text-3xl font-semibold text-slate-200">
              <span className="typing-cursor border-r-2 border-indigo-500">{typedText}</span>
            </div>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
              Passionate ECE Student and Full-Stack Developer engineering highly performant, secure, and intuitive web applications. Specializing in React, TypeScript, and Node.js ecosystems.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#projects" 
                className="px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                View My Projects
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 rounded-xl bg-slate-900 text-slate-200 font-semibold border border-slate-800 hover:bg-slate-800 hover:text-white transition-all"
              >
                Let's Talk
              </a>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-6 pt-6 text-slate-400">
              <a href="https://github.com/rajkeshav0012-pixel" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <Github className="w-7 h-7" />
              </a>
              <a href="https://linkedin.com/in/keshav-raj-984722336" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <Linkedin className="w-7 h-7" />
              </a>
              <a href="mailto:rajkeshav0012@gmail.com" className="hover:text-white hover:scale-110 transition-all">
                <Mail className="w-7 h-7" />
              </a>
            </div>
          </div>
          
          {/* Profile Photo Visual Card */}
          <div className="lg:col-span-4 hidden lg:flex items-center justify-center relative">
            <div className="relative w-80 h-80 rounded-3xl bg-gradient-to-tr from-indigo-500 to-cyan-500 p-0.5 animate-glow overflow-hidden group">
              <div className="w-full h-full rounded-[22px] bg-slate-950 overflow-hidden relative flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Keshav Raj" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-200 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-95 flex flex-col justify-end p-6 text-left">
                  <span className="text-xs font-mono text-indigo-400 font-semibold mb-1">BIT Mesra (2024-2028)</span>
                  <h3 className="text-xl font-bold text-white font-heading leading-tight">Keshav Raj</h3>
                  <p className="text-xs text-slate-300">B.Tech Electronics & Communication</p>
                  
                  <div className="w-full border-t border-slate-800/60 pt-3 mt-3 flex justify-between text-[11px] text-slate-400 font-semibold">
                    <div>
                      <span className="block text-slate-500 font-bold uppercase tracking-wider text-[9px]">CGPA</span>
                      <span className="text-slate-200">8.2 / 10.0</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 font-bold uppercase tracking-wider text-[9px]">Codeforces</span>
                      <span className="text-slate-200">Pupil (1088)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 border-t border-slate-900 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">About Me</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">An electronics enthusiast transitioning hardware knowledge into robust software architectures.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Education Profile Card */}
            <div className="lg:col-span-7 space-y-8">
              <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
                <GraduationCap className="text-indigo-400 w-7 h-7" />
                Education
              </h3>
              
              <div className="glow-card p-8 rounded-2xl space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                  <div>
                    <h4 className="text-xl font-bold text-white font-heading">Birla Institute of Technology, Mesra</h4>
                    <p className="text-slate-400">Bachelor of Technology in Electronics and Communication Engineering</p>
                  </div>
                  <div className="text-right flex flex-col items-start md:items-end">
                    <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">2024 – 2028</span>
                    <span className="text-indigo-400 text-sm font-semibold mt-1">Ranchi, India</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 bg-indigo-950/20 border border-indigo-500/10 p-4 rounded-xl">
                  <div className="p-3 bg-indigo-600/15 rounded-lg text-indigo-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Academic Excellence</p>
                    <p className="text-lg font-bold text-white">CGPA: 8.2 / 10.0</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-300 uppercase tracking-wider">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Computer Networks", "Operating Systems"].map((course, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Bio Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
                <User className="text-indigo-400 w-6 h-6" />
                Who I Am
              </h3>
              
              <div className="glow-card p-8 rounded-2xl flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="text-slate-400 leading-relaxed text-base">
                    As an Electronics & Communication Engineering undergraduate, I explore the convergence of physical and logical networks. I built a strong foundation in algorithmic thinking and structural databases.
                  </p>
                  <p className="text-slate-400 leading-relaxed text-base">
                    My projects range from optimizing REST APIs to rendering sleek user interfaces using modern CSS layouts and glassmorphic designs. I enjoy committing to open-source and refining developer tooling.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 mt-6">
                  <div>
                    <span className="block text-xs text-slate-500">Location</span>
                    <span className="font-semibold text-slate-300">Ranchi, India</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Email</span>
                    <span className="font-semibold text-slate-300 text-sm truncate block">rajkeshav0012@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">Technical Skills</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">A comprehensive toolbox built to engineer scalable architectures and stunning user interfaces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Programming Languages */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["C", "C++", "Python", "Java", "JavaScript", "TypeScript"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-indigo-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Radix UI"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-cyan-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-pink-600/10 border border-pink-500/20 text-pink-400 rounded-xl">
                  <Server className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["Node.js", "Express.js", "REST APIs", "JWT Auth"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-pink-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Databases */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Databases</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["MongoDB", "MySQL", "PostgreSQL"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-emerald-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Platforms */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-600/10 border border-amber-500/20 text-amber-400 rounded-xl">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Tools & Platforms</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["Git", "GitHub", "VS Code", "Postman", "Vercel"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-amber-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Concepts */}
            <div className="glow-card p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-600/10 border border-purple-500/20 text-purple-400 rounded-xl">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Core Concepts</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["Data Structures", "Algorithms", "DBMS", "Computer Networks", "Operating Systems"].map((skill, idx) => (
                  <span key={idx} className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm font-semibold hover:border-purple-500/50 hover:bg-slate-900 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 border-t border-slate-900 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">Featured Projects</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">A demonstration of end-to-end full-stack engineering, performance tuning, and responsive UI crafting.</p>
          </div>

          {/* Filtering tabs */}
          <div className="flex justify-center gap-4 mb-12">
            {(['All', 'Full-Stack', 'Frontend'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all border ${
                  activeTab === tab
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/10'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <div key={idx} className="glow-card rounded-2xl overflow-hidden flex flex-col justify-between">
                <div className="p-8 space-y-6">
                  {/* Top line info */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                      {project.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.date}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white font-heading">{project.title}</h3>
                  
                  {/* Tech stacks */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3.5">
                    {project.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-slate-400 text-sm leading-relaxed flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom link line */}
                <div className="px-8 py-5 border-t border-slate-900 bg-slate-950/30 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Self-developed</span>
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 hover:text-white group"
                      >
                        Codebase 
                        <Github className="w-4.5 h-4.5" />
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 group"
                      >
                        Live Demo 
                        <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">Experience</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">Collaboration in campus tech societies and organizing community events.</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Timeline Item */}
            <div className="relative timeline-item pl-12 flex flex-col md:flex-row gap-6">
              
              {/* Point Node */}
              <div className="absolute left-4 top-1.5 w-4.5 h-4.5 bg-indigo-600 rounded-full border-[3px] border-slate-950 ring-4 ring-indigo-950/30 shadow-indigo-600/50 shadow-sm" />
              
              {/* Date Header */}
              <div className="md:w-1/4 pt-1 flex flex-col">
                <span className="px-3.5 py-1.5 rounded-xl bg-indigo-950/30 border border-indigo-500/10 text-indigo-400 text-xs font-semibold w-fit">
                  2025 – Present
                </span>
                <span className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Ranchi, India
                </span>
              </div>
              
              {/* Work Details */}
              <div className="md:w-3/4 glow-card p-8 rounded-2xl space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white font-heading">Technical Team Member</h3>
                  <h4 className="text-indigo-400 font-semibold font-heading text-base">ECE Society (ECESOC), BIT Mesra</h4>
                </div>
                
                <ul className="space-y-3.5">
                  <li className="text-slate-400 text-sm leading-relaxed flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                    <span>Spearheading technical initiatives and departmental events organized by the ECE Society, driving student engagement across the campus.</span>
                  </li>
                  <li className="text-slate-400 text-sm leading-relaxed flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                    <span>Collaborating with cross-functional teams to successfully plan, coordinate, and execute technical workshops and high-level inter-college engineering competitions.</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 border-t border-slate-900 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">Achievements</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">Competitive programming milestones, contest rankings, and open-source contributions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* GSSoC */}
            <div className="glow-card p-8 rounded-2xl flex gap-6 items-start">
              <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-white font-heading">GirlScript Summer of Code 2026</h3>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">GSSoC</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Selected as an open-source contributor; actively committing to C++ and full-stack web development projects to build public-facing interfaces.
                </p>
              </div>
            </div>

            {/* IET Intern Quest */}
            <div className="glow-card p-8 rounded-2xl flex gap-6 items-start">
              <div className="p-4 bg-pink-600/10 border border-pink-500/20 text-pink-400 rounded-xl">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-white font-heading">IET Intern Quest Contest-1</h3>
                  <span className="px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">10th Place</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Secured **10th place** out of a competitive pool of **70+ participants** in high-pressure technical programming rounds.
                </p>
              </div>
            </div>

            {/* IEEE DSA Series */}
            <div className="glow-card p-8 rounded-2xl flex gap-6 items-start">
              <div className="p-4 bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-white font-heading">IEEE DSA Series</h3>
                  <span className="px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">14th Rank</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ranked **14th** out of **70+ engineering participants** in advanced algorithmic problem-solving tasks, focusing on space and time efficiency.
                </p>
              </div>
            </div>

            {/* Codeforces */}
            <div className="glow-card p-8 rounded-2xl flex gap-6 items-start">
              <div className="p-4 bg-purple-600/10 border border-purple-500/20 text-purple-400 rounded-xl">
                <Terminal className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-white font-heading">Codeforces Pupil</h3>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/20 text-purple-400 text-xs font-semibold">Max 1088</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Successfully solved **100+ complex problems** focusing on greedy algorithms, implementation, and mathematical techniques.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute top-[20%] right-[5%] w-80 h-80 bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-heading text-white">Get In Touch</h2>
            <div className="h-1.5 w-16 bg-indigo-500 rounded-full mx-auto" />
            <p className="text-slate-400">Let's discuss technical collaborations, internship opportunities, or development projects.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
            
            {/* Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="glow-card p-8 rounded-2xl space-y-8 flex-1">
                <h3 className="text-2xl font-bold text-white font-heading">Contact Details</h3>
                
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-900 border border-slate-800 text-indigo-400 rounded-xl">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold">Email</span>
                      <a href="mailto:rajkeshav0012@gmail.com" className="font-semibold text-slate-200 hover:text-indigo-400 transition-colors">
                        rajkeshav0012@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-900 border border-slate-800 text-indigo-400 rounded-xl">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold">Phone</span>
                      <a href="tel:+916207991805" className="font-semibold text-slate-200 hover:text-indigo-400 transition-colors">
                        +91-6207991805
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-900 border border-slate-800 text-indigo-400 rounded-xl">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold">Location</span>
                      <span className="font-semibold text-slate-200">
                        Ranchi, Jharkhand, India
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-900/60 pt-6">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Connecting with engineering groups to work on open-source packages and systems integration.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="glow-card p-8 rounded-2xl">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Message</label>
                    <textarea 
                      id="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-600/10 hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="border-2 border-white/30 border-t-white h-5 w-5 rounded-full animate-spin" />
                    ) : formSubmitted ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        Message Sent Successfully!
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Keshav Raj. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="https://github.com/rajkeshav0012-pixel" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/keshav-raj-984722336" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
