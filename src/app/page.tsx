"use client";

import { useState, useEffect, useRef, ReactNode } from 'react';

const ScrollReveal = ({ children, delay = 0, className = "", yOffset = "translate-y-8" }: { children: ReactNode, delay?: number, className?: string, yOffset?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-all duration-[700ms] ease-out ${
        isVisible ? "opacity-100 translate-y-0" : `opacity-0 ${yOffset}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-full px-6 py-3 glass-nav z-50 flex justify-between items-center transition-all duration-300">
        <a className="font-headline-md text-body-lg font-bold text-on-surface hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#hero">Abidal Akwa</a>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#about">About</a>
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#skills">Skills</a>
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#work">Work</a>
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#experience">Experience</a>
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#products">Products</a>
          <a className="text-on-surface-variant hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-button-text" href="#contact">Contact</a>
        </div>
        <a className="hidden md:flex items-center gap-2 bg-on-surface text-surface px-6 py-3 rounded-full font-button-text transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:bg-zinc-800" href="#contact">
          Inquiry/Collab
          <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
        </a>
      </nav>
      {/* Hero Section (Light Mode High Contrast) */}
      <section id="hero" className="light-section min-h-screen relative pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: "#F5F2E8" }}>
        {/* Abstract gradient background element to simulate lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding w-full relative z-10 flex flex-col items-center">
          <div className="relative w-full max-w-7xl mx-auto text-center mt-40 translate-y-8 mb-32">
            <div className="flex flex-col items-start w-full md:w-max max-w-full overflow-hidden mx-auto relative select-none z-20 pointer-events-none px-4 translate-y-12 md:translate-y-20">
              <ScrollReveal delay={100}>
                <p className="font-display-hero-mobile md:font-display-hero text-[#121317] -rotate-6 italic z-20 text-3xl md:text-5xl mb-2 md:mb-4 ml-4 md:ml-12">hi, i&apos;m</p>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <h1 className="font-display-hero-mobile md:font-display-hero text-5xl sm:text-6xl md:text-8xl lg:text-[7rem] xl:text-[8rem] break-words leading-tight tracking-tighter font-semibold text-[#121317]/50 mix-blend-multiply transform-gpu relative z-20">Abidal Akwa</h1>
              </ScrollReveal>
            </div>
            {/* Hero Image embedded to interact with text */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/4 w-full max-w-2xl h-[600px] z-10 pointer-events-none">
              <ScrollReveal delay={300} className="w-full h-full relative">
                <img className="w-full h-full object-cover object-top mix-blend-multiply" alt="A highly professional, confident portrait of a young Asian man in a minimal, high-key lighting studio setting. He is wearing a dark navy casual shirt over a white t-shirt. The lighting is soft but defining, with a clean white background. Modern, corporate minimalist aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5WaQiV-3iiocKqMIemqaYpjpanSH24SS8LZixGL6jOwIY4GG5xxNNJMvLkqTgcr1tKHXd7HBMJtFCHVIoPLHLYHGeuitaX9QZW7wPosG-U5ZaI1yA2A-5oAa_lBesZZU-vWx1QKREEO6sA4fyZYZyxwgkWJ19Qsfi9iKKsgXP007idTNT9ulDwW8pbETC8qcWtrxow13iCuu3j3HDM4UCoqiV5V6EEj_DFgASYqnFjDqA0XB97CeE"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F5F2E8]"></div>
              </ScrollReveal>
            </div>
          </div>
          {/* Introduction Section */}
          <div className="w-full max-w-5xl mx-auto mt-40 mb-20 z-20 px-4 md:px-0 text-left">
            <ScrollReveal>
              <span className="font-label-caps text-[#8e9192] mb-12 block">(01) INTRODUCTION</span>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
              <ScrollReveal delay={100} className="flex flex-col h-full">
                <h2 className="font-headline-lg text-7xl md:text-8xl leading-[0.9] tracking-tighter font-bold text-[#121317]">
                  Bridging<br/><span className="text-[#8e9192]">business,</span> finance,<br/><span className="text-[#8e9192]">and AI.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={200} className="flex flex-col items-start text-left md:pl-12 h-full">
                <p className="font-body-lg text-[#454749] mb-12 leading-relaxed max-w-md">Business undergraduate at Universitas Prasetiya Mulya, working at the intersection of business strategy, investment finance, and artificial intelligence. Focused on turning data-driven insights and modern AI tooling into practical solutions for complex problems.</p>
                <div className="flex flex-wrap items-center justify-start gap-6 w-full">
                  <a className="flex items-center gap-2 bg-[#121317] text-white px-8 py-4 rounded-full font-button-text transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:bg-zinc-800" href="#contact">
                    Let&apos;s Talk <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </a>
                  <div className="flex items-center gap-4 text-[#121317]">
                    <a href="mailto:abidalaqwa@gmail.com" className="cursor-pointer hover:opacity-80 transition-all duration-300 ease-out hover:-translate-y-1 inline-block">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                    </a>
                    <a href="https://instagram.com/abidalaqwa" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-80 transition-all duration-300 ease-out hover:-translate-y-1 inline-block">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                    </a>
                    <a href="https://linkedin.com/in/abidalaqwa" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-80 transition-all duration-300 ease-out hover:-translate-y-1 inline-block">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={300} className="w-full">
              <div className="w-full border border-gray-300 rounded-full py-4 px-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/30 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="font-body-md text-emerald-700 font-medium text-sm">Available for Freelance &amp; Internship</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                  <span className="font-body-md text-sm">South Jakarta · Active Business Undergraduate</span>
                </div>
                <div className="flex items-center gap-6">
                  <a className="flex items-center gap-2 text-[#121317] hover:opacity-80 transition-all duration-300 ease-out hover:-translate-y-1" href="https://wa.me/6282113283324" target="_blank" rel="noopener noreferrer">
                    <span className="material-symbols-outlined text-sm">chat</span>
                    <span className="font-body-md font-medium text-sm">+62-821-1328-3324</span>
                  </a>
                  <a className="flex items-center gap-2 text-[#121317] hover:opacity-80 transition-all duration-300 ease-out hover:-translate-y-1" href="mailto:abidalaqwa@gmail.com">
                    <span className="material-symbols-outlined text-sm">mail</span>
                    <span className="font-body-md font-medium text-sm">Email</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Metrics & Marquee Section */}
            <div className="mt-12 w-full flex flex-col gap-6">
              {/* Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ScrollReveal delay={0} className="h-full">
                  <div className="border border-gray-200 rounded-[24px] md:rounded-[32px] p-8 bg-white/50 backdrop-blur-sm flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-headline-lg text-6xl md:text-7xl font-extrabold text-[#121317] mb-2">3+</h3>
                      <p className="font-body-lg font-bold text-[#121317]">Core Disciplines</p>
                    </div>
                    <p className="font-body-md text-sm text-[#8e9192] mt-8">Business · Finance · AI</p>
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={100} className="h-full">
                  <div className="border border-gray-200 rounded-[24px] md:rounded-[32px] p-8 bg-white/50 backdrop-blur-sm flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-headline-lg text-6xl md:text-7xl font-extrabold text-[#121317] mb-2">100%</h3>
                      <p className="font-body-lg font-bold text-[#121317]">Commitment</p>
                    </div>
                    <p className="font-body-md text-sm text-[#8e9192] mt-8">&amp; Consistency</p>
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={200} className="h-full">
                  <div className="border border-gray-200 rounded-[24px] md:rounded-[32px] p-8 bg-white/50 backdrop-blur-sm flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-headline-lg text-6xl md:text-7xl font-extrabold text-[#121317] mb-2">24/7</h3>
                      <p className="font-body-lg font-bold text-[#121317]">Analytical</p>
                    </div>
                    <p className="font-body-md text-sm text-[#8e9192] mt-8">Mindset</p>
                  </div>
                </ScrollReveal>
              </div>
              
              {/* Marquee Ticker */}
              <ScrollReveal delay={300} className="w-full">
                <div className="w-full border border-gray-200 rounded-full py-4 bg-white/50 backdrop-blur-sm overflow-hidden flex items-center">
                  <div className="animate-marquee items-center whitespace-nowrap font-body-md text-sm text-[#121317] will-change-transform">
                    <span className="mx-6">Financial Accounting</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Statistical Analysis</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">AI Implementation</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Technical Analysis</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Business Strategy</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Financial Modeling</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Financial Accounting</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Statistical Analysis</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">AI Implementation</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Technical Analysis</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Business Strategy</span> <span className="mx-2 text-[10px]">★</span>
                    <span className="mx-6">Financial Modeling</span> <span className="mx-2 text-[10px]">★</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      {/* About Me Section */}
      <section className="light-section py-section-gap-mobile md:py-section-gap-desktop" id="about" style={{ backgroundColor: "#F5F2E8" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding">
          <ScrollReveal delay={0}>
            <span className="font-label-caps text-on-surface-variant mb-4 block">(02) ABOUT ME</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#121317] mb-12">Focus, Consistency, and Persistence.</h2>
          </ScrollReveal>
          <ScrollReveal delay={200} className="w-full">
            <div className="w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden mb-12">
              <img className="w-full h-full object-cover grayscale" alt="A wide, cinematic black and white photograph of a professional man sitting in the back of a luxury car or van, looking focused while working on a laptop. The mood is busy, modern, and documentary style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-H5-zdMzdsJ-wHIafqxCQa6tXDQ8wHnfV4eRW18H_fSZO6PhGCwLe4pGELSCSbKu-tddHQGNRMgGfb87qpz--5Bi1PWCAuyYhdRPh_AVSHrQTB0m0HbPR8q55MIIRqqDNnat_QhNfgJZRZbZuzgK1L0dnqNC9KflzmtcKdPmzSAaERZIYx2cdwRImFM-9Ci1XWhhjOffHWeh-eqgGNs1rJVQf-5e3kUcCDmP_VaCme_TGxtmbb2tb"/>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start w-full">
            {/* Left Column: Typography */}
            <ScrollReveal delay={300}>
              <div className="flex flex-col">
                <p className="text-2xl md:text-3xl font-medium leading-relaxed text-gray-900">
                  As an active undergraduate Business student at Universitas Prasetiya Mulya, my expertise lies at the intersection of business strategy, investment finance, and artificial intelligence — from evaluating cash flows and capitalization models to executing statistical hypothesis testing.
                </p>
                <p className="mt-6 text-base text-gray-600 leading-relaxed">
                  My goal is to leverage data-driven insights and modern AI technologies to solve complex business problems, streamline operational logic, and uncover solid investment opportunities. I am driven by a relentless work ethic and a passion for continuous professional growth.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Right Column: Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ScrollReveal delay={100} className="h-full">
                <div className="p-6 border border-gray-200 rounded-3xl bg-white/40 flex flex-col items-start justify-start h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                  <svg className="w-6 h-6 text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                  <h4 className="font-bold text-gray-900 mb-2">Education</h4>
                  <p className="text-sm text-gray-500">S1 Business, Universitas Prasetiya Mulya</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200} className="h-full">
                <div className="p-6 border border-gray-200 rounded-3xl bg-white/40 flex flex-col items-start justify-start h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                  <svg className="w-6 h-6 text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                  <h4 className="font-bold text-gray-900 mb-2">Focus Area</h4>
                  <p className="text-sm text-gray-500">Business Strategy &amp; Investment Finance</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300} className="h-full">
                <div className="p-6 border border-gray-200 rounded-3xl bg-white/40 flex flex-col items-start justify-start h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                  <svg className="w-6 h-6 text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <h4 className="font-bold text-gray-900 mb-2">Technology</h4>
                  <p className="text-sm text-gray-500">AI Implementation &amp; Prompt Engineering</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={400} className="h-full">
                <div className="p-6 border border-gray-200 rounded-3xl bg-white/40 flex flex-col items-start justify-start h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                  <svg className="w-6 h-6 text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                  <h4 className="font-bold text-gray-900 mb-2">Methodology</h4>
                  <p className="text-sm text-gray-500">Statistical &amp; Financial Analysis</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      {/* Work Experience Section */}
      <section className="light-section py-section-gap-mobile md:py-section-gap-desktop" id="skills" style={{ backgroundColor: "#F5F2E8" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding">
          <ScrollReveal delay={0}>
            <span className="font-label-caps text-on-surface-variant mb-4 block text-left">(03) TOOLKIT</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#121317] mb-12 text-left">A versatile skillset built for modern business.</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScrollReveal delay={0} className="h-full">
              <div className="group relative overflow-hidden p-8 border border-gray-200 rounded-3xl bg-white/40 flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/15 via-black/5 to-transparent opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-0"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-xs text-gray-400 font-mono mb-4">01</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Finance &amp; Investment</h3>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600 marker:text-gray-900">
                    <li>Financial Accounting</li>
                    <li>Technical Analysis</li>
                    <li>Financial Modeling</li>
                    <li>Asset &amp; Depreciation Analysis</li>
                    <li>Cash Flow Evaluation</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100} className="h-full">
              <div className="group relative overflow-hidden p-8 border border-gray-200 rounded-3xl bg-white/40 flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/15 via-black/5 to-transparent opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-0"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-xs text-gray-400 font-mono mb-4">02</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Data &amp; Statistics</h3>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600 marker:text-gray-900">
                    <li>Statistical Analysis</li>
                    <li>Hypothesis Testing &amp; ANOVA</li>
                    <li>Data Interpretation</li>
                    <li>Critical Thinking</li>
                    <li>Analytical Structuring</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="h-full">
              <div className="group relative overflow-hidden p-8 border border-gray-200 rounded-3xl bg-white/40 flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/15 via-black/5 to-transparent opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-0"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-xs text-gray-400 font-mono mb-4">03</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Technology &amp; AI</h3>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600 marker:text-gray-900">
                    <li>AI Tool Integration</li>
                    <li>Rapid Web Prototyping (AI)</li>
                    <li>UI/UX Prototyping (Canva)</li>
                    <li>Logic Structuring</li>
                    <li>Basic Web Architecture</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300} className="h-full">
              <div className="group relative overflow-hidden p-8 border border-gray-200 rounded-3xl bg-white/40 flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/15 via-black/5 to-transparent opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-0"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-xs text-gray-400 font-mono mb-4">04</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Business &amp; Ops</h3>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600 marker:text-gray-900">
                    <li>Strategic Planning</li>
                    <li>Business Development</li>
                    <li>Time Management</li>
                    <li>Professional Communication</li>
                    <li>Presentation Crafting (PPT)</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* Selected Work Section */}
      <section className="light-section py-section-gap-mobile md:py-section-gap-desktop" id="work" style={{ backgroundColor: "#F5F2E8" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding">
          <div className="flex justify-between items-end mb-16">
            <ScrollReveal delay={0}>
              <div>
                <span className="font-label-caps text-on-surface-variant mb-4 block">(04) SELECTED WORK</span>
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-4">Ideas taking shape.</h2>
                <p className="text-lg text-gray-500 mb-8">Projects in Pipeline</p>
                {/* Tab Navigation UI */}
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setActiveTab('projects')}
                    className={`px-6 py-2 rounded-full font-button-text transition-colors border ${activeTab === 'projects' ? 'bg-[#121317] text-white border-[#121317]' : 'bg-transparent text-[#454749] border-gray-300 hover:bg-gray-100'}`}
                  >
                    Projects
                  </button>
                  <button 
                    onClick={() => setActiveTab('certificates')}
                    className={`px-6 py-2 rounded-full font-button-text transition-colors border ${activeTab === 'certificates' ? 'bg-[#121317] text-white border-[#121317]' : 'bg-transparent text-[#454749] border-gray-300 hover:bg-gray-100'}`}
                  >
                    Certificates
                  </button>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <a className="hidden md:flex items-center gap-2 border border-gray-300 rounded-full px-6 py-3 font-button-text hover:bg-gray-100 transition-all duration-300 ease-out hover:-translate-y-1 inline-block text-[#121317]" href="#work">
                View All Projects
                <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
              </a>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTab === 'projects' ? (
              <>
                {/* Project Card 1 */}
                <ScrollReveal delay={0}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="A modern software developer working on a laptop, overlaid with semi-transparent react native code snippets floating in the air. The developer is focused, set in a clean, contemporary office space with cool, technical lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPhWLHeOvKpzaueTKmxKNm1BQHpruosVi46eT9tPUWW2nJgydmCQ5cuANcHT04drE7aeJhUnX6yY4ZOurOuW7q_AwGD0Kw1_ePhf8nIwN45Vk4poyxuI_YqIn5VCfruVpsmNHR0Czyz_vzY_qNloxFBlWrwpIsTP6Sx4x-lHzNmrkMIc0FXfrEzn1QKybmigqXrli-EeMVZ6576O3yLwUUNq_CBAyxNF3loTy0h7P96B201TjGd3gg"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                      <span className="font-body-md text-gray-300 text-sm mb-2 block">Under Development</span>
                      <h3 className="font-headline-md text-2xl mb-4">Financial &amp; AI Integration Model</h3>
                      <p className="font-body-md text-gray-300 text-sm">A comprehensive analytical model combining statistical hypothesis testing with financial metrics.</p>
                    </div>
                  </a>
                </ScrollReveal>
                {/* Project Card 2 */}
                <ScrollReveal delay={100}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="A sleek, highly detailed futuristic humanoid robot torso (Figure 03) against a dark, moody studio background. High-end product photography style, metallic surfaces reflecting soft light. Dramatic, sophisticated tech aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqYdj-2sBDaVD2gKXkd-Lxuzv_OF0NysLJKTjrp1HNRvO_vRpyWAWhOL5h02MtADk7LD3ffUDdghrCqhxG1DdzwhMTHvnjG259r3IDNkY857PJT5XX-HmQHny3z2TBDhHEZ0VPASBbdeQWDgdYtNznIJowfzaWgqUcaoxUJpL3FTgnxSL4i53S54N9uTMdotq-gkrq3CiD1_MH3arZEVz3lA8Taek94UTzVlHwt5dU6OymSwuelX2D"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white flex justify-between items-end">
                      <div>
                        <span className="font-body-md text-gray-300 text-sm mb-2 block">Coming Soon</span>
                        <h3 className="font-headline-md text-2xl mb-4">Digital Product Ecosystem</h3>
                        <p className="font-body-md text-gray-300 text-sm">Structuring business frameworks and digital trackers for streamlined operations.</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-all duration-300 ease-out group-hover:-translate-y-1">
                        <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
                {/* Project Card 3 */}
                <ScrollReveal delay={200}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="A dynamic, edgy fashion brand campaign collage for 'VERV'. Features high-contrast fashion photography, bold typography on a vibrant yellow central block, mixed with earth tones and desert landscapes. Modern, editorial design layout." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB69_R_jvXrQ3jEzE3GqCL76zTYr9sTG1fTmzgXwRF8qLUPwlNerd4iZTHsqa9aHPTvY7Gr1cSYO1Ocihp3vFTO478a38tdOSV-hz01qgHBX1N_duAzxvFlmFet-vcf8wsK2FAYgTtA19924sk6ZEvu4vSjucJJeOtQnPeEPDa-XTmes0IBPn-MQc1Z49rlbO58IBsjav8_rd3AJMOFu43U0TQI0yQCiM2KO744_FxaKAz7EWru77hW"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                      <span className="font-body-md text-gray-300 text-sm mb-2 block">In Progress</span>
                      <h3 className="font-headline-md text-2xl mb-4">Statistical &amp; Data Worksheets</h3>
                      <p className="font-body-md text-gray-300 text-sm">Pre-structured templates for data analysis and hypothesis testing to support business decision-making.</p>
                    </div>
                  </a>
                </ScrollReveal>
              </>
            ) : (
              <>
                {/* Certificate Card 1 */}
                <ScrollReveal delay={0}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 w-full h-full bg-[#d4d4d4] transition-transform duration-700 group-hover:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white z-20">
                      <span className="font-body-md text-gray-300 text-sm mb-2 block">Certificate</span>
                      <h3 className="font-headline-md text-2xl mb-4">Financial Accounting Mastery</h3>
                      <p className="font-body-md text-gray-300 text-sm">Advanced certification in corporate financial structuring and cash flow analysis.</p>
                    </div>
                  </a>
                </ScrollReveal>
                {/* Certificate Card 2 */}
                <ScrollReveal delay={100}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 w-full h-full bg-[#d4d4d4] transition-transform duration-700 group-hover:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white z-20">
                      <span className="font-body-md text-gray-300 text-sm mb-2 block">Certificate</span>
                      <h3 className="font-headline-md text-2xl mb-4">Statistical Analysis &amp; ANOVA</h3>
                      <p className="font-body-md text-gray-300 text-sm">Professional certification in complex hypothesis testing and data interpretation.</p>
                    </div>
                  </a>
                </ScrollReveal>
                {/* Certificate Card 3 */}
                <ScrollReveal delay={200}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 w-full h-full bg-[#d4d4d4] transition-transform duration-700 group-hover:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white z-20">
                      <span className="font-body-md text-gray-300 text-sm mb-2 block">Certificate</span>
                      <h3 className="font-headline-md text-2xl mb-4">AI Prompt Engineering</h3>
                      <p className="font-body-md text-gray-300 text-sm">Specialized training in AI implementation for business logic automation.</p>
                    </div>
                  </a>
                </ScrollReveal>
              </>
            )}
          </div>
          <a className="md:hidden mt-8 flex justify-center items-center gap-2 border border-gray-300 rounded-full px-6 py-3 font-button-text hover:bg-gray-100 transition-all duration-300 ease-out hover:-translate-y-1 inline-block text-[#121317]" href="#work">
            View All Projects
            <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
          </a>
        </div>
      </section>
      {/* Work History Section */}
      <section className="light-section py-section-gap-mobile md:py-section-gap-desktop" id="experience" style={{ backgroundColor: "#F5F2E8" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding">
          <ScrollReveal delay={0}>
            <span className="font-label-caps text-on-surface-variant mb-4 block">(04) WORK HISTORY</span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#121317] mb-16">Experience.</h2>
          </ScrollReveal>

          {/* Timeline Container */}
          <div className="relative border-l border-gray-300 ml-3 md:ml-4 pl-8 md:pl-10 space-y-14">
            
            {/* Item 1 */}
            <ScrollReveal delay={100} className="relative">
              {/* Dot */}
              <div className="absolute -left-[37px] md:-left-[45px] top-2 w-2.5 h-2.5 rounded-full bg-gray-900 border-2 border-[#F5F2E8]" />
              
              <div>
                <h3 className="text-xl md:text-2xl font-medium text-[#121317] flex flex-wrap items-baseline gap-x-2">
                  <span>Founder</span>
                  <span className="text-sm md:text-base font-normal text-gray-600">| AdPlay Media Indonesia | Full-time</span>
                </h3>
                <span className="font-mono text-xs md:text-sm text-gray-400 mt-1 block">Feb 2021 — Present</span>
                <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-800 leading-relaxed text-sm md:text-base marker:text-gray-800">
                  <li>Modern production house producing TV Commercials and branded videos.</li>
                  <li>Worked with big brands — over 150+ total client projects and counting.</li>
                  <li>Specialized in Education and E-Learning Videos.</li>
                  <li>Professional real estate listings tour, 360 videos, and showcase.</li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Item 2 */}
            <ScrollReveal delay={300} className="relative">
              {/* Dot */}
              <div className="absolute -left-[37px] md:-left-[45px] top-2 w-2.5 h-2.5 rounded-full bg-gray-300 border-2 border-[#F5F2E8]" />
              
              <div>
                <h3 className="text-xl md:text-2xl font-medium text-[#121317] flex flex-wrap items-baseline gap-x-2">
                  <span>Marketing Director</span>
                  <span className="text-sm md:text-base font-normal text-gray-600">| Brix Performance | Full-time</span>
                </h3>
                <span className="font-mono text-xs md:text-sm text-gray-400 mt-1 block">Dec 2020 — Jul 2022</span>
                <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-800 leading-relaxed text-sm md:text-base marker:text-gray-800">
                  <li>Built the company from scratch: logo, packaging design, social media, website, product photos, campaign videos, and guidelines for future employees.</li>
                  <li>Drive sales growth from day 1 — BRIX Performance is a well-known brand in Indonesia&apos;s car community, used by several national racing teams at the Sentul International Circuit.</li>
                  <li>BRIX has generated over Rp3 Billion in revenue.</li>
                </ul>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
      {/* Products / Digital Offerings (Dark Mode Transition) */}
      <section className="bg-surface py-section-gap-mobile md:py-section-gap-desktop rounded-t-[40px] md:rounded-t-[80px] -mt-10 relative z-10 text-on-surface" id="products">
        <div className="max-w-7xl mx-auto px-6 md:px-container-padding">
          <div className="text-right mb-16">
            <ScrollReveal delay={0}>
              <span className="font-label-caps text-outline mb-4 flex items-center justify-end gap-2">
                <span className="material-symbols-outlined text-[14px]">language</span>
                DIGITAL OFFERINGS
              </span>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="font-headline-lg-mobile md:font-headline-lg">My Digital Products.</h2>
            </ScrollReveal>
          </div>
          {/* Featured Product */}
          <ScrollReveal delay={0}>
            <div className="bg-surface-container rounded-2xl p-8 md:p-12 mb-8 flex flex-col md:flex-row items-center gap-12 border border-outline-variant/20">
              <div className="flex-1">
                <span className="font-label-caps text-outline mb-4 block tracking-widest">In Progress</span>
                <h3 className="font-headline-lg-mobile md:text-5xl font-bold mb-6 leading-tight">Investment &amp; Financial Trackers</h3>
                <p className="font-body-lg text-on-surface-variant mb-8 max-w-md">
                  Ready-to-use templates combining accounting principles and technical analysis for personal or business use.
                </p>
                <a className="inline-flex items-center gap-2 bg-on-surface text-surface px-8 py-4 rounded-full font-button-text hover:bg-gray-200 transition-all duration-300 ease-out hover:-translate-y-1 inline-block" href="#" target="_blank" rel="noopener noreferrer">
                  Get Templates
                  <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                </a>
              </div>
              {/* Code Window Mockup */}
              <div className="flex-1 w-full bg-[#1e1e1e] rounded-xl border border-outline-variant/30 overflow-hidden shadow-2xl">
                <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-outline-variant/20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="ml-4 flex gap-4 font-label-caps text-xs">
                    <span className="text-white border-b border-white pb-1">prompt.ts</span>
                    <span className="text-outline">layout.tsx</span>
                    <span className="text-outline">deploy.ts</span>
                  </div>
                </div>
                <div className="p-6 font-label-caps text-sm text-[#d4d4d4] overflow-x-auto leading-loose">
                  <div className="flex"><span className="text-outline w-6 select-none">1</span><span className="text-green-400">{"// AI-Website Prompt Templates"}</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">2</span><span className="text-purple-400">import</span> {"{ prompt }"} <span className="text-purple-400">from</span> <span className="text-orange-300">&apos;@garry/ai-kit&apos;</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">3</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">4</span><span className="text-blue-400">const</span> site = prompt</div>
                  <div className="flex"><span className="text-outline w-6 select-none">5</span>  .style(<span className="text-orange-300">&apos;minimal-dark&apos;</span>)</div>
                  <div className="flex"><span className="text-outline w-6 select-none">6</span>  .sections([<span className="text-orange-300">&apos;hero&apos;</span>,<span className="text-orange-300">&apos;features&apos;</span>,<span className="text-orange-300">&apos;cta&apos;</span>])</div>
                  <div className="flex"><span className="text-outline w-6 select-none">7</span>  .ai(<span className="text-orange-300">&apos;claude-4&apos;</span>) <span className="text-green-400">{"// 🤖"}</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">8</span>  .deploy(<span className="text-orange-300">&apos;vercel&apos;</span>) <span className="text-green-400">{"// 🚀"}</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">9</span></div>
                  <div className="flex"><span className="text-outline w-6 select-none">10</span><span className="text-purple-400">export default</span> site.build()</div>
                </div>
                <div className="m-4 mt-0 bg-[#2d2d2d] rounded-lg p-4 border border-outline-variant/20">
                  <h4 className="font-button-text text-white mb-1">Prompt-to-website, using your AI.</h4>
                  <p className="font-body-md text-xs text-outline">Give AI the right foundation — launch in minutes, not days.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Product 1 */}
            <ScrollReveal delay={0} className="h-full">
              <div className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col group h-full">
                <div className="p-6 bg-surface-container-high aspect-square flex items-center justify-center relative">
                  <img className="w-[80%] rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500" alt="A clean, digital mockup of a Notion template or modern portfolio website template displayed on a floating tablet screen. It features a bright, organized layout with placeholders for images and text. Minimalist presentation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnvFpnFpj0OouTpFY-ovgorWkV7kfix9YW4M1c8h_DSyiDneoc8rU5m_eKzFoARByuj6CKXGDCCmRWIurZDntI_q7vqrpxEbgwq_f6wjovXH2mSb1iFv6-ZKTMC3yEZv2gfA3EG6tPsy1Z2VxTGtFy27_Gc09t7XSO_OPqEx1R5Lomr8QSUEINbMP2ErYfGJy_NF2kPNF887pPjd_uWHH2r8T9q3uicpUZI0jtYvBxASTDE8K7J9Ly"/>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="font-label-caps text-outline text-[10px] mb-2 block tracking-wider">In Progress</span>
                    <h3 className="font-headline-md text-xl mb-4 text-on-surface">AI Prompt &amp; Web Blueprints</h3>
                    <p className="font-body-md text-sm text-on-surface-variant">Frameworks and prompts designed to accelerate simple web building and business logic automation using AI.</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-headline-md text-lg">Rp 59.000</span>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="bg-on-surface text-surface px-4 py-2 rounded-full font-button-text text-sm flex items-center justify-center gap-1 hover:bg-gray-200 transition-all duration-300 ease-out hover:-translate-y-1 inline-block w-max">
                      Get Now <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            {/* Product 2 */}
            <ScrollReveal delay={100} className="h-full">
              <div className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col group h-full">
                <div className="p-6 bg-surface-container-high aspect-square flex items-center justify-center relative">
                  <img className="w-[80%] rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500" alt="A striking digital product cover for 'The Winner's Pitchdeck'. It shows a sleek presentation slide with bold typography, an image of an airplane, and structured text blocks. The aesthetic is corporate yet highly creative and premium." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj1mJ56br__XL8-bLKsd7BiJjISc_fgWGiws3jd-Xbd2g2NspoChlWZ3WptYwSMFBecyndosOD5X2I_y9zMXYHky9y6-tc6zNBzhjWl-p7rvQOGEj81rQlAwYhsNucj0Wy5wOLuzQNbHoTwrZ607pTXne1mc6vdfA6QY65fZh_1v6dF2jpXUe28M24VUJkw_cYuYWdldMvmy2oOSdebjpOBCivPxvAuuMxuvlo4Gs6wd7NI7b2CFuz"/>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="font-label-caps text-outline text-[10px] mb-2 block tracking-wider">In Progress</span>
                    <h3 className="font-headline-md text-xl mb-4 text-on-surface">Statistical &amp; Data Worksheets</h3>
                    <p className="font-body-md text-sm text-on-surface-variant">Pre-structured templates for data analysis and hypothesis testing to support business decision-making.</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-headline-md text-lg">Rp 199.000</span>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="bg-on-surface text-surface px-4 py-2 rounded-full font-button-text text-sm flex items-center justify-center gap-1 hover:bg-gray-200 transition-all duration-300 ease-out hover:-translate-y-1 inline-block w-max">
                      Get Now <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            {/* Product 3 */}
            <ScrollReveal delay={200} className="h-full">
              <div className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col group h-full">
                <div className="p-6 bg-[#0f172a] aspect-square flex items-center justify-center relative">
                  <img className="w-[70%] rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500" alt="A modern, dark-themed product graphic for 'iPhone LUTs'. It features an abstract, high-quality render of iPhone camera lenses embedded in a deep blue, geometric graphic design. Clean, tech-focused aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIn6fPr5Ao4gPjMwtkkl8ViU5SM8rc6V7OqddewtCbnYzTz8ovyZb_amGjO1D7VOFeRnUIO-9jKq5cfsxKcETbVv2bisIuf89FazywhqmmJ8iPM63yAa4Q07HkP4y7q6S4L7KdKDlN_FCnUoKWFJlokDF_Zd6uru9kVzN8AFBOm1iDIVLo0sluha5LaD_mJAQTRVHFM5OWBTN6NTX_xeKaRNm1pfd4KI04qGb5fxr_cyOjWJUe_QPp"/>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="font-label-caps text-outline text-[10px] mb-2 block tracking-wider">LUTS</span>
                    <h3 className="font-headline-md text-xl mb-4 text-on-surface">iPhone Creators LUTs</h3>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-headline-md text-lg">Rp 79.000</span>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="bg-on-surface text-surface px-4 py-2 rounded-full font-button-text text-sm flex items-center justify-center gap-1 hover:bg-gray-200 transition-all duration-300 ease-out hover:-translate-y-1 inline-block w-max">
                      Get Now <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* Contact & Footer Section */}
      <section className="pt-32 pb-0 relative text-[#121317]" id="contact" style={{ backgroundColor: "#F5F2E8" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-container-padding text-center mb-32">
          <ScrollReveal delay={0}>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl break-words font-black tracking-tight text-center max-w-4xl mx-auto mb-12 bg-gradient-to-br from-black via-gray-800 to-gray-400 bg-clip-text text-transparent transform-gpu">
              Ready to collaborate or discuss an idea?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-col items-center justify-center gap-4">
              <a className="flex items-center gap-3 bg-[#121317] text-white px-10 py-4 rounded-full font-bold transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:bg-zinc-800 w-full sm:w-auto justify-center" href="mailto:abidalaqwa@gmail.com">
                abidalaqwa@gmail.com
                <span className="material-symbols-outlined text-[18px]">content_copy</span>
              </a>
              <a className="flex items-center justify-center gap-3 bg-transparent border border-gray-300 text-[#121317] px-10 py-4 rounded-full font-bold hover:bg-white/50 transition-all duration-300 ease-out hover:-translate-y-1 w-full sm:w-auto" href="https://wa.me/6282113283324" target="_blank" rel="noopener noreferrer">
                <span className="material-symbols-outlined text-[18px]">chat</span>
                WhatsApp / Chat
              </a>
            </div>
          </ScrollReveal>
        </div>
        {/* Shared Footer Component */}
        <footer className="w-full py-20 px-6 md:px-8 lg:px-20 border-t border-gray-800 bg-black text-white">
          <div className="flex flex-col md:flex-row justify-between items-start gap-stack-lg max-w-7xl mx-auto">
            <div className="max-w-sm">
              <h3 className="font-headline-md text-headline-md font-bold text-white mb-4">Abidal Akwa</h3>
              <p className="font-body-md text-gray-400 mb-6">
                A creator exploring tech and AI. Building digital experiences and sharing the journey.
              </p>
              <div className="flex items-center gap-2 text-gray-400 font-body-md">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                South Jakarta • Available Worldwide
              </div>
            </div>
            <div className="flex gap-16 flex-wrap">
              <div>
                <h4 className="font-button-text mb-6 text-white">Digital Products</h4>
                <ul className="space-y-4 font-body-md text-gray-400">
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#products">Investment &amp; Financial Trackers</a></li>
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#products">AI Prompt &amp; Web Blueprints</a></li>
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#products">Statistical &amp; Data Worksheets</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-button-text mb-6 text-white">Quick Links</h4>
                <ul className="space-y-4 font-body-md text-gray-400">
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#about">About</a></li>
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#skills">Skills</a></li>
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#work">Work</a></li>
                  <li className=""><a className="hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block" href="#products">Products</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-body-md text-gray-400 text-sm">© 2024 Abidal Akwa. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="text-gray-400 hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-body-md text-sm" href="https://instagram.com/abidalaqwa" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="text-gray-400 hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-body-md text-sm" href="https://linkedin.com/in/abidalaqwa" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="text-gray-400 hover:text-white transition-all duration-300 ease-out hover:-translate-y-0.5 inline-block font-body-md text-sm" href="https://wa.me/6282113283324" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
}
