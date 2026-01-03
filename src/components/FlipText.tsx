import { useState, useEffect } from "react";

const scenarios = [
  "Feeling lost and lacking motivation",
  "Working hard but getting no recognition",
  "Burned out and struggling with stress",
];

const FlipText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(scenarios[0]);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipping(true);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
        setDisplayText(scenarios[(currentIndex + 1) % scenarios.length]);
        setIsFlipping(false);
      }, 400);
    }, 3500);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="h-8 md:h-10 overflow-hidden relative">
      <div
        className={`font-body text-primary/80 text-sm md:text-lg tracking-wide transition-all duration-400 ${
          isFlipping 
            ? "transform -translate-y-full opacity-0" 
            : "transform translate-y-0 opacity-100"
        }`}
        style={{
          fontFamily: "'Cutive Mono', monospace",
        }}
      >
        "{displayText}"
      </div>
    </div>
  );
};

export default FlipText;
