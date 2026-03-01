/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Github, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Terminal, 
  Menu, 
  X, 
  ChevronRight,
  Cpu,
  ShieldCheck,
  Zap,
  Layers,
  ArrowUpRight,
  Globe,
  Server,
  Lock,
  Activity,
  Box,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import ThreeScene from './components/ThreeScene';
import Background from './components/Background';

// --- Types ---
interface Project {
  name: string;
  description: string;
  tags: string[];
  github: string;
  demo: string;
}

interface ExpertiseItem {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

// --- Data ---
const expertise: ExpertiseItem[] = [
  {
    title: "Backend Engineering",
    icon: <Database className="w-6 h-6 text-brand-accent" />,
    skills: ["Python", "Django", "Django REST Framework", "REST API Architecture", "Auth & Authz", "Scalable System Design"]
  },
  {
    title: "Frontend Development",
    icon: <Layout className="w-6 h-6 text-brand-secondary" />,
    skills: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Database Systems",
    icon: <Layers className="w-6 h-6 text-brand-accent" />,
    skills: ["PostgreSQL", "MySQL", "MongoDB"]
  },
  {
    title: "DevOps & Tools",
    icon: <Terminal className="w-6 h-6 text-brand-secondary" />,
    skills: ["Docker", "Git", "GitHub", "Linux", "CI/CD"]
  }
];

const projects: Project[] = [
  {
    name: "Scalable E-commerce REST API",
    description: "A high-performance backend for e-commerce platforms featuring complex product filtering, order management, and secure payment integration.",
    tags: ["Django", "DRF", "PostgreSQL", "Redis"],
    github: "#",
    demo: "#"
  },
  {
    name: "Role-Based Authentication System",
    description: "Enterprise-grade authentication service with JWT, multi-factor support, and granular permission management for scalable SaaS applications.",
    tags: ["Python", "FastAPI", "OAuth2", "PostgreSQL"],
    github: "#",
    demo: "#"
  },
  {
    name: "Full Stack SaaS Dashboard",
    description: "A comprehensive analytics dashboard with real-time data visualization, user management, and automated reporting features.",
    tags: ["Next.js", "React", "Tailwind", "Django"],
    github: "#",
    demo: "#"
  }
];

const productionFeatures = [
  { title: "Scalable Architecture", icon: <Cpu className="w-6 h-6" />, desc: "Designing systems that grow seamlessly with user demand." },
  { title: "Secure Authentication", icon: <Lock className="w-6 h-6" />, desc: "Implementing robust JWT and OAuth2 security protocols." },
  { title: "Database Optimization", icon: <Database className="w-6 h-6" />, desc: "Fine-tuning queries and indexing for peak performance." },
  { title: "API Performance", icon: <Activity className="w-6 h-6" />, desc: "Low-latency RESTful services built for speed." },
  { title: "Clean Code Standards", icon: <Code2 className="w-6 h-6" />, desc: "Maintainable, documented, and test-driven development." },
  { title: "Dockerized Deployment", icon: <Box className="w-6 h-6" />, desc: "Containerized workflows for consistent environments." }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'expertise', 'projects', 'casestudy', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#expertise' },
    { name: 'Projects', href: '#projects' },
    { name: 'Case Study', href: '#casestudy' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-bg/70 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#home" 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-extrabold tracking-tighter text-white flex items-center gap-2 group"
        >
          <span className="text-brand-accent group-hover:glow-accent transition-all duration-300">RAIHAN</span>
          <span className="text-white/40">STACK</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a 
              key={link.name} 
              href={link.href} 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`text-[11px] font-mono uppercase tracking-widest transition-all relative group ${activeSection === link.href.slice(1) ? 'text-brand-accent' : 'text-brand-muted hover:text-brand-accent'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-brand-accent transition-all duration-300 ${activeSection === link.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </motion.a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4 border-r border-white/10 pr-6">
            <motion.a 
              href="https://github.com" 
              target="_blank"
              whileHover={{ y: -2, color: '#00FFA3' }}
              className="text-brand-muted transition-colors"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank"
              whileHover={{ y: -2, color: '#00FFA3' }}
              className="text-brand-muted transition-colors"
            >
              <Globe className="w-5 h-5" /> {/* Using Globe as placeholder for LinkedIn if not imported, but I can use Linkedin if available */}
            </motion.a>
          </div>
          <motion.a 
            href="/resume.pdf" 
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white font-mono text-[10px] uppercase tracking-widest hover:bg-brand-accent hover:text-brand-bg hover:border-brand-accent transition-all duration-500 flex items-center gap-2"
          >
            Resume <ArrowUpRight className="w-3 h-3" />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden bg-brand-bg/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-10"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.1, color: '#00FFA3' }}
                  className="text-4xl font-display font-bold text-white transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            
            <div className="flex gap-8 mt-4">
              <a href="#" className="p-4 rounded-full bg-white/5 border border-white/10 text-brand-accent">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 rounded-full bg-white/5 border border-white/10 text-brand-secondary">
                <Globe className="w-6 h-6" />
              </a>
            </div>

            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-white p-2">
              <X className="w-10 h-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen">
      <Background />
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center px-6 pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-accent text-[10px] font-mono uppercase tracking-[0.2em] mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
              Available for new projects
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold mb-8 leading-[0.9] tracking-tighter text-gradient">
              Hi, I'm <br />
              raihanstack
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-white/90 mb-6 font-display">
              Full-Stack Developer | Python, Django, DRF, React, Next.js
            </h2>
            <p className="text-brand-muted text-lg mb-12 max-w-xl leading-relaxed font-sans">
              I specialize in designing robust REST APIs, secure authentication systems, optimized database architectures, and modern full stack applications built for performance and scalability.
            </p>
            <div className="flex flex-wrap gap-6">
              <motion.a 
                href="#projects" 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-4 rounded-full bg-brand-accent text-brand-bg font-bold transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(0,255,163,0.2)]"
              >
                View Projects <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>
              <motion.a 
                href="#contact" 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-4 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
              >
                Contact Me
              </motion.a>
            </div>
          </motion.div>

          <div className="relative h-[500px] hidden lg:block">
            <Suspense fallback={null}>
              <ThreeScene />
            </Suspense>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="enterprise-card p-4 aspect-square relative group overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/developer/800/800" 
                  alt="raihanstack" 
                  className="w-full h-full object-cover rounded-2xl opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent"></div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] mb-4">Identity</p>
              <h2 className="text-4xl md:text-6xl mb-8 font-display">About Me</h2>
              <p className="text-brand-muted text-xl leading-relaxed mb-8 font-sans">
                I am a backend-focused full stack developer with a passion for building <span className="text-white font-semibold">scalable and secure digital infrastructure</span>. With deep expertise in Python and Django, I bridge the gap between complex business logic and high-performance user experiences.
              </p>
              <p className="text-brand-muted text-lg leading-relaxed mb-12 font-sans">
                Based in Bangladesh, I work with global clients to architect systems that are not just functional, but resilient and future-proof.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-brand-accent font-display text-3xl font-bold mb-1">3+</p>
                  <p className="text-brand-muted text-xs uppercase tracking-widest font-mono">Years Exp.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-brand-secondary font-display text-3xl font-bold mb-1">20+</p>
                  <p className="text-brand-muted text-xs uppercase tracking-widest font-mono">Projects</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] mb-4">Capabilities</p>
            <h2 className="text-4xl md:text-6xl font-display">Core Expertise</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="enterprise-card p-10 group relative overflow-hidden"
              >
                <div className="mb-8 p-4 rounded-2xl bg-brand-bg/50 w-fit group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-2xl mb-6 text-white font-display">{item.title}</h3>
                <ul className="space-y-3">
                  {item.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="text-brand-muted flex items-center gap-3 text-sm font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/30 group-hover:bg-brand-accent transition-colors"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto"></div>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] mb-4">Portfolio</p>
            <h2 className="text-4xl md:text-6xl mb-4 font-display">Featured Projects</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="group enterprise-card overflow-hidden flex flex-col"
              >
                <div className="h-64 bg-brand-bg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-brand-secondary/5 opacity-50 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Code2 className="w-16 h-16 text-brand-accent/20 group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
                
                <div className="p-10 flex-1 flex flex-col">
                  <h3 className="text-2xl mb-4 text-white font-display group-hover:text-brand-accent transition-colors">{project.name}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-8 flex-1 font-sans">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-mono text-brand-muted group-hover:text-brand-accent group-hover:border-brand-accent/30 transition-all">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <a href={project.github} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-white hover:bg-white/10 transition-all">
                      <Github className="w-4 h-4" /> Source
                    </a>
                    <a href={project.demo} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-accent text-brand-bg text-xs font-bold hover:shadow-[0_0_20px_rgba(0,255,163,0.3)] transition-all">
                      <ExternalLink className="w-4 h-4" /> Preview
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto"></div>

      {/* Case Study Section */}
      <section id="casestudy" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] mb-4">Deep Dive</p>
            <h2 className="text-4xl md:text-6xl font-display">Case Study: E-commerce Engine</h2>
          </div>

          <div className="enterprise-card p-12 md:p-16 grid lg:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-brand-accent">01.</span> The Problem
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  The client needed a backend system capable of handling 10,000+ concurrent users with sub-100ms response times for complex product queries and real-time inventory updates.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-brand-accent">02.</span> Architecture
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  Implemented a microservices-inspired architecture using Django for the core logic, Redis for caching, and PostgreSQL with optimized indexing for the primary data store.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-brand-accent">03.</span> Security
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  Integrated role-based access control (RBAC), multi-factor authentication, and automated threat detection to ensure user data integrity and platform security.
                </p>
              </div>
            </div>

            <div className="space-y-10">
              <div className="glass-panel p-8 rounded-2xl border-brand-accent/10">
                <h4 className="text-sm font-mono text-brand-accent uppercase tracking-widest mb-6">Technology Stack</h4>
                <div className="flex flex-wrap gap-3">
                  {["Python", "Django", "PostgreSQL", "Redis", "Docker", "AWS"].map(tech => (
                    <span key={tech} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-xs font-mono text-white">{tech}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-brand-accent">04.</span> Outcome
                </h3>
                <ul className="space-y-4">
                  {[
                    "99.9% uptime achieved during peak sales events.",
                    "40% reduction in API latency through Redis caching.",
                    "Scalable infrastructure capable of 2x growth."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-brand-muted">
                      <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Approach Section */}
      <section id="approach" className="py-32 px-6 relative bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] mb-4">Methodology</p>
            <h2 className="text-4xl md:text-6xl mb-4 font-display">Production-Ready Systems</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productionFeatures.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-white/5 hover:border-brand-accent/20 transition-all group"
              >
                <div className="p-4 rounded-2xl bg-brand-accent/5 text-brand-accent w-fit mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-4 text-white font-display">{feature.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="enterprise-card p-16 md:p-24 relative overflow-hidden"
          >
            <p className="text-brand-accent font-mono text-xs uppercase tracking-[0.4em] mb-8">Let's Connect</p>
            <h2 className="text-5xl md:text-7xl mb-8 font-display font-extrabold leading-tight text-gradient">
              Build Something <br /> Powerful
            </h2>
            <p className="text-brand-muted text-xl mb-16 max-w-2xl mx-auto font-sans leading-relaxed">
              Available for backend engineering roles, remote opportunities, and scalable system collaborations.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-8 mb-16">
              <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-white/5 border border-white/5">
                <Mail className="w-5 h-5 text-brand-accent" />
                <span className="text-white font-bold">raihan.invite@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-white/5 border border-white/5">
                <MapPin className="w-5 h-5 text-brand-secondary" />
                <span className="text-white font-bold">Chattogram, Bangladesh</span>
              </div>
            </div>

            <motion.a 
              href="mailto:raihan.invite@gmail.com" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-4 px-12 py-6 rounded-full bg-brand-accent text-brand-bg font-bold text-xl shadow-[0_0_30px_rgba(0,255,163,0.3)] transition-all"
            >
              Initiate Project <ArrowRight className="w-6 h-6" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-brand-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div>
              <a href="#" className="text-3xl font-display font-extrabold tracking-tighter text-white flex items-center gap-2 mb-4">
                <span className="text-brand-accent">RAIHAN</span>
                <span className="text-white/40">STACK</span>
              </a>
              <p className="text-brand-muted text-sm font-mono uppercase tracking-widest">Architecting Backend Excellence</p>
            </div>

            <div className="flex gap-8">
              <motion.a href="#" whileHover={{ y: -5, color: '#00FFA3' }} className="text-brand-muted transition-colors">
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a href="mailto:raihan.invite@gmail.com" whileHover={{ y: -5, color: '#00FFA3' }} className="text-brand-muted transition-colors">
                <Mail className="w-6 h-6" />
              </motion.a>
            </div>

            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-brand-muted hover:text-brand-accent transition-colors"
            >
              Back to Top <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
            <p className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} raihanstack. All systems operational.
            </p>
            <div className="flex gap-8">
              <span className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">Privacy Protocol</span>
              <span className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">Security Manifest</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
