import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Subtle warm glow in center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl animate-breathe" />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Main heading */}
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight animate-fade-in">
          When words from those who lived long
          <span className="block mt-2 text-primary/90">find you at 2am</span>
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
        <div className="mt-24 animate-fade-in-delay-2">
          <p className="font-body text-muted-foreground/40 text-xs tracking-widest uppercase">
            Vemana · Kabir · Thikkanna · Nannayya
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
