import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, Mountain, Compass, Camera } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Component
const CustomCursor = () => {
  const cursorRef = useRef(null);
  
  useEffect(() => {
    // Only apply on non-touch devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    
    // Using quickTo for performance
    let xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.1, ease: "power3" });
    let yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.1, ease: "power3" });

    const onMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    
    // Hover logic
    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.img-container')) {
        cursorRef.current.classList.add('cursor-hover');
      } else {
        cursorRef.current.classList.remove('cursor-hover');
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor">
      <div className="cursor-center"></div>
      <div className="cursor-ring"></div>
    </div>
  );
};

// Scroll Progress Component
const ScrollProgress = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    gsap.to(progressRef.current, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });
  }, []);

  return <div ref={progressRef} className="fixed top-0 left-0 h-[3px] bg-amber z-[100] w-0"></div>;
};

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full z-50 bg-[#1c1a17eb] backdrop-blur-[10px] border-b border-amber/15">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display font-black text-[26px] text-white tracking-widest leading-none">WILDER</span>
            <span className="text-amber hidden sm:block">·</span>
            <span className="font-mono text-[10px] text-amber tracking-[0.4em] mt-1 hidden sm:block">LENS</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Work', 'Services', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="font-sans font-normal text-[13px] text-white-muted hover:text-white uppercase tracking-[0.08em] transition-colors relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-amber transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a href="#contact" className="bg-amber text-earth font-sans font-bold text-[11px] tracking-[0.2em] py-2 px-[22px] rounded-[4px] hover:bg-amber-light transition-colors ml-4">
              BOOK KAI
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-amber" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-earth z-40 transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] flex flex-col items-center justify-center gap-10 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {['Work', 'Services', 'About', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="font-display font-bold text-5xl text-white uppercase tracking-widest">
            {item}
          </a>
        ))}
      </div>
    </>
  );
};

// Main App Component
function App() {
  const appRef = useRef();

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Parallax
      gsap.to(".hero-bg", {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Hero Entry Animation
      gsap.from(".hero-anim", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.3
      });

      // Stats Animation
      const stats = document.querySelectorAll('.stat-num');
      stats.forEach(stat => {
        let finalVal = parseInt(stat.getAttribute('data-val'));
        gsap.fromTo(stat, 
          { textContent: 0 },
          {
            textContent: finalVal,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: ".stats-section",
              start: "top 80%"
            }
          }
        );
      });

      // Panoramic Parallax & Texts
      gsap.utils.toArray('.pano-section').forEach(section => {
        const img = section.querySelector('.pano-bg');
        const text = section.querySelector('.pano-text');
        
        gsap.to(img, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });

        if (text) {
          gsap.from(text, {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 60%"
            }
          });
        }
      });

      // About Text & Image ScrollReveal
      gsap.from(".about-text", {
        x: -50, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".about-section", start: "top 70%" }
      });
      gsap.from(".about-img", {
        x: 50, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".about-section", start: "top 70%" }
      });

      // Hide Scroll Indicator
      gsap.to(".scroll-indicator", {
        opacity: 0,
        scrollTrigger: {
          trigger: ".hero-section",
          start: "200px top",
          toggleActions: "play none none reverse"
        }
      });

    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="relative w-full">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section relative h-[100dvh] w-full overflow-hidden bg-earth">
        <img 
          src="/images/hero.jpg" 
          alt="Epic wide-angle landscape photograph" 
          className="hero-bg absolute inset-0 w-full h-[calc(100dvh+120px)] object-cover object-center"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1a17bf] via-[#1c1a1733] to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a1799] via-transparent to-transparent h-1/2 mt-auto"></div>
        
        <div className="absolute bottom-0 left-0 w-full pb-24 pl-6 md:pl-16 z-10 flex flex-col justify-end">
          <p className="hero-anim font-mono text-[10px] text-amber tracking-[0.35em] mb-4 uppercase">KAI DRENNAN · DENVER, CO</p>
          <h1 className="hero-anim font-display font-black text-[64px] md:text-[110px] text-white leading-[0.88] uppercase m-0 p-0">
            THE WILD,<br/>
            <span className="text-amber">CAPTURED.</span>
          </h1>
          <p className="hero-anim font-sans font-light text-[15px] text-white/75 tracking-[0.08em] mt-6 mb-2">Outdoor · Adventure · Wildlife Photography</p>
          <p className="hero-anim font-mono text-[10px] text-white-muted tracking-[0.2em]">Based in Denver · Available Worldwide</p>
          
          <div className="hero-anim flex flex-wrap gap-4 mt-10">
            <a href="#contact" className="bg-amber text-earth font-sans font-bold text-[12px] tracking-[0.2em] py-4 px-8 rounded-[4px] hover:bg-amber-light transition-colors inline-block uppercase cursor-none">
              BOOK A SHOOT
            </a>
            <a href="#work" className="border border-white/30 text-white font-sans font-normal text-[12px] py-4 px-8 rounded-[4px] hover:border-amber hover:text-amber transition-colors inline-block uppercase cursor-none">
              SEE THE WORK ↓
            </a>
          </div>

          <div className="hero-anim mt-10 font-mono text-[10px] text-white/50 tracking-[0.2em] flex flex-wrap gap-x-6 gap-y-2">
            <span>✦ 5.0 GOOGLE · 184 REVIEWS</span>
            <span>✦ LICENSED & INSURED</span>
            <span>✦ WORLDWIDE AVAILABILITY</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-80">
          <div className="w-[1px] h-12 bg-gradient-to-b from-amber to-transparent"></div>
          <div className="w-2 h-2 border-r border-b border-amber rotate-45 -mt-2"></div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-section bg-earth-mid border-y border-amber/15 py-6 sm:py-10 z-20 relative">
        <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-y-8 divide-x divide-transparent lg:divide-amber/30 text-center">
          <div className="flex flex-col items-center">
            <div className="font-display font-extrabold text-[42px] text-white"><span className="stat-num" data-val="180">0</span>+</div>
            <div className="font-mono text-[10px] text-white-muted tracking-[0.2em]">SHOOTS COMPLETED</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="font-display font-extrabold text-[42px] text-white"><span className="stat-num" data-val="40">0</span>+</div>
            <div className="font-mono text-[10px] text-white-muted tracking-[0.2em]">COUNTRIES VISITED</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="font-display font-extrabold text-[42px] text-white"><span className="stat-num" data-val="12">0</span></div>
            <div className="font-mono text-[10px] text-white-muted tracking-[0.2em]">YEARS IN THE FIELD</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="font-display font-extrabold text-[42px] text-amber">5.0 ★</div>
            <div className="font-mono text-[10px] text-white-muted tracking-[0.2em]">GOOGLE RATING</div>
          </div>
        </div>
      </section>

      {/* PANORAMIC 1 */}
      <section className="pano-section relative w-full h-[45vh] lg:h-[65vh] overflow-hidden">
        <img src="/images/pano-1.jpg" alt="Ocean and Surf" className="pano-bg absolute inset-0 w-full h-[calc(100%+80px)] object-cover object-center img-hover-effect" />
        <div className="absolute inset-0 bg-[#1c1a1733]"></div>
        <div className="pano-text absolute bottom-12 left-6 lg:left-16 opacity-0">
          <h2 className="font-display font-black text-[56px] lg:text-[72px] text-white leading-none">OCEAN <span className="text-amber">& SURF</span></h2>
        </div>
      </section>

      {/* PANORAMIC 2 */}
      <section className="pano-section relative w-full h-[45vh] lg:h-[65vh] overflow-hidden">
        <img src="/images/pano-2.jpg" alt="Forest and Wild" className="pano-bg absolute inset-0 w-full h-[calc(100%+80px)] object-cover object-center img-hover-effect" />
        <div className="absolute inset-0 bg-[#1c1a1733]"></div>
        <div className="pano-text absolute bottom-12 right-6 lg:right-16 text-right opacity-0">
          <h2 className="font-display font-black text-[56px] lg:text-[72px] text-white leading-none">FOREST <span className="text-amber">& WILD</span></h2>
        </div>
      </section>

      {/* PORTFOLIO GRID - THE WORK */}
      <section id="work" className="portfolio-section bg-earth clip-diagonal-top -mt-8 pt-32 pb-24 px-2 sm:px-4 z-20 relative">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-16 pl-2 lg:pl-12">
            <p className="font-mono text-[11px] text-amber tracking-[0.4em] uppercase mb-4">THE WORK</p>
            <h2 className="font-display font-black text-[64px] lg:text-[84px] text-white leading-[0.9] uppercase">
              Raw. Real.<br/>Unfiltered.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-12 gap-1 lg:gap-1 mt-8">
            {/* Image 1: tall portrait */}
            <div className="img-container relative overflow-hidden col-span-2 lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:h-[600px] cursor-none">
              <img src="/images/gallery-1.jpg" alt="Climbing" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
              <p className="absolute bottom-6 left-6 font-mono text-[10px] text-amber tracking-[0.2em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10">CLIMBING</p>
            </div>
            
            {/* Image 2: wide landscape */}
            <div className="img-container relative overflow-hidden col-span-2 lg:col-span-7 aspect-video lg:aspect-auto lg:h-[600px] cursor-none">
              <img src="/images/gallery-2.jpg" alt="MTB" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
              <p className="absolute bottom-6 left-6 font-mono text-[10px] text-amber tracking-[0.2em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10">MTB</p>
            </div>

            {/* Image 3: wide */}
            <div className="img-container relative overflow-hidden col-span-2 lg:col-span-6 aspect-video lg:aspect-auto lg:h-[400px] cursor-none">
              <img src="/images/gallery-3.jpg" alt="Wildlife" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
              <p className="absolute bottom-6 left-6 font-mono text-[10px] text-amber tracking-[0.2em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10">WILDLIFE</p>
            </div>

            {/* Image 4: square */}
            <div className="img-container relative overflow-hidden col-span-1 lg:col-span-3 aspect-square lg:aspect-auto lg:h-[400px] cursor-none">
              <img src="/images/gallery-4.jpg" alt="Kayak" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
            </div>

            {/* Image 5: square */}
            <div className="img-container relative overflow-hidden col-span-1 lg:col-span-3 aspect-square lg:aspect-auto lg:h-[400px] cursor-none">
              <img src="/images/gallery-5.jpg" alt="Astro" className="w-full h-full object-cover object-left img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
            </div>

            {/* Image 6: full strip */}
            <div className="img-container relative overflow-hidden col-span-2 lg:col-span-12 h-[200px] lg:h-[280px] cursor-none">
              <img src="/images/gallery-6.jpg" alt="Wolves" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="img-overlay-amber absolute inset-0 bg-amber/10 opacity-0 transition-opacity duration-500"></div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a href="#" className="font-mono text-[11px] text-amber tracking-[0.2em] hover:text-white transition-colors">VIEW FULL PORTFOLIO →</a>
          </div>
        </div>
      </section>

      {/* SERVICES & PRICING */}
      <section id="services" className="bg-earth-mid clip-diagonal-both -mt-16 pt-32 pb-32 px-6 z-30 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 text-center">
            <p className="font-mono text-[11px] text-amber tracking-[0.4em] uppercase mb-4">THE MISSIONS</p>
            <h2 className="font-display font-black text-[64px] lg:text-[80px] text-white leading-none uppercase">
              Pick Your Adventure.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Card 1 */}
            <div className="bg-earth border border-amber/20 rounded-[4px] p-8 lg:p-10 text-left">
              <p className="font-mono text-[10px] text-amber tracking-[0.3em] uppercase mb-6">FIELD SESSION</p>
              <Mountain className="text-amber mb-6" size={32} strokeWidth={1.5} />
              <div className="font-display font-extrabold text-[44px] text-white leading-none mb-6">From $900</div>
              <div className="h-[1px] w-full bg-amber/20 mb-6"></div>
              <ul className="space-y-4 mb-10">
                {['Half-Day Shoot (4 Hours)', '1 Location · 1 Activity', '60 Edited High-Res Images', 'Online Delivery Gallery', 'Personal Use License'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-[14px] text-white-muted font-light"><span className="text-amber">→</span>{item}</li>
                ))}
              </ul>
              <a href="#contact" className="block w-full text-center border border-amber/40 text-amber font-sans font-bold text-[11px] tracking-[0.2em] py-4 rounded-[4px] hover:bg-amber hover:text-earth transition-colors cursor-none">INQUIRE</a>
            </div>

            {/* Card 2 - Featured */}
            <div className="bg-earth border border-amber rounded-[4px] p-8 lg:p-12 text-left transform lg:scale-105 relative shadow-[0_0_40px_rgba(232,134,26,0.05)]">
              <div className="absolute top-0 right-0 bg-amber/10 border-l border-b border-amber px-4 py-2 font-mono text-[9px] text-amber tracking-[0.2em]">MOST POPULAR</div>
              <p className="font-mono text-[10px] text-amber tracking-[0.3em] uppercase mb-6">EXPEDITION SHOOT</p>
              <Compass className="text-amber mb-6" size={32} strokeWidth={1.5} />
              <div className="font-display font-extrabold text-[44px] text-white leading-none mb-6">From $2,200</div>
              <div className="h-[1px] w-full bg-amber/20 mb-6"></div>
              <ul className="space-y-4 mb-12">
                {['Full Day (8 Hours)', 'Multiple Locations & Activities', '120 Edited High-Res Images', 'Drone Aerial Footage Included', 'Commercial Usage License', 'Social Media Ready Exports'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-[14px] text-white-muted font-light"><span className="text-amber shadow-[0_0_10px_rgba(232,134,26,0.5)]">→</span>{item}</li>
                ))}
              </ul>
              <a href="#contact" className="block w-full text-center bg-amber text-earth font-sans font-bold text-[11px] tracking-[0.2em] py-4 rounded-[4px] hover:bg-amber-light transition-colors cursor-none">INQUIRE</a>
            </div>

            {/* Card 3 */}
            <div className="bg-earth border border-amber/20 rounded-[4px] p-8 lg:p-10 text-left">
              <p className="font-mono text-[10px] text-amber tracking-[0.3em] uppercase mb-6">BRAND CAMPAIGN</p>
              <Camera className="text-amber mb-6" size={32} strokeWidth={1.5} />
              <div className="font-display font-extrabold text-[44px] text-white leading-none mb-6">From $4,500</div>
              <div className="h-[1px] w-full bg-amber/20 mb-6"></div>
              <ul className="space-y-4 mb-10">
                {['Multi-Day Production', 'Creative Direction Included', 'Unlimited Locations', '200+ Edited Images + Video BTS', 'Full Exclusive Commercial Rights', 'Priority Turnaround (5 Days)'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-[14px] text-white-muted font-light"><span className="text-amber">→</span>{item}</li>
                ))}
              </ul>
              <a href="#contact" className="block w-full text-center border border-amber/40 text-amber font-sans font-bold text-[11px] tracking-[0.2em] py-4 rounded-[4px] hover:bg-amber hover:text-earth transition-colors cursor-none">INQUIRE</a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT KAI */}
      <section id="about" className="about-section bg-earth clip-diagonal-top -mt-16 pt-32 pb-24 z-40 relative">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
          <div className="about-text lg:col-span-7 px-6 lg:pl-16 lg:pr-24 lg:py-20 flex flex-col justify-center">
            <p className="font-mono text-[10px] text-amber tracking-[0.35em] uppercase mb-6">KAI DRENNAN · DENVER, CO</p>
            <h2 className="font-sans font-extrabold text-[36px] lg:text-[46px] text-white leading-[1.1] mb-8">
              I go where most photographers won't.
            </h2>
            <div className="w-[56px] h-[2px] bg-amber mb-8"></div>
            <p className="font-sans font-light text-[15px] text-white-muted leading-[2.0] mb-8">
              12 years. 40+ countries. Glaciers, jungles, open oceans and everything in between. I specialize in capturing the moments that most people only dream about — the summit at 5AM, the wave nobody else paddled for, the wolf that held still for exactly 3 seconds. I work with athletes, outdoor brands and travel companies who need imagery that doesn't just show the adventure — it makes the viewer feel it.
            </p>
            <p className="font-mono text-[10px] text-amber/70 tracking-[0.1em] mb-10 uppercase">SHOOTING ON: Sony A1 · DJI Mavic 3 · Underwater Housing</p>
            <div>
              <a href="#" className="font-mono text-[11px] text-amber tracking-[0.1em] hover:text-white transition-colors cursor-none">READ FULL STORY →</a>
            </div>
          </div>
          
          <div className="about-img lg:col-span-5 h-[600px] lg:h-[800px] relative px-6 lg:px-0">
            <div className="w-full h-full relative overflow-hidden border border-amber/15">
              <img src="/images/kai.jpg" alt="Kai Drennan Photographer" className="w-full h-full object-cover img-hover-effect" loading="lazy" />
              <div className="absolute bottom-6 left-6 lg:-left-12 bg-earth/85 backdrop-blur border border-amber/20 p-5 z-10 w-[240px]">
                <div className="font-sans font-bold text-[14px] text-white mb-1">Kai Drennan</div>
                <div className="font-mono text-[10px] text-amber mb-3">Denver, CO</div>
                <div className="font-sans font-light text-[12px] text-white-muted">12 Years · 40+ Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-earth-mid clip-diagonal-top -mt-16 pt-32 pb-32 px-6 z-30 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20 pl-2 lg:pl-12">
            <p className="font-mono text-[11px] text-amber tracking-[0.4em] uppercase mb-4">FROM THE FIELD</p>
            <h2 className="font-display font-black text-[56px] lg:text-[76px] text-white leading-[0.9] uppercase">
              They were there.<br/>Now they remember.
            </h2>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {/* Testimonials */}
            {[
              {
                text: "Kai spent 3 days running trails with me through Colorado. The shots he delivered didn't just capture the race — they captured why I run. Every brand I work with now wants to know who shot them.",
                name: "Jake Morrison",
                title: "Pro Trail Runner · Salomon Ambassador"
              },
              {
                text: "We commissioned Kai for our spring campaign across 4 locations. He delivered 200+ images in 5 days, every single one campaign-ready. Our social engagement doubled the week we launched.",
                name: "Sarah Chen",
                title: "Marketing Director, Apex Outdoor Gear"
              },
              {
                text: "Kai spent two weeks in Yellowstone documenting our wolf reintroduction project. The images he produced are now being used in national fundraising campaigns. His patience and skill with wildlife is extraordinary.",
                name: "Dana Wills",
                title: "Wildlife Conservancy Director"
              }
            ].map((t, i) => (
              <div key={i} className="min-w-[85vw] lg:min-w-[400px] bg-earth border border-amber/15 rounded-[4px] p-10 relative snap-start">
                <span className="absolute -top-6 left-4 font-display font-black text-[140px] text-[#e8861a14] leading-none select-none">"</span>
                <p className="font-sans font-light text-[16px] text-white-muted leading-[1.9] mb-8 relative z-10">"{t.text}"</p>
                <div className="mt-auto">
                  <div className="font-sans font-bold text-[14px] text-white">{t.name}</div>
                  <div className="font-mono text-[10px] text-amber mt-1">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-2 h-2 rounded-full bg-amber"></div>
            <div className="w-2 h-2 rounded-full bg-amber/30"></div>
            <div className="w-2 h-2 rounded-full bg-amber/30"></div>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="contact" className="bg-earth clip-diagonal-top -mt-16 pt-32 pb-32 z-40 relative">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 px-6 lg:px-16">
          <div>
            <p className="font-mono text-[10px] text-amber tracking-[0.4em] uppercase mb-6">START YOUR MISSION</p>
            <h2 className="font-sans font-extrabold text-[46px] text-white leading-[1.1] mb-8">
              Let's get out there.
            </h2>
            <div className="w-[56px] h-[2px] bg-amber mb-8"></div>
            <p className="font-sans font-light text-[15px] text-white-muted leading-[1.9] mb-12 max-w-[500px]">
              Whether you're an athlete ready to document your next objective, a brand launching a campaign, or a travel company that needs imagery that sells the destination — reach out. I respond within 24 hours.
            </p>
            <div className="flex flex-col gap-4 font-sans font-light text-[13px] text-white-muted mb-12">
              <a href="mailto:shoot@wilderlens.com" className="hover:text-white transition-colors">shoot@wilderlens.com</a>
              <a href="tel:7203884200" className="hover:text-white transition-colors">(720) 388-4200</a>
              <a href="#" className="hover:text-white transition-colors">@wilder.lens</a>
            </div>
            <p className="font-mono text-[10px] text-amber uppercase">I respond to all inquiries within 24 hours.</p>
          </div>

          <div>
            <form className="flex flex-col gap-8" onSubmit={(e) => { e.preventDefault(); alert("Mission received. I'll be in touch within 24 hours."); }}>
              <input type="text" placeholder="Your Name" required className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              <input type="email" placeholder="Email Address" required className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              
              <select className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white-muted focus:outline-none focus:border-amber transition-colors appearance-none cursor-pointer">
                <option value="" disabled selected hidden>Project Type</option>
                <option value="field" className="text-earth">Field Session</option>
                <option value="expedition" className="text-earth">Expedition Shoot</option>
                <option value="campaign" className="text-earth">Brand Campaign</option>
                <option value="personal" className="text-earth">Personal Adventure</option>
                <option value="not_sure" className="text-earth">Not Sure Yet</option>
              </select>
              
              <input type="text" placeholder="Location / Destination (Where do you want to shoot?)" className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              <input type="text" placeholder="Preferred Date / Window" className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              <input type="text" placeholder="Activity or Subject (Climbing, surfing, wildlife, etc.)" required className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors" />
              
              <textarea placeholder="Project Description (Tell me about your vision, goals and timeline)" rows="4" className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white placeholder:text-white-muted focus:outline-none focus:border-amber transition-colors resize-none"></textarea>
              
              <select className="w-full bg-transparent border-b border-amber/20 pb-4 font-sans font-light text-[15px] text-white-muted focus:outline-none focus:border-amber transition-colors appearance-none cursor-pointer">
                <option value="" disabled selected hidden>How did you find me?</option>
                <option value="google" className="text-earth">Google</option>
                <option value="instagram" className="text-earth">Instagram</option>
                <option value="referral" className="text-earth">Referral</option>
                <option value="rei" className="text-earth">REI/Outdoor Community</option>
                <option value="other" className="text-earth">Other</option>
              </select>

              <button type="submit" className="w-full h-14 bg-amber text-earth font-sans font-bold text-[12px] tracking-[0.3em] rounded-[4px] hover:bg-amber-light transition-colors mt-4 cursor-none">
                SEND MISSION BRIEF →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0e0c0a] border-t border-amber/15 py-16 relative z-40">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center">
          <div className="flex flex-col items-center gap-1 mb-6">
            <span className="font-display font-black text-[56px] text-white tracking-widest leading-none">WILDER</span>
            <span className="font-mono text-[11px] text-amber tracking-[0.5em]">LENS</span>
          </div>
          
          <div className="w-[56px] h-[2px] bg-amber mb-6"></div>
          
          <p className="font-sans font-light text-[16px] text-white-muted italic mb-10">The wild, captured.</p>
          
          <div className="flex gap-8 mb-10">
            {['Work', 'Services', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="font-mono text-[10px] text-white-muted hover:text-amber uppercase tracking-[0.2em] transition-colors relative cursor-none">
                {item}
              </a>
            ))}
          </div>

          <div className="font-mono text-[10px] text-white/20 mb-3">
            © {new Date().getFullYear()} WILDER LENS · DENVER, CO · shoot@wilderlens.com
          </div>
          <div className="font-mono text-[9px] text-white/15 italic">
            This is a demo page created for portfolio purposes.
          </div>
        </div>
      </footer>

      {/* MOBILE CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 transform translate-y-full transition-transform" id="mobile-cta">
        <a href="#contact" className="flex items-center justify-center w-full h-[52px] bg-amber text-earth font-sans font-bold text-[12px] tracking-[0.2em]">
          BOOK KAI — shoot@wilderlens.com
        </a>
      </div>
    </div>
  );
}

// Add simple scroll listener for Mobile CTA
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    const cta = document.getElementById('mobile-cta');
    if (cta) {
      if (window.scrollY > window.innerHeight) {
        cta.classList.remove('translate-y-full');
      } else {
        cta.classList.add('translate-y-full');
      }
    }
  });
}

export default App;
