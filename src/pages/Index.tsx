import { useNavigate, createSearchParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import morelLogo from "@/assets/morel-logo.png";
import { trackChatButtonClick, trackChatButtonHover, trackPageView } from "@/lib/tracking";
import vemanaImg from "@/assets/philosophers/vemana.png";
import kabirImg from "@/assets/philosophers/kabir.png";
import kalidasaImg from "@/assets/philosophers/kalidasa.png";
import varahamihiraImg from "@/assets/philosophers/varahamihira.png";
import chanakyaImg from "@/assets/philosophers/chanakya.png";
import gitaImg from "@/assets/philosophers/gita.png";
import nannayaImg from "@/assets/philosophers/nannaya.png";
import tikkanaImg from "@/assets/philosophers/tikkana.png";
import buddhaImg from "@/assets/philosophers/buddha.png";
import vivekanandaImg from "@/assets/philosophers/vivekananda.png";

const painPoints = [
  { stat: "61%", text: "of working adults report feeling overwhelmed by everyday decisions" },
  { stat: "67%", text: "say they go through most days without a strong sense of meaning" },
  { stat: "82%", text: "wish they had someone older and wiser to talk to when life feels heavy" },
];

const useCases = [
  "I feel stuck in my career. How do I find clarity?",
  "How do I deal with a difficult relationship?",
  "I'm overwhelmed with choices. Help me decide.",
  "How can I find inner peace amidst chaos?",
  "I feel lost and don't know my purpose.",
  "How do I let go of anger and resentment?",
];

const philosophers = [
  { name: "Buddha", avatar: buddhaImg },
  { name: "Vivekananda", avatar: vivekanandaImg },
  { name: "Vemana", avatar: vemanaImg },
  { name: "Kabir Das", avatar: kabirImg },
  { name: "Kalidasa", avatar: kalidasaImg },
  { name: "Varahamihira", avatar: varahamihiraImg },
  { name: "Chanakya", avatar: chanakyaImg },
  { name: "Gita", avatar: gitaImg },
  { name: "Nannaya", avatar: nannayaImg },
  { name: "Tikkana", avatar: tikkanaImg },
];

// Filler circles - smaller, never highlighted, indicate "many more"
// Colors: soft pastels - amber, rose, sky, emerald, violet, orange
const fillerCircles = [
  // Outer edges
  { x: 5, y: 12, size: 0.28, color: 'hsl(38 70% 60% / 0.4)' },
  { x: 95, y: 10, size: 0.22, color: 'hsl(340 60% 65% / 0.35)' },
  { x: 2, y: 65, size: 0.18, color: 'hsl(200 70% 60% / 0.4)' },
  { x: 98, y: 42, size: 0.24, color: 'hsl(150 50% 55% / 0.35)' },
  { x: 8, y: 35, size: 0.2, color: 'hsl(270 50% 65% / 0.4)' },
  { x: 92, y: 92, size: 0.22, color: 'hsl(25 70% 60% / 0.35)' },
  { x: 5, y: 92, size: 0.16, color: 'hsl(38 65% 58% / 0.4)' },
  { x: 75, y: 8, size: 0.18, color: 'hsl(180 50% 55% / 0.35)' },
  // Fill gaps
  { x: 35, y: 32, size: 0.22, color: 'hsl(340 55% 62% / 0.35)' },
  { x: 65, y: 45, size: 0.2, color: 'hsl(45 70% 60% / 0.4)' },
  { x: 38, y: 58, size: 0.18, color: 'hsl(200 60% 58% / 0.35)' },
  { x: 78, y: 68, size: 0.16, color: 'hsl(150 55% 52% / 0.4)' },
  { x: 18, y: 62, size: 0.2, color: 'hsl(280 45% 62% / 0.35)' },
  { x: 52, y: 92, size: 0.24, color: 'hsl(20 65% 58% / 0.4)' },
  { x: 88, y: 18, size: 0.16, color: 'hsl(38 60% 55% / 0.35)' },
  { x: 62, y: 18, size: 0.14, color: 'hsl(350 55% 60% / 0.4)' },
  { x: 32, y: 92, size: 0.18, color: 'hsl(190 55% 55% / 0.35)' },
  { x: 72, y: 88, size: 0.14, color: 'hsl(160 50% 50% / 0.4)' },
  { x: 45, y: 28, size: 0.16, color: 'hsl(260 50% 60% / 0.35)' },
  { x: 22, y: 42, size: 0.14, color: 'hsl(30 60% 55% / 0.4)' },
  { x: 68, y: 58, size: 0.12, color: 'hsl(38 65% 58% / 0.35)' },
  { x: 92, y: 62, size: 0.18, color: 'hsl(320 50% 60% / 0.4)' },
  { x: 8, y: 78, size: 0.14, color: 'hsl(210 55% 58% / 0.35)' },
  { x: 48, y: 82, size: 0.12, color: 'hsl(140 50% 52% / 0.4)' },
];

const Index = () => {
  const navigate = useNavigate();
  const [visiblePoints, setVisiblePoints] = useState<number[]>([]);
  const [activePhilosopher, setActivePhilosopher] = useState(0);
  const pointRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Track page view on mount
  useEffect(() => {
    trackPageView('homepage');
  }, []);

  // Cycle through philosophers every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhilosopher((prev) => (prev + 1) % philosophers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisiblePoints((prev) => 
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
    );

    pointRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Subtle warm glow in center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl animate-breathe" />
      </div>

      <header className="relative z-10 w-full px-4 md:px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <img src={morelLogo} alt="Moral.guru" className="w-8 h-8" />
            <span className="font-heading text-2xl md:text-3xl text-foreground tracking-wide">
              Moral.guru
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 md:px-6 py-8 md:py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight animate-fade-in">
            Ancient wisdom for
            <span className="block mt-2 text-primary/90">modern hearts</span>
          </h1>

          {/* Subtle divider */}
          <div className="my-8 md:my-10 flex items-center justify-center gap-4 animate-fade-in-delay">
            <span className="w-12 h-px bg-border" />
            <span className="text-muted-foreground text-sm">~</span>
            <span className="w-12 h-px bg-border" />
          </div>

          {/* Description */}
          <p className="font-body text-muted-foreground text-sm md:text-base leading-relaxed max-w-md mx-auto animate-fade-in-delay">
            Your AI companion that applies timeless wisdom<br />
            from ancient philosophers to guide you through<br />
            the challenges of modern life.
          </p>

          {/* CTA - below hero */}
          <button
            onClick={() => {
              trackChatButtonClick();
              navigate("/chat");
            }}
            onMouseEnter={() => trackChatButtonHover()}
            className="mt-10 group relative animate-fade-in-delay-2 border-2 border-foreground px-6 py-3 rounded-lg transition-all duration-300 hover:bg-foreground hover:text-background"
          >
            <span className="font-body text-foreground text-base md:text-lg tracking-wide group-hover:text-background transition-colors duration-300">
              chat now
            </span>
          </button>
        </div>

        {/* Philosophers honeycomb section - Apple Watch style */}
        <div className="w-full mt-12 md:mt-16 flex justify-center">
          <div className="relative w-[340px] h-[280px] md:w-[480px] md:h-[340px]">
            {/* Filler circles - small pleasant colored circles */}
            {fillerCircles.map((filler, index) => (
              <div
                key={`filler-${index}`}
                className="absolute rounded-full"
                style={{
                  left: `${filler.x}%`,
                  top: `${filler.y}%`,
                  width: `${filler.size * 48}px`,
                  height: `${filler.size * 48}px`,
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: filler.color,
                }}
              />
            ))}
            
            {/* Main philosopher circles */}
            {philosophers.map((philosopher, index) => {
              const isActive = index === activePhilosopher;
              
              // Asymmetric honeycomb positions with varied sizes
              const positions = [
                { x: 48, y: 42, size: 1 },      // Buddha - center-ish
                { x: 72, y: 28, size: 0.85 },   // Vivekananda
                { x: 25, y: 22, size: 0.7 },    // Vemana
                { x: 82, y: 55, size: 0.6 },    // Kabir
                { x: 15, y: 48, size: 0.65 },   // Kalidasa
                { x: 58, y: 72, size: 0.55 },   // Varahamihira
                { x: 28, y: 75, size: 0.5 },    // Chanakya
                { x: 85, y: 78, size: 0.45 },   // Gita
                { x: 42, y: 12, size: 0.48 },   // Nannaya
                { x: 12, y: 88, size: 0.42 },   // Tikkana
              ];
              
              const pos = positions[index];
              const baseSize = pos.size;
              
              return (
                <div
                  key={philosopher.name}
                  className="absolute flex flex-col items-center will-change-transform"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: `translate(-50%, -50%) scale(${isActive ? 1.35 : baseSize})`,
                    opacity: isActive ? 1 : 0.35 + (baseSize * 0.35),
                    zIndex: isActive ? 10 : Math.round(baseSize * 5),
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease-out',
                  }}
                >
                  <div 
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden transition-shadow duration-500 ${
                      isActive ? 'shadow-xl shadow-primary/40 ring-2 ring-primary/60' : ''
                    }`}
                  >
                    <img 
                      src={philosopher.avatar} 
                      alt={philosopher.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span 
                    className={`font-body text-[10px] md:text-xs mt-1 whitespace-nowrap transition-opacity duration-500 ${
                      isActive ? 'opacity-100 text-foreground' : 'opacity-0'
                    }`}
                  >
                    {philosopher.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pain points - 3 column grid */}
        <div className="w-full mt-8 md:mt-16 py-8 md:py-16 relative">
          {/* Dotted background with fade to bottom */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, hsl(var(--muted-foreground)) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 100%)'
            }}
          />
          <div className="max-w-4xl mx-auto px-2 md:px-12">
            <p className="font-body text-muted-foreground/50 text-xs uppercase tracking-widest text-center mb-6 md:mb-10 relative z-10">
              Why this matters
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 relative z-10">
              {painPoints.map((point, index) => (
                <div
                  key={point.text}
                  ref={(el) => (pointRefs.current[index] = el)}
                  data-index={index}
                  className={`
                    transition-all duration-700 ease-out
                    ${visiblePoints.includes(index) 
                      ? "opacity-100 translate-y-0" 
                      : "opacity-0 translate-y-8"
                    }
                  `}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="font-body p-3 md:p-6 md:aspect-square flex flex-col items-center justify-center text-center">
                    <span className="text-primary text-3xl md:text-5xl font-light">{point.stat}</span>
                    <p className="text-foreground/70 text-xs md:text-base mt-2 md:mt-3">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Use cases section */}
        <div className="w-full mt-12 md:mt-16">
          <div className="max-w-4xl mx-auto px-2 md:px-12">
            <p className="font-body text-muted-foreground/50 text-xs uppercase tracking-widest text-center mb-6 md:mb-8">
              Ask the Guru
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {useCases.map((question) => (
                <button
                  key={question}
                  onClick={() => {
                    navigate({
                      pathname: "/chat",
                      search: createSearchParams({ q: question }).toString(),
                    });
                  }}
                  className="group text-left px-4 py-3 rounded-xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
                >
                  <span className="font-body text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                    "{question}"
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-[hsl(var(--footer-bg))] text-foreground px-4 md:px-6 py-10 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img src={morelLogo} alt="Moral.guru" className="w-6 h-6" />
              <span className="font-heading text-xl md:text-2xl tracking-wide">Moral.guru</span>
            </div>
            
            {/* Features */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-muted-foreground text-sm font-body">
              <span>Free to use</span>
              <span className="hidden md:block">•</span>
              <span>No data storage</span>
              <span className="hidden md:block">•</span>
              <span>No tracking</span>
              <span className="hidden md:block">•</span>
              <span>Open wisdom</span>
            </div>
            
            {/* Contact & Copyright */}
            <div className="flex flex-col items-center gap-3 mt-4 pt-6 border-t border-border w-full">
              <a 
                href="mailto:admin@findzo.ai" 
                className="font-body text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                admin@findzo.ai
              </a>
              <p className="font-body text-muted-foreground/60 text-xs">
                © 2025 Moral.guru. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;