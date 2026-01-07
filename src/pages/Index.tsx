import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import tejoLogo from "@/assets/tejo-logo.png";
import { trackChatButtonClick, trackChatButtonHover, trackPageView } from "@/lib/tracking";
import WaitlistModal from "@/components/WaitlistModal";
import { MessageCircle, Lock, Calendar, UserCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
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
import FlipText from "@/components/FlipText";

const painPoints = [
  { stat: "61%", text: "of working adults report feeling overwhelmed by everyday decisions" },
  { stat: "67%", text: "say they go through most days without a strong sense of meaning" },
  { stat: "82%", text: "wish they had someone older and wiser to talk to when life feels heavy" },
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
  const [headerVisible, setHeaderVisible] = useState(true);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [isSubmittingWaitlist, setIsSubmittingWaitlist] = useState(false);
  const lastScrollY = useRef(0);
  const pointRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleWaitlistSubmit = async () => {
    if (!waitlistEmail.trim() || !waitlistEmail.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    
    setIsSubmittingWaitlist(true);
    try {
      const response = await fetch("https://nriroots-production.up.railway.app/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: waitlistEmail.trim() }),
      });
      
      if (!response.ok) throw new Error("Failed to join waitlist");
      
      toast.success("You're on the waitlist! We'll be in touch soon.");
      setWaitlistEmail("");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingWaitlist(false);
    }
  };

  // Track page view on mount
  useEffect(() => {
    trackPageView('homepage');
  }, []);

  // Show/hide header on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY.current;
      
      // Show header when scrolling up or at top
      if (isScrollingUp || currentScrollY < 50) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHeaderVisible(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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

      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-6 md:px-8 py-8 md:py-10 bg-background/80 backdrop-blur-md transition-transform duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={tejoLogo} alt="Tejo" className="w-8 h-8" />
              <span className="font-heading text-2xl md:text-3xl text-foreground tracking-wide">
                Tejo
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/flashes")}
                className="font-body text-sm md:text-base px-3 py-2 text-muted-foreground hover:text-foreground transition-colors relative overflow-hidden group"
              >
                <span className="relative z-10">Flashes</span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-x-full animate-shimmer-once" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse-fade" />
              </button>
              <button
                onClick={() => {
                  trackChatButtonClick();
                  navigate("/chat");
                }}
                onMouseEnter={() => trackChatButtonHover()}
                className="font-body text-sm md:text-base px-4 py-2 bg-[hsl(142,45%,25%)] text-white hover:bg-[hsl(142,45%,20%)] transition-colors flex items-center gap-2 rounded-lg"
              >
                <Send className="w-4 h-4" />
                Chat
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-24 md:h-28" />

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 md:px-6 py-8 md:py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight animate-fade-in">
            Sacred Teachings
            <span className="block mt-1">From Ancient Gurus</span>
            <span className="block mt-1 text-primary/90">for Modern Lifestyle</span>
          </h1>

          {/* Spacer */}
          <div className="my-8 md:my-10" />

          {/* Description */}
          <p className="font-body text-muted-foreground text-sm md:text-base leading-relaxed max-w-xs md:max-w-md mx-auto px-4 md:px-0 animate-fade-in-delay">
            Your AI companion that applies timeless wisdom from ancient philosophers to guide you through the challenges of modern life.
          </p>

          {/* Flip text animation for use cases */}
          <div className="mt-8 flex justify-center animate-fade-in-delay-2">
            <FlipText />
          </div>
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

        {/* Join Waitlist Section */}
        <div className="w-full mt-8 md:mt-16 py-8 md:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
              Join the Waitlist
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mb-8">
              Get early access to the full Tejo experience
            </p>

            {/* Features grid */}
            <div className="flex flex-col gap-3 mb-8 max-w-sm mx-auto">
              {[
                {
                  icon: MessageCircle,
                  title: "Unlimited Conversations",
                  description: "Chat as much as you need, without limits"
                },
                {
                  icon: Lock,
                  title: "Completely Private",
                  description: "Your conversations are encrypted and secure"
                },
                {
                  icon: UserCircle,
                  title: "Tailored Life Coach",
                  description: "Personalized guidance based on your journey"
                },
                {
                  icon: Calendar,
                  title: "Calendar Integration",
                  description: "Sync with your schedule for mindful reminders"
                }
              ].map((feature) => (
                <div 
                  key={feature.title}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 text-left"
                >
                  <div className="p-1.5 bg-primary/10 rounded-md flex-shrink-0">
                    <feature.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-3 max-w-sm mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                className="bg-background w-full"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleWaitlistSubmit();
                  }
                }}
              />
              <Button 
                onClick={handleWaitlistSubmit}
                disabled={isSubmittingWaitlist}
                className="w-full"
              >
                {isSubmittingWaitlist ? "Joining..." : "Join the Waitlist"}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              We'll notify you when your spot is ready
            </p>
          </div>
        </div>
      </main>

      {/* Waitlist Modal */}
      <WaitlistModal 
        isOpen={showWaitlistModal} 
        onClose={() => setShowWaitlistModal(false)} 
      />

      {/* Pain points - 3 column grid */}
      <section className="relative z-10 w-full px-4 md:px-6 py-16 md:py-20">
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
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-[hsl(var(--footer-bg))] text-foreground px-4 md:px-6 py-10 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img src={tejoLogo} alt="Tejo" className="w-8 h-8" />
              <span className="font-heading text-xl md:text-2xl tracking-wide">Tejo</span>
            </div>
            
            {/* Navigation links */}
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={() => navigate("/chat")}
                className="font-body text-sm md:text-base px-4 py-2 bg-[hsl(142,45%,25%)] text-white hover:bg-[hsl(142,45%,20%)] transition-colors flex items-center gap-2 rounded-lg"
              >
                <Send className="w-4 h-4" />
                Chat
              </button>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate("/about")}
                  className="font-body text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </button>
                <span className="text-muted-foreground/40">|</span>
                <button
                  onClick={() => navigate("/flashes")}
                  className="font-body text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors"
                >
                  Flashes
                </button>
              </div>
            </div>
            
            {/* Tagline */}
            <p className="text-muted-foreground text-sm font-body">
              Ancient Wisdom, Modern Lives.
            </p>
            
            {/* Copyright */}
            <div className="mt-4 pt-6 border-t border-border w-full text-center">
              <p className="font-body text-muted-foreground/60 text-xs">
                © 2025 Tejo. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;