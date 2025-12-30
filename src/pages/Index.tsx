import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const painPoints = [
  { text: "ashamed", align: "left" },
  { text: "stuck", align: "right" },
  { text: "scared", align: "left" },
  { text: "doubting your worth at 2am", align: "right" },
];

const Index = () => {
  const navigate = useNavigate();
  const [visiblePoints, setVisiblePoints] = useState<number[]>([]);
  const pointRefs = useRef<(HTMLDivElement | null)[]>([]);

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

      {/* Header */}
      <header className="relative z-10 w-full px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="font-heading text-xl text-foreground tracking-wide">
            morel.guru
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-6 py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight animate-fade-in">
            Ancient wisdom for
            <span className="block mt-2 text-primary/90">modern hearts</span>
          </h1>

          {/* Subtle divider */}
          <div className="my-10 flex items-center justify-center gap-4 animate-fade-in-delay">
            <span className="w-12 h-px bg-border" />
            <span className="text-muted-foreground text-sm">~</span>
            <span className="w-12 h-px bg-border" />
          </div>

          {/* Description */}
          <p className="font-body text-muted-foreground text-sm md:text-base leading-relaxed max-w-md mx-auto animate-fade-in-delay">
            Not advice. Not motivation.<br />
            Just someone who has sat with the same heaviness,<br />
            centuries before you.
          </p>
        </div>

        {/* Pain points - zigzag layout with scroll animation */}
        <div className="w-full max-w-xl mx-auto mt-20 space-y-8 px-4">
          <p className="font-body text-muted-foreground/50 text-xs uppercase tracking-widest text-center mb-8">
            For when you feel
          </p>
          {painPoints.map((point, index) => (
            <div
              key={point.text}
              ref={(el) => (pointRefs.current[index] = el)}
              data-index={index}
              className={`
                flex transition-all duration-700 ease-out
                ${point.align === "left" ? "justify-start" : "justify-end"}
                ${visiblePoints.includes(index) 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-8"
                }
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <blockquote 
                className={`
                  font-body text-foreground/80 text-lg md:text-xl italic
                  px-6 py-4 border-l-2 border-primary/40 bg-card/20
                  max-w-xs md:max-w-sm
                  ${point.align === "right" ? "border-l-0 border-r-2 text-right" : ""}
                `}
              >
                "{point.text}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/chat")}
          className="mt-14 group relative animate-fade-in-delay-2"
        >
          <span className="font-body text-foreground/80 text-sm tracking-wide border-b border-primary/40 pb-1 transition-all duration-300 group-hover:text-primary group-hover:border-primary">
            sit with the elders
          </span>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/50 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            ↓
          </span>
        </button>

        {/* Poets attribution */}
        <div className="mt-20 animate-fade-in-delay-2">
          <p className="font-body text-muted-foreground/40 text-xs tracking-widest uppercase">
            Vemana · Kabir · Thikkanna · Nannayya
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full px-6 py-8 border-t border-border/30 mt-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <span className="font-body text-muted-foreground/50 text-xs">
              no data stored
            </span>
            <span className="hidden sm:block text-muted-foreground/30">·</span>
            <span className="font-body text-muted-foreground/50 text-xs">
              completely free
            </span>
            <span className="hidden sm:block text-muted-foreground/30">·</span>
            <span className="font-body text-muted-foreground/50 text-xs">
              just wisdom
            </span>
          </div>
          <a 
            href="mailto:admin@findzo.ai" 
            className="font-body text-muted-foreground/40 text-xs hover:text-primary/60 transition-colors"
          >
            admin@findzo.ai
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Index;
