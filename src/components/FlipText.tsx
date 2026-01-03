import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";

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
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        // Pause at end of typing
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      // Clear and move to next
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
      className="cursor-pointer group transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-4 md:p-5 max-w-md mx-auto shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
            <MessageCircle className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-h-[3rem] flex items-center">
            <p 
              className="font-body text-foreground/80 text-sm md:text-base"
              style={{ fontFamily: "'Cutive Mono', monospace" }}
            >
              {displayText}
              <span className="inline-block w-0.5 h-4 bg-primary/60 ml-0.5 animate-pulse" />
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center group-hover:text-primary/70 transition-colors">
          Click to start chatting →
        </p>
      </div>
    </div>
  );
};

export default FlipText;
