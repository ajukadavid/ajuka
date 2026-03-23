import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Terminal, 
  Menu, 
  X, 
  ChevronRight, 
  Code, 
  Layers, 
  Download, 
  Github, 
  Linkedin, 
  Mail,
  Cpu,
  Zap,
  TerminalSquare,
  Landmark,
  Music2,
  Shirt,
  ScrollText,
  Brain,
  Globe
} from 'lucide-react';

type Page = 'home' | 'archive' | 'manifesto' | 'perspective' | 'notes' | 'connect';

gsap.registerPlugin(ScrollTrigger);

const PROFILE = {
  name: 'Ajuka David',
  headline: 'Software Engineer & Problem Solver',
  shortBio:
    'Multifaceted engineer building polished frontend experiences, thoughtful design systems, and reliable backend architecture.',
  email: 'ajukadavid883@gmail.com',
  github: 'https://github.com/ajukadavid',
  linkedin: 'https://www.linkedin.com/in/david-ajuka-630660144/',
  location: 'NIGERIA',
};

const NAV_ITEMS: Page[] = ['home', 'archive', 'manifesto', 'perspective', 'notes', 'connect'];

const NAV_LABELS: Record<Page, string> = {
  home: 'HOME',
  archive: 'PROJECTS',
  manifesto: 'ABOUT',
  perspective: 'PERSPECTIVE',
  notes: 'NOTES',
  connect: 'CONNECT',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation handler
  const navigate = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="scanline pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-toxic/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigate('home')}
          >
            <Terminal className="text-toxic w-6 h-6" />
            <span className="text-xl font-black text-toxic tracking-widest font-headline uppercase group-hover:glitch-text transition-all">
              AJUKA
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center font-headline font-bold uppercase text-[11px] tracking-[0.16em]">
            {(NAV_ITEMS).map((page, idx) => (
              <React.Fragment key={page}>
                <button
                  onClick={() => navigate(page)}
                  className={`group relative px-3 py-1.5 border transition-all ${
                    currentPage === page
                      ? 'text-toxic border-toxic/40 bg-toxic/10'
                      : 'text-zinc-400 border-transparent hover:text-toxic hover:border-toxic/20'
                  }`}
                >
                  <span>{NAV_LABELS[page]}</span>
                  <span
                    className={`absolute left-2 right-2 bottom-0.5 h-px bg-toxic transition-transform origin-left ${
                      currentPage === page ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
                {idx < NAV_ITEMS.length - 1 && <span className="mx-2 h-3 w-px bg-toxic/25" />}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('connect')}
              className="hidden md:inline-flex border border-toxic/40 text-toxic px-4 py-1.5 font-headline font-bold text-[11px] tracking-[0.16em] uppercase hover:bg-toxic hover:text-black transition-all"
            >
              Get in Touch
            </button>
            <button 
              className="md:hidden text-toxic"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-3 font-headline font-bold text-2xl uppercase tracking-[0.16em]">
              {(NAV_ITEMS).map((page) => (
                <button
                  key={page}
                  onClick={() => navigate(page)}
                  className={`text-left px-4 py-3 border transition-all ${
                    currentPage === page
                      ? 'text-toxic border-toxic/40 bg-toxic/10'
                      : 'text-zinc-500 border-toxic/10 hover:text-zinc-300 hover:border-toxic/30'
                  }`}
                >
                  {NAV_LABELS[page]}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentPage === 'home' && <HomePage onNavigate={navigate} />}
            {currentPage === 'archive' && <ArchivePage />}
            {currentPage === 'manifesto' && <ManifestoPage />}
            {currentPage === 'perspective' && <PerspectivePage />}
            {currentPage === 'notes' && <NotesPage />}
            {currentPage === 'connect' && <ConnectPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-800 bg-surface-lowest mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-10 py-12 gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
              ©{new Date().getFullYear()}
            </p>
          </div>
          <div className="flex gap-8">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <Github className="text-zinc-600 hover:text-white cursor-pointer transition-all" size={20} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="text-zinc-600 hover:text-white cursor-pointer transition-all" size={20} />
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              <Mail className="text-zinc-600 hover:text-white cursor-pointer transition-all" size={20} />
            </a>
          </div>
          <div className="text-right hidden md:block">
            <p className="font-mono text-[10px] text-zinc-500 uppercase">Location: {PROFILE.location}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const homeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!homeRef.current) return;
    const cleanupHandlers: Array<() => void> = [];

    const ctx = gsap.context(() => {
      gsap.set('.home-portrait-wrap,.home-title,.home-headline,.home-bio,.home-cta,.home-feature-card', {
        clearProps: 'opacity,visibility,transform',
      });

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.home-portrait-wrap', { y: 28, duration: 0.7 })
        .from('.home-title', { y: 22, duration: 0.55 }, '-=0.3')
        .from('.home-headline', { y: 16, duration: 0.45 }, '-=0.25')
        .from('.home-bio', { y: 16, duration: 0.45 }, '-=0.3')
        .from('.home-cta', { y: 16, duration: 0.45 }, '-=0.25');

      gsap.from('.home-feature-card', {
        y: 40,
        duration: 0.75,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.home-features',
          start: 'top 82%',
          once: true,
        },
      });

      const portraitWrap = homeRef.current?.querySelector<HTMLElement>('.home-portrait-wrap');
      const shimmer = homeRef.current?.querySelector<HTMLElement>('.home-portrait-shimmer');
      if (portraitWrap && shimmer) {
        gsap.set(shimmer, { xPercent: -150, autoAlpha: 0 });

        const handleEnter = () => {
          gsap.killTweensOf(shimmer);
          gsap.set(shimmer, { xPercent: -140, autoAlpha: 0.55 });
          gsap.to(shimmer, {
            xPercent: 140,
            duration: 0.9,
            ease: 'power2.out',
            onComplete: () => gsap.set(shimmer, { autoAlpha: 0 }),
          });
        };

        portraitWrap.addEventListener('mouseenter', handleEnter);
        cleanupHandlers.push(() => {
          portraitWrap.removeEventListener('mouseenter', handleEnter);
        });
      }

      const magneticButtons = gsap.utils.toArray<HTMLElement>('.home-magnetic-btn');
      magneticButtons.forEach((btn) => {
        const handleMove = (event: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const relX = event.clientX - rect.left - rect.width / 2;
          const relY = event.clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: relX * 0.18,
            y: relY * 0.22,
            duration: 0.2,
            ease: 'power2.out',
          });
        };

        const handleLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.28, ease: 'elastic.out(1,0.55)' });
        };

        btn.addEventListener('mousemove', handleMove);
        btn.addEventListener('mouseleave', handleLeave);
        cleanupHandlers.push(() => {
          btn.removeEventListener('mousemove', handleMove);
          btn.removeEventListener('mouseleave', handleLeave);
        });
      });
    }, homeRef);

    return () => {
      cleanupHandlers.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={homeRef} className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-10 w-[1px] h-64 bg-toxic"></div>
        <div className="absolute bottom-1/4 right-10 w-[1px] h-64 bg-toxic"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-toxic/30 to-transparent"></div>
      </div>

      {/* Main Visual Content */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        <div className="home-portrait-wrap relative mb-12 group isolate">
          <div className="absolute -inset-4 border border-toxic/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-toxic"></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-toxic"></div>
          <div className="relative z-10 w-64 h-80 md:w-80 md:h-[450px] bg-surface-highest overflow-hidden">
            <img 
              alt="Portrait" 
              className="w-full h-full object-cover grayscale brightness-75 contrast-125 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
              src="/ajuka-david-photo.png"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none"></div>
            <div className="home-portrait-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-toxic/30 to-transparent skew-x-[-20deg]"></div>
          </div>
          <div className="absolute -right-16 top-1/4 hidden md:block border-l border-toxic pl-4">
            <p className="font-mono text-[10px] text-toxic">LATENCY: 14ms</p>
            <p className="font-mono text-[10px] text-zinc-500 uppercase">Status: Operational</p>
          </div>
        </div>

        <div className="text-center relative">
          <h1 className="home-title font-headline font-black text-6xl md:text-9xl tracking-tighter uppercase leading-[0.8] mb-6 glitch-text">
            AJUKA<span className="text-toxic block md:inline md:ml-4">DAVID</span>
          </h1>
          <div className="home-headline flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <span className="font-mono text-sm md:text-lg tracking-widest text-bone uppercase">
              {PROFILE.headline}
            </span>
            <div className="h-[1px] w-12 bg-toxic/40 hidden md:block"></div>
            <span className="font-mono text-[10px] px-3 py-1 bg-surface-container-high border border-toxic/15 text-zinc-400">
              DESIGN + ENGINEERING
            </span>
          </div>
          <p className="home-bio font-mono text-xs text-zinc-400 mt-6 uppercase tracking-wide max-w-2xl mx-auto">
            {PROFILE.shortBio}
          </p>
        </div>

        <div className="home-cta mt-16 flex flex-wrap justify-center gap-6">
          <button 
            onClick={() => onNavigate('manifesto')}
            className="home-magnetic-btn bg-toxic text-black px-10 py-4 font-headline font-black uppercase tracking-widest text-lg glitch-hover transition-all active:scale-95"
          >
            ABOUT
          </button>
          <button 
            onClick={() => onNavigate('archive')}
            className="home-magnetic-btn border border-toxic/30 text-toxic px-10 py-4 font-headline font-black uppercase tracking-widest text-lg hover:bg-toxic/5 transition-all"
          >
            VIEW PROJECTS
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-24 flex flex-col items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 group-hover:text-toxic transition-colors">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-toxic to-transparent"></div>
      </div>

      {/* Features Grid */}
      <section className="home-features w-full max-w-7xl mt-32 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-toxic/10">
        {[
          { id: '001', title: 'Frontend Craft', desc: 'Building responsive, high-performance interfaces that feel clear, modern, and intuitive across devices.', label: 'UI' },
          { id: '002', title: 'Product Design Thinking', desc: 'Combining design clarity with engineering execution so every feature is useful, usable, and visually strong.', label: 'DESIGN' },
          { id: '003', title: 'Full-Stack Execution', desc: 'Delivering complete products from polished UI to dependable backend systems with maintainable architecture.', label: 'BUILD' }
        ].map((item) => (
          <div key={item.id} className="home-feature-card p-10 border-r border-b border-toxic/10 hover:bg-surface-low transition-colors group">
            <span className="font-mono text-toxic text-xs mb-4 block">{item.id}_{item.label}</span>
            <h3 className="font-headline font-bold text-3xl uppercase tracking-tighter mb-4 group-hover:text-toxic transition-colors">{item.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

function ArchivePage() {
  const archiveRef = useRef<HTMLDivElement | null>(null);

  const projects = [
    {
      id: '004',
      title: 'PEBEC Website',
      desc: 'Official public-facing platform for the Presidential Enabling Business Environment Council, integrating service workflows and content operations.',
      status: 'LIVE',
      date: '2026.03.21',
      img: '/project-pebec.png',
      link: 'https://www.pebec.gov.ng',
    },
    {
      id: '003',
      title: 'VLT26 Website',
      desc: 'Modern brand platform for VLT26, supporting product storytelling, commerce flow, and operational publishing.',
      status: 'LIVE',
      date: '2026.03.21',
      img: '/project-vlt26.png',
      link: 'https://www.vlt26.com/',
    },
    {
      id: '002',
      title: 'Ceeone Wheels',
      desc: 'Business platform for Ceeone Wheels, combining product presentation, service workflows, and lead capture.',
      status: 'LIVE',
      date: '2026.03.21',
      img: '/project-ceeone-wheels.png',
      link: 'https://www.ceeoneintegratedservices.com/',
    },
    {
      id: '001',
      title: 'TurnDaSix',
      desc: 'Interactive digital product experience for TurnDaSix with strong visual identity, commerce pathways, and platform logic.',
      status: 'LIVE',
      date: '2026.03.21',
      img: '/project-turndasix.png',
      link: 'https://www.turndasix.com/',
    },
  ];

  useEffect(() => {
    if (!archiveRef.current) return;
    const cleanupHandlers: Array<() => void> = [];

    const ctx = gsap.context(() => {
      gsap.set('.archive-header-item,.project-card,.project-image,.project-cta', {
        clearProps: 'opacity,visibility,transform',
      });

      gsap.from('.archive-header-item', {
        y: 22,
        duration: 0.55,
        stagger: 0.14,
        ease: 'power2.out',
      });

      gsap.from('.project-card', {
        y: 46,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.archive-project-list',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.project-image', {
        scale: 1.08,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.archive-project-list',
          start: 'top 82%',
          once: true,
        },
      });

      const ctas = gsap.utils.toArray<HTMLElement>('.project-cta');
      ctas.forEach((cta) => {
        const onEnter = () => gsap.to(cta, { y: -3, duration: 0.2, ease: 'power2.out' });
        const onLeave = () => gsap.to(cta, { y: 0, duration: 0.2, ease: 'power2.out' });
        cta.addEventListener('mouseenter', onEnter);
        cta.addEventListener('mouseleave', onLeave);
        cleanupHandlers.push(() => {
          cta.removeEventListener('mouseenter', onEnter);
          cta.removeEventListener('mouseleave', onLeave);
        });

        ScrollTrigger.create({
          trigger: cta,
          start: 'top 90%',
          once: true,
          onEnter: () => gsap.fromTo(cta, { y: 12 }, { y: 0, duration: 0.35 }),
        });
      });
    }, archiveRef);

    return () => {
      cleanupHandlers.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={archiveRef} className="max-w-7xl mx-auto px-6 py-12">
      <section className="mb-20">
        <div className="archive-header-item inline-block bg-toxic text-black px-3 py-1 font-mono text-xs mb-4 uppercase tracking-[0.3em]">
          Selected Projects
        </div>
        <h1 className="archive-header-item text-6xl md:text-9xl font-headline font-black uppercase tracking-tighter leading-none glitch-text mb-8">
          SELECTED<br />WORK
        </h1>
        <div className="archive-header-item grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-toxic/20 pt-8">
          <p className="text-bone max-w-md text-sm leading-relaxed tracking-wide">
            Selected full-stack projects by Ajuka David, combining frontend quality, backend reliability, and product-focused execution.
          </p>
          <div className="flex flex-col justify-end items-end font-mono text-[10px] text-zinc-500">
            <p>4 Projects</p>
            <p>Updated 2026</p>
          </div>
        </div>
      </section>

      <div className="archive-project-list flex flex-col gap-6">
        {projects.map((project) => (
          <div key={project.id} className="project-card group relative bg-surface-low border-2 border-toxic/30 hover:border-toxic transition-colors duration-100 p-8 flex flex-col md:flex-row gap-8 items-start md:items-center overflow-hidden">
          
            <div className="project-image flex-shrink-0 w-full md:w-64 h-48 bg-surface-highest border border-toxic/30 grayscale hover:grayscale-0 transition-all duration-300">
              <img src={project.img} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-grow space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-toxic text-xs tracking-tighter">[PROJECT_ID: {project.id}]</span>
                <span className={`px-2 py-0.5 font-mono text-[10px] border ${project.status === 'OPERATIONAL' || project.status === 'ACTIVE' || project.status === 'LIVE' ? 'bg-toxic/10 text-toxic border-toxic/20' : 'bg-zinc-800 text-zinc-500 border-zinc-700'}`}>
                  {project.status}
                </span>
              </div>
              <h3 className="text-4xl font-headline font-bold tracking-tighter group-hover:translate-x-2 transition-transform">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xl">{project.desc}</p>
         
            </div>
            <div className="md:text-right flex md:flex-col justify-between items-end gap-4 w-full md:w-auto">
              {project.status === 'CURATING' ? (
                <button className="project-cta bg-toxic text-black px-6 py-2 font-headline font-black uppercase text-xs tracking-widest hover:translate-y-[-2px] active:scale-95 transition-all">
                  Coming Soon
                </button>
              ) : (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-cta inline-block bg-toxic text-black px-6 py-2 font-headline font-black uppercase text-xs tracking-widest hover:translate-y-[-2px] active:scale-95 transition-all"
                >
                  View Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

function ManifestoPage() {
  const manifestoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!manifestoRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set('.manifesto-hero-status,.manifesto-hero-title,.manifesto-hero-copy,.manifesto-hero-metric,.manifesto-hero-image,.manifesto-quote,.manifesto-capability', {
        clearProps: 'opacity,visibility,transform',
      });

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.manifesto-hero-status', { y: 14, duration: 0.45 })
        .from('.manifesto-hero-title', { y: 24, duration: 0.6 }, '-=0.2')
        .from('.manifesto-hero-copy', { y: 18, duration: 0.5 }, '-=0.3')
        .from('.manifesto-hero-metric', { y: 14, duration: 0.4, stagger: 0.08 }, '-=0.2')
        .from('.manifesto-hero-image', { x: 28, duration: 0.6 }, '-=0.35');

      gsap.from('.manifesto-quote', {
        y: 30,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.manifesto-quote-wrap',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.manifesto-capability', {
        y: 28,
        duration: 0.65,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.manifesto-capabilities',
          start: 'top 85%',
          once: true,
        },
      });
    }, manifestoRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={manifestoRef} className="max-w-7xl mx-auto px-6 py-12">
      <section className="mb-24 md:grid md:grid-cols-12 gap-10 items-center min-h-[70vh]">
        <div className="md:col-span-7">
          <span className="manifesto-hero-status text-toxic font-mono text-sm tracking-[0.3em] block mb-4">Professional Profile</span>
          <h1 className="manifesto-hero-title max-w-[13ch] text-5xl md:text-7xl font-headline font-bold text-white tracking-tighter leading-[0.9] uppercase mb-8 glitch-text">
            ABOUT AJUKA<br />DESIGN + ENGINEERING
          </h1>
          <p className="manifesto-hero-copy text-bone text-xl md:text-2xl max-w-2xl font-mono leading-relaxed">
            Software Engineer blending frontend craft, product design thinking, and strong backend execution.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
            <div className="manifesto-hero-metric bg-surface-low px-4 py-3 border border-toxic/20">
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Core</p>
              <p className="font-headline text-toxic font-bold text-lg">Frontend</p>
            </div>
            <div className="manifesto-hero-metric bg-surface-low px-4 py-3 border border-toxic/20">
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Core</p>
              <p className="font-headline text-toxic font-bold text-lg">Design</p>
            </div>
            <div className="manifesto-hero-metric bg-surface-low px-4 py-3 border border-toxic/20">
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Core</p>
              <p className="font-headline text-toxic font-bold text-lg">Backend</p>
            </div>
          </div>
        </div>
        <div className="manifesto-hero-image md:col-span-5 mt-12 md:mt-0 relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-toxic"></div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-toxic"></div>
          <div className="h-[440px] md:h-[560px] w-full overflow-hidden bg-surface-highest">
            <img 
              alt="Portrait" 
              className="w-full h-full object-cover object-top grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-300" 
              src="/about-ajuka-photo.png"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <section className="mb-32 max-w-5xl mx-auto">
        <div className="bg-surface-lowest p-10 md:p-12 border-l-4 border-toxic">
          <h2 className="text-3xl font-headline font-bold text-toxic mb-6 uppercase tracking-tight">
            PRACTICAL PRODUCT ENGINEERING
          </h2>
          <div className="space-y-6 text-bone font-mono leading-loose">
            <p>
              I enjoy turning ideas into useful products that people can depend on. My process starts with clarity around the problem, then moves quickly into reliable implementation.
            </p>
            <p className="text-white border-l-2 border-toxic/30 pl-4 italic">
              Strong software is not just code that works today; it is code teams can maintain and trust tomorrow.
            </p>
            <p>
              I bring frontend, design, and backend experience to every build, with emphasis on usability, scalability, and measurable product impact.
            </p>
          </div>
        </div>
      </section>

      <section className="manifesto-quote-wrap mb-32 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-toxic/5 -skew-y-2"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-12 bg-toxic/60"></span>
            <TerminalSquare className="text-toxic w-5 h-5" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-toxic uppercase">Principle</span>
            <span className="h-px w-12 bg-toxic/60"></span>
          </div>
          <blockquote className="manifesto-quote text-3xl md:text-5xl font-headline font-bold text-white leading-tight tracking-tighter uppercase italic">
            "I build complete digital products where <span className="text-toxic">design quality and technical quality</span> move together."
          </blockquote>
        </div>
      </section>

      <section className="manifesto-capabilities grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="manifesto-capability md:col-span-2 bg-surface-low p-8 flex flex-col justify-between min-h-[300px] border-t border-toxic/20">
          <Cpu className="text-toxic w-12 h-12" />
          <div>
            <h4 className="text-2xl font-headline font-bold text-white mb-2 uppercase">FULL-STACK DEPTH</h4>
            <p className="font-mono text-sm text-bone">Building dependable systems end-to-end: accessible frontend, structured APIs, and scalable infrastructure.</p>
          </div>
        </div>
        <div className="manifesto-capability bg-toxic p-8 flex flex-col justify-between min-h-[300px]">
          <Zap className="text-black w-12 h-12" />
          <div>
            <h4 className="text-2xl font-headline font-bold text-black mb-2 uppercase">DESIGN EXCELLENCE</h4>
            <p className="font-mono text-sm text-black">Designing interfaces with strong visual direction and clean UX, then implementing them with precision.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function PerspectivePage() {
  const perspectiveRef = useRef<HTMLDivElement | null>(null);

  const pillars = [
    {
      title: 'Politics & Scale',
      icon: Landmark,
      belief:
        'I believe Africa can become a world power if more people and institutions embrace AI with practical literacy.',
      influence:
        'It pushes me to build products that are accessible, useful, and designed for measurable long-term impact.',
    },
    {
      title: 'Music & Rhythm',
      icon: Music2,
      belief:
        'My listening range includes Death Grips, Fela Kuti, Burna Boy, Playboi Carti, Seyi Vibez, Sufjan Stevens, Future, and Car Seat Headrest.',
      influence:
        'Music sharpens my sense of rhythm and contrast, which shapes pacing, hierarchy, and interaction flow in UI.',
    },
    {
      title: 'Fashion & Form',
      icon: Shirt,
      belief:
        'I study fashion language through Samuel Ross, Yohji Yamamoto, Pierre Cardin, and Issey Miyake.',
      influence:
        'It sharpens how I think about silhouette, restraint, and identity in product interfaces.',
    },
    {
      title: 'History & Human Behavior',
      icon: ScrollText,
      belief:
        'I am deeply interested in African history, especially pre-colonial African history, alongside Roman history.',
      influence:
        'History, behavior, and institutional patterns help me design systems that are human and resilient at scale.',
    },
  ];

  useEffect(() => {
    if (!perspectiveRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set('.perspective-head,.perspective-card', {
        clearProps: 'opacity,visibility,transform',
      });

      gsap.from('.perspective-head', {
        y: 20,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
      });

      gsap.from('.perspective-card', {
        y: 28,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.perspective-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, perspectiveRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={perspectiveRef} className="max-w-7xl mx-auto px-6 py-12">
      <section className="mb-16">
        <span className="perspective-head text-toxic font-mono text-xs tracking-[0.3em] uppercase block mb-4">
          Perspective
        </span>
        <h1 className="perspective-head text-5xl md:text-8xl font-headline font-black uppercase tracking-tighter leading-[0.9] mb-6 glitch-text">
          BEYOND<br />THE CODE
        </h1>
        <p className="perspective-head max-w-3xl text-zinc-300 text-lg leading-relaxed">
          I build software professionally, but my thinking is shaped by culture, systems, and history. I am especially
          interested in how ideas scale through people, institutions, and time.
        </p>
      </section>

      <section className="perspective-grid grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="perspective-card bg-surface-low border border-toxic/20 p-8 hover:border-toxic/40 transition-colors"
          >
            <div className="flex items-center gap-3 mb-5">
              <pillar.icon className="text-toxic w-5 h-5" />
              <h3 className="font-headline text-2xl font-bold text-white tracking-tight">{pillar.title}</h3>
            </div>
            <p className="text-bone text-sm leading-relaxed mb-4">{pillar.belief}</p>
            <div className="border-l-2 border-toxic/30 pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-toxic mb-2">How it influences my work</p>
              <p className="text-zinc-300 text-sm leading-relaxed">{pillar.influence}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function NotesPage() {
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const excerptRefs = useRef<Array<HTMLDivElement | null>>([]);

  const notes = [
    {
      title: 'Ajuka and Africa',
      category: 'Identity + Systems',
      summary:
        'A perspective on why practical AI literacy can help African institutions and young builders compete globally.',
      excerpt:
        'My core belief is simple: when AI literacy becomes practical and widespread, African institutions and builders can compete at a much higher global level. The opportunity is not theoretical; it is operational.',
    },
    {
      title: 'From Library Shelves to Code',
      category: 'Learning + Mentorship',
      summary:
        'How reading culture, philosophy, and mentorship shaped my view of knowledge as a ripple effect.',
      excerpt:
        'Reading built curiosity as a daily habit. Mentoring beginner developers later reinforced a principle I still work by: knowledge scales best when you share it.',
    },
    {
      title: 'Meaning, Behavior, and Product Decisions',
      category: 'Psychology + Product',
      summary:
        'Why curiosity about human behavior influences how I design products that people can trust.',
      excerpt:
        'People do not use systems as designed on paper; they use them through emotion, context, and behavior. That is why clarity, trust, and feedback loops must be designed deliberately.',
    },
    {
      title: 'Becoming While Building',
      category: 'Growth + Execution',
      summary:
        'A reflection on ambition, discipline, and the ongoing process of building a career with consistency.',
      excerpt:
        'Professional growth is rarely linear. I focus on consistent execution, strong standards, and repeated action over mood or momentum.',
    },
  ];

  useEffect(() => {
    excerptRefs.current.forEach((el, idx) => {
      if (!el) return;

      gsap.killTweensOf(el);

      if (activeNote === idx) {
        gsap.set(el, { display: 'block' });
        const targetHeight = el.scrollHeight;
        gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          {
            height: targetHeight,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => gsap.set(el, { height: 'auto' }),
          }
        );
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.25,
          ease: 'power2.inOut',
          onComplete: () => gsap.set(el, { display: 'none' }),
        });
      }
    });
  }, [activeNote]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <section className="mb-16">
        <span className="text-toxic font-mono text-xs tracking-[0.3em] uppercase block mb-4">Notes</span>
        <h1 className="text-5xl md:text-8xl font-headline font-black uppercase tracking-tighter leading-[0.9] mb-6 glitch-text">
          THINKING<br />IN PUBLIC
        </h1>
        <p className="max-w-3xl text-zinc-300 text-lg leading-relaxed">
          These are curated public essays, not private journals. They translate lived experience into practical
          thinking about technology, culture, systems, and leadership.
        </p>
      </section>

      <section className="mb-12 bg-surface-lowest border-l-4 border-toxic p-8">
        <div className="flex items-center gap-3 mb-3">
          <Brain className="text-toxic w-5 h-5" />
          <h4 className="font-headline text-xl text-white font-bold">Current Curiosity</h4>
        </div>
        <p className="text-zinc-300 leading-relaxed">
          Human behavior and universal systems fascinate me. I am especially interested in what makes ideas, teams,
          and infrastructures scale sustainably across people, markets, and time.
        </p>
        <div className="mt-4 flex items-center gap-2 text-toxic/80 font-mono text-xs uppercase tracking-wider">
          <Globe size={14} />
          Systems that work at scale
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {notes.map((note, idx) => (
          <article
            key={note.title}
            className={`self-start bg-surface-low border p-8 transition-colors ${
              idx === activeNote ? 'border-toxic/50' : 'border-toxic/20 hover:border-toxic/40'
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-toxic mb-3">{note.category}</p>
            <h3 className="font-headline text-2xl font-bold text-white tracking-tight mb-3">{note.title}</h3>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6">{note.summary}</p>
            <button
              onClick={() => setActiveNote(activeNote === idx ? null : idx)}
              className="inline-flex items-center gap-2 text-toxic font-mono text-xs uppercase tracking-wider"
            >
              {idx === activeNote ? 'Hide Excerpt' : 'View Excerpt'} <ChevronRight size={14} />
            </button>

            <div
              ref={(el) => {
                excerptRefs.current[idx] = el;
              }}
              className="overflow-hidden"
              style={{ display: 'none', height: 0, opacity: 0 }}
            >
              <div className="mt-6 pt-5 border-t border-toxic/20">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-toxic mb-2">Excerpt</p>
                <p className="text-zinc-200 text-sm leading-relaxed">{note.excerpt}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

    </div>
  );
}

function ConnectPage() {
  const connectRef = useRef<HTMLDivElement | null>(null);

  const links = [
    { label: 'LinkedIn Profile', title: 'LinkedIn', icon: Linkedin, url: PROFILE.linkedin },
    { label: 'GitHub Portfolio', title: 'GitHub', icon: Github, url: PROFILE.github },
    { label: 'Direct Email', title: 'Email', icon: Mail, url: `mailto:${PROFILE.email}` }
  ];

  useEffect(() => {
    if (!connectRef.current) return;
    const cleanupHandlers: Array<() => void> = [];

    const ctx = gsap.context(() => {
      gsap.set('.connect-header-item,.connect-identity,.connect-item,.connect-meta-card', {
        clearProps: 'opacity,visibility,transform',
      });

      const connectIntro = gsap.timeline({ defaults: { ease: 'power2.out' } });
      connectIntro
        .from('.connect-header-item', {
          y: 20,
          duration: 0.5,
          stagger: 0.12,
        })
        .from(
          '.connect-identity',
          {
            y: 24,
            duration: 0.6,
          },
          '-=0.2'
        )
        .from(
          '.connect-item',
          {
            x: -24,
            duration: 0.45,
            stagger: 0.1,
          },
          '-=0.2'
        )
        .from(
          '.connect-meta-card',
          {
            y: 18,
            duration: 0.45,
            stagger: 0.1,
          },
          '-=0.2'
        );

      const items = gsap.utils.toArray<HTMLElement>('.connect-item');
      items.forEach((item) => {
        const onEnter = () => gsap.to(item, { x: 5, duration: 0.2, ease: 'power2.out' });
        const onLeave = () => gsap.to(item, { x: 0, duration: 0.2, ease: 'power2.out' });
        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        cleanupHandlers.push(() => {
          item.removeEventListener('mouseenter', onEnter);
          item.removeEventListener('mouseleave', onLeave);
        });
      });

    }, connectRef);

    return () => {
      cleanupHandlers.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={connectRef} className="max-w-7xl mx-auto px-6 py-12">
      <section className="mb-12">
        <div className="connect-header-item flex items-center gap-2 mb-4">
          <div className="h-2 w-2 bg-toxic animate-pulse"></div>
          <span className="font-mono text-xs uppercase tracking-widest text-toxic/60">ONLINE</span>
        </div>
        <h1 className="connect-header-item font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white mb-2">
          Let&apos;s <span className="text-toxic">Connect</span>
        </h1>
        <p className="connect-header-item font-mono text-sm text-zinc-500 tracking-tight uppercase">Open to meaningful collaborations and product conversations.</p>
      </section>

      <section className="mb-12 relative">
        <div className="connect-identity bg-surface-low p-8 border-l-4 border-toxic/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Mail className="w-32 h-32 text-toxic" />
          </div>
          <h2 className="font-mono text-xs font-bold text-toxic uppercase mb-4 tracking-[0.3em]">Profile Snapshot</h2>
          <p className="font-body text-lg md:text-xl leading-tight text-bone italic">
            "Ajuka David is a software engineer and multifaceted problem solver delivering frontend polish, product design clarity, and backend reliability."
          </p>
          <div className="mt-6 flex gap-4 items-center">
            <div className="h-1 flex-1 bg-surface-highest">
              <div className="h-full w-full bg-toxic"></div>
            </div>
            <span className="font-mono text-[10px] text-toxic">PROFILE UPDATED</span>
          </div>
        </div>
      </section>

      <section className="connect-links space-y-4">
        {links.map((link) => (
          <a
            key={link.title}
            className="connect-item group bg-surface-container-high hover:bg-toxic transition-all p-6 flex justify-between items-center"
            href={link.url}
            target={link.title === 'Email' ? undefined : '_blank'}
            rel={link.title === 'Email' ? undefined : 'noreferrer'}
          >
            <div className="flex items-center gap-6">
              <link.icon className="text-toxic group-hover:text-black w-8 h-8" />
              <div>
                <p className="font-mono text-xs text-zinc-500 group-hover:text-black uppercase">{link.label}</p>
                <p className="font-headline font-bold text-2xl group-hover:text-black">{link.title}</p>
              </div>
            </div>
            <ChevronRight className="text-zinc-500 group-hover:text-black group-hover:translate-x-2 transition-all" />
          </a>
        ))}
      </section>

      <section className="connect-meta mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="connect-meta-card bg-surface-low p-6 border-t border-toxic/20">
          <p className="font-mono text-[10px] text-zinc-500 uppercase mb-2">Location</p>
          <p className="font-headline font-bold text-white text-xl">{PROFILE.location}</p>
          <p className="font-mono text-[10px] text-toxic/40 mt-1">REMOTE + ONSITE</p>
        </div>
        <div className="connect-meta-card bg-surface-low p-6 border-t border-toxic/20">
          <p className="font-mono text-[10px] text-zinc-500 uppercase mb-2">Email</p>
          <p className="font-headline font-bold text-white text-xl">{PROFILE.email}</p>
          <p className="font-mono text-[10px] text-toxic/40 mt-1">BEST WAY TO REACH ME</p>
        </div>
      </section>
    </div>
  );
}
