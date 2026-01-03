import { useState, useEffect } from "react";

const scenarios = [
  "Feeling lost and lacking motivation",
  "Working hard but getting no recognition",
  "Burned out and struggling with stress",
];

const FlipChar = ({ 
  char, 
  delay, 
  isFlipping 
}: { 
  char: string; 
  delay: number; 
  isFlipping: boolean;
}) => {
  return (
    <span
      className="inline-block relative h-6 md:h-8"
      style={{ 
        width: char === " " ? "0.35em" : "auto",
        perspective: "100px",
      }}
    >
      <span
        className="inline-block transition-transform duration-300 ease-in-out origin-bottom"
        style={{
          transform: isFlipping ? "rotateX(90deg)" : "rotateX(0deg)",
          transitionDelay: `${delay}ms`,
          backfaceVisibility: "hidden",
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    </span>
  );
};

const FlipText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(scenarios[0]);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipping(true);
      
      // Wait for flip out animation
      setTimeout(() => {
        const nextIndex = (currentIndex + 1) % scenarios.length;
        setCurrentIndex(nextIndex);
        setDisplayText(scenarios[nextIndex]);
        setIsFlipping(false);
      }, 600);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const chars = displayText.split("");
  const maxDelay = 15; // ms delay between each character

  return (
    <div className="min-h-8 md:min-h-10 overflow-hidden relative flex justify-center">
      <div
        className="font-body text-primary/80 text-sm md:text-lg tracking-wide flex flex-wrap justify-center"
        style={{
          fontFamily: "'Cutive Mono', monospace",
        }}
      >
        <span className="mr-1">"</span>
        {chars.map((char, index) => (
          <FlipChar
            key={`${currentIndex}-${index}`}
            char={char}
            delay={index * maxDelay}
            isFlipping={isFlipping}
          />
        ))}
        <span className="ml-1">"</span>
      </div>
    </div>
  );
};

export default FlipText;
