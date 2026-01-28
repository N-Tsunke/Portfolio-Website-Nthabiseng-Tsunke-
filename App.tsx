import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Menu, 
  X, 
  Monitor, 
  Brain, 
  Briefcase, 
  GraduationCap, 
  ArrowRight, 
  Home, 
  User, 
  Layout, 
  MessageSquare, 
  Award, 
  Link2, 
  Bot, 
  Sparkles, 
  Users,
  Shield,
  Lock,
  Cpu,
  FileBadge
} from 'lucide-react';
import { PROJECTS, EDUCATION, WORK_EXPERIENCE, SKILL_CATEGORIES, ABOUT_TEXT, CERTIFICATES } from './constants';

type TabType = 'home' | 'about' | 'skills' | 'projects' | 'career' | 'certificates' | 'contact';

const Navbar = ({ activeTab, onTabChange }: { activeTab: TabType, onTabChange: (tab: TabType) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { name: string; id: TabType; icon: any }[] = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'About', id: 'about', icon: User },
    { name: 'Skills', id: 'skills', icon: Award },
    { name: 'Projects', id: 'projects', icon: Layout },
    { name: 'Career', id: 'career', icon: Briefcase },
    { name: 'Certificates', id: 'certificates', icon: FileBadge },
    { name: 'Contact', id: 'contact', icon: MessageSquare }
  ];

  const handleNavClick = (id: TabType) => {
    onTabChange(id);
    setIsOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || activeTab !== 'home' ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <span className={`text-2xl italic font-normal tracking-tighter text-slate-900 transition-all duration-300`}>
              N.E.Tsunke
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-sm font-medium transition-all rounded-lg flex items-center gap-2 ${
                    activeTab === item.id 
                    ? 'text-red-600 bg-red-100/50' 
                    : 'text-slate-600 hover:text-red-600 hover:bg-red-50/50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-red-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-3 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-3 w-full text-left px-3 py-3 text-base font-medium rounded-xl ${
                  activeTab === item.id ? 'text-red-600 bg-red-50' : 'text-slate-600'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">{title}</h2>
    {subtitle && <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">{subtitle}</p>}
    <div className="h-2 w-24 bg-red-500 rounded-full mt-8 shadow-sm shadow-red-200"></div>
  </div>
);

const AIAssistantIcon = () => (
  <div className="fixed bottom-8 right-8 z-[60] group">
    <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-indigo-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
    <button 
      className="relative flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-red-700 to-indigo-600 text-white rounded-full shadow-2xl transform transition-transform duration-300 group-hover:scale-110 active:scale-95 border-2 border-white/20"
      title="Nthabiseng AI Assistant"
    >
      <Bot className="w-8 h-8" />
      <div className="absolute -top-1 -right-1">
        <Sparkles className="w-5 h-5 text-yellow-300 animate-bounce" />
      </div>
    </button>
    <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
      <div className="bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded-xl whitespace-nowrap shadow-xl">
        Nthabiseng AI Assistant
      </div>
    </div>
  </div>
);

const SkillIcon = ({ icon, className }: { icon: string, className?: string }) => {
  switch (icon) {
    case 'Monitor': return <Monitor className={className} />;
    case 'Brain': return <Brain className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Lock': return <Lock className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Mail': return <Mail className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    default: return <Award className={className} />;
  }
};

const DetailView = ({ type, onBack }: { type: TabType, onBack: () => void }) => {
  const renderContent = () => {
    switch (type) {
      case 'about':
        return (
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="About Nthabiseng" subtitle="IT Support Technician | AI & Cybersecurity in progress" />
            <div className="space-y-10 text-lg text-black leading-relaxed">
              <div className="bg-white p-8 rounded-3xl border border-red-100 shadow-sm">
                <p>{ABOUT_TEXT.summary}</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-red-100 shadow-sm">
                <h3 className="text-2xl font-bold text-black mb-6">IT Background</h3>
                <div className="grid gap-6">
                  {ABOUT_TEXT.background.split('\n\n').map((para, i) => (
                    <p key={i} className="text-black">{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'skills':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Technical & Professional Skills" subtitle="Combining deep technical support expertise with AI/ML proficiency and strong professional core values." />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-red-100 hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
                      <SkillIcon icon={cat.icon} className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight">{cat.title}</h3>
                  </div>
                  <ul className="grid gap-4">
                    {cat.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-3 group">
                        <div className="mt-1.5 w-2 h-2 rounded-full bg-red-400 group-hover:scale-125 transition-transform"></div>
                        <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Selected Projects" subtitle="A showcase of innovation in AI, HR management, and technical support tools." />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
              {PROJECTS.map((project, idx) => (
                <div key={idx} className="group bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm hover:shadow-xl hover:shadow-red-500/10 transition-all duration-500 flex flex-col h-full">
                  <div className="h-40 overflow-hidden relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-1">{project.title}</h3>
                    <p className="text-slate-600 text-sm mb-4 flex-1 leading-relaxed line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((t, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold rounded-md border border-red-200 uppercase tracking-tight">{t}</span>
                      ))}
                    </div>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-900 text-white text-sm rounded-xl font-bold hover:bg-red-600 transition-all group/btn"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'career':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Career & Academic History" subtitle="A journey of continuous learning and professional growth in technology." />
            <div className="grid lg:grid-cols-2 gap-16 mt-12">
              <div>
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-red-100 text-red-600 rounded-2xl">
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Work Experience</h3>
                </div>
                <div className="space-y-10">
                  {WORK_EXPERIENCE.map((exp, idx) => (
                    <div key={idx} className="relative pl-10 border-l-2 border-red-200 group pb-4">
                      <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full border-4 border-white bg-red-600 group-hover:scale-125 transition-transform"></div>
                      <span className="inline-block px-3 py-1 bg-red-50 text-red-600 text-sm font-bold rounded-lg mb-3 tracking-wide">{exp.duration}</span>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{exp.role}</h4>
                      <p className="text-slate-500 text-lg font-medium">{exp.company}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-indigo-100 text-indigo-600 rounded-2xl">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Education & Academic History</h3>
                </div>
                <div className="space-y-10">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="relative pl-10 border-l-2 border-red-200 group pb-8">
                      <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full border-4 border-white bg-indigo-600 group-hover:scale-125 transition-transform"></div>
                      <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-sm font-bold rounded-lg mb-3 tracking-wide">{edu.duration}</span>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{edu.qualification}</h4>
                      <p className="text-slate-500 text-lg font-medium mb-4">{edu.institution}</p>
                      
                      {edu.description && (
                        <p className="text-slate-600 text-sm italic mb-4 leading-relaxed">{edu.description}</p>
                      )}

                      {edu.skills && (
                        <div className="mt-4 bg-white/50 p-4 rounded-2xl border border-indigo-50">
                          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Key Skills & Tools:</p>
                          <ul className="grid grid-cols-1 gap-2">
                            {edu.skills.map((skill, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2 text-slate-600 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-300 shrink-0"></span>
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'certificates':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Professional Certifications" subtitle="Industry-recognized credentials validating technical proficiency." />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
              {CERTIFICATES.map((cert, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-red-100 hover:shadow-md transition-all duration-300 flex flex-col group">
                  <div className="p-3 bg-red-50 text-red-600 rounded-xl w-fit mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <SkillIcon icon={cert.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{cert.title}</h3>
                  <p className="text-red-600 font-bold text-xs mb-3 tracking-wide uppercase">{cert.issuer}</p>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-grow line-clamp-3">{cert.description}</p>
                  <div className="pt-4 border-t border-red-50 flex justify-between items-center mt-auto">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-slate-400">{cert.date}</span>
                      {cert.link && (
                        <a 
                          href={cert.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] font-bold text-red-600 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          Credential <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                    <Shield className="w-4 h-4 text-red-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Get in Touch" />
            <div className="bg-white rounded-[3rem] p-10 md:p-16 border border-red-100 shadow-2xl shadow-red-500/5 mt-12">
              <div className="grid lg:grid-cols-2 gap-20">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Contact Details</h3>
                  
                  <div className="space-y-8">
                    {[
                      { icon: MapPin, label: "Location", value: "Johannesburg, South Africa", href: null },
                      { icon: Phone, label: "Phone", value: "078 833 0667 / 081 006 0198", href: null },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-5 group">
                        <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-red-600 transition-all duration-300">
                          <item.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                          {item.href ? (
                            <a href={item.href} className="text-lg font-bold text-slate-900 hover:text-red-600 transition-colors">
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-lg font-bold text-slate-900">{item.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-red-50/30 p-8 md:p-12 rounded-[2.5rem] border border-red-100">
                  <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                    <Link2 className="w-7 h-7 text-red-600" />
                    Professional Profiles
                  </h4>
                  
                  <div className="flex flex-col gap-6">
                    <a 
                      href="https://www.linkedin.com/in/nthabiseng-tsunke-tech" 
                      target="_blank" 
                      className="flex items-center gap-4 p-6 bg-white border border-red-200 rounded-[1.5rem] hover:border-red-600 group transition-all"
                    >
                      <div className="p-3 bg-red-50 text-red-600 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                        <Linkedin className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-bold text-slate-900">LinkedIn Profile</span>
                      <ExternalLink className="w-4 h-4 ml-auto text-slate-400" />
                    </a>

                    <a 
                      href="https://github.com/N-Tsunke" 
                      target="_blank" 
                      className="flex items-center gap-4 p-6 bg-white border border-slate-200 rounded-[1.5rem] hover:border-red-600 group transition-all"
                    >
                      <div className="p-3 bg-slate-900 text-white rounded-xl group-hover:bg-red-600 transition-colors">
                        <Github className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-bold text-slate-900">GitHub Portfolio</span>
                      <ExternalLink className="w-4 h-4 ml-auto text-slate-400" />
                    </a>

                    <a 
                      href="mailto:Evelynjessy123@gmail.com" 
                      className="flex items-center gap-4 p-6 bg-white border border-red-200 rounded-[1.5rem] hover:border-red-600 group transition-all"
                    >
                      <div className="p-3 bg-red-50 text-red-600 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                        <Mail className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-bold text-slate-900">Send an Email</span>
                      <ChevronRight className="w-5 h-5 ml-auto text-slate-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[80vh] pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button 
        onClick={onBack}
        className="mb-12 flex items-center gap-2 text-slate-500 font-semibold hover:text-red-600 transition-colors group"
      >
        <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </button>
      {renderContent()}
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: tab === 'home' ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen bg-red-50 selection:bg-red-100 selection:text-red-900">
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      {activeTab === 'home' ? (
        <main className="animate-in fade-in duration-700">
          <AIAssistantIcon />
          
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="absolute top-0 right-0 -z-10 w-full h-full bg-gradient-to-b from-red-100/30 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-full text-xs font-bold mb-10 tracking-widest uppercase animate-in slide-in-from-top duration-700">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  Technical Portfolio
                </div>
                
                <h1 className="font-display text-slate-900 leading-[1.1] mb-8 font-bold animate-in slide-in-from-bottom duration-1000 tracking-tight"
                  style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
                  Nthabiseng Evelyn <br />
                  Tsunke
                </h1>
                
                <div className="space-y-6 mb-12 max-w-3xl animate-in fade-in duration-1000 delay-300">
                  <p className="text-xl md:text-2xl text-slate-800 font-bold leading-tight">
                    IT Support Technician | AI & Cybersecurity in progress
                  </p>
                  <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                    Learning towards IT Support with growing skills in AI/ML and Cybersecurity. 
                    Passionate about problem-solving, continuous learning, and technology support.
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-5 animate-in fade-in duration-1000 delay-500">
                  <button onClick={() => setActiveTab('projects')} className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-3 shadow-xl">
                    View Portfolio <ArrowRight className="w-5 h-5" />
                  </button>
                  <button onClick={() => setActiveTab('contact')} className="bg-white border-2 border-slate-200 text-slate-900 px-12 py-5 rounded-2xl font-bold hover:border-red-600 hover:text-red-600 transition-all">
                    Contact Me
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Skills Summary */}
          <section className="py-24 bg-red-50/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Technical & Professional Mastery</h2>
                <div className="h-1.5 w-20 bg-red-600 rounded-full mx-auto"></div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-sm border border-red-100 group hover:border-red-200 transition-all duration-300 flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-4">
                       <SkillIcon icon={cat.icon} className="w-8 h-8 text-red-600" />
                       {cat.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 mb-6">
                      {cat.skills.slice(0, 4).map((skill, sidx) => (
                        <span key={sidx} className="px-5 py-2.5 bg-red-50/50 text-slate-600 font-bold rounded-2xl border border-red-100 text-sm">{skill}</span>
                      ))}
                    </div>
                    <button onClick={() => setActiveTab('skills')} className="mt-auto px-5 py-2.5 bg-red-600 text-white font-bold rounded-2xl self-start">
                      View all {cat.skills.length} skills
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Projects Preview */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-16">
                <SectionHeading title="Recent Projects" />
                <button onClick={() => setActiveTab('projects')} className="mb-12 text-red-600 font-bold hover:underline flex items-center gap-2">
                  View Portfolio <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-10">
                {PROJECTS.slice(0, 2).map((project, idx) => (
                  <div key={idx} className="group cursor-pointer relative rounded-[3rem] overflow-hidden aspect-[16/10] bg-red-50/30" onClick={() => setActiveTab('projects')}>
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent p-12 flex flex-col justify-end">
                      <h4 className="text-3xl font-black text-white mb-2">{project.title}</h4>
                      <p className="text-red-100 text-lg line-clamp-2 max-w-lg mb-6">{project.description}</p>
                      <span className="flex items-center gap-2 text-red-400 font-bold group-hover:translate-x-2 transition-transform">
                        Live Demo <ArrowRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      ) : (
        <DetailView type={activeTab} onBack={() => setActiveTab('home')} />
      )}

      {/* Simplified Footer */}
      <footer className="bg-white py-16 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-left">
              <p className="text-slate-400 mt-4 font-medium">Building bridges between IT & AI.</p>
            </div>
          </div>
          <div className="mt-16 pt-10 border-t border-red-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 font-medium">© {new Date().getFullYear()} Nthabiseng Tsunke. All rights reserved.</p>
            <div className="flex items-center gap-8">
              <a href="https://github.com/N-Tsunke" target="_blank" className="text-slate-300 hover:text-slate-900 transition-all">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/nthabiseng-tsunke-tech" target="_blank" className="text-slate-300 hover:text-red-600 transition-all">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;