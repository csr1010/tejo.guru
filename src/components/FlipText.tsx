import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send } from "lucide-react";

const scenarios = [
  "Feeling lost and lacking motivation...",
  "Working hard but getting no recognition...",
  "Burned out and struggling with stress...",
];

const FlipText = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentScenario = scenarios[currentIndex];
    
    if (isTyping) {
      if (displayText.length < currentScenario.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentScenario.slice(0, displayText.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        setDisplayText("");
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
        setIsTyping(true);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [displayText, isTyping, currentIndex]);

  const handleClick = () => {
    navigate("/chat", { state: { initialMessage: scenarios[currentIndex].replace("...", "") } });
  };

  return (
    <div 
      onClick={handleClick}
      className="cursor-pointer group transition-all duration-300 hover:scale-[1.02] w-full max-w-md mx-auto px-2 md:px-0"
    >
      <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl px-3 py-3 md:px-5 md:py-4 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex items-center gap-3 md:gap-4 h-[68px] md:h-[56px]">
        <div className="flex-1 h-full flex items-center overflow-hidden">
          <p 
            className="font-body text-foreground/70 text-xs md:text-base leading-snug text-left"
            style={{ fontFamily: "'Cutive Mono', monospace" }}
          >
            {displayText}
            <span className="inline-block w-0.5 h-3 md:h-4 bg-primary/60 ml-0.5 animate-pulse align-middle" />
          </p>
        </div>
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
          <Send className="w-4 h-4 md:w-5 md:h-5 text-primary/70 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default FlipText;
