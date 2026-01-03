import { useState, useEffect, useMemo } from "react";

const scenarios = [
  "Feeling lost and lacking motivation",
  "Working hard but getting no recognition",
  "Burned out and struggling with stress",
];

const FlipChar = ({ 
  char,
  prevChar,
  isFlipping,
  duration,
}: { 
  char: string;
  prevChar: string;
  isFlipping: boolean;
  duration: number;
}) => {
  const displayChar = char === " " ? "\u00A0" : char;
  const displayPrevChar = prevChar === " " ? "\u00A0" : prevChar;
  
  return (
    <span
      className="inline-block relative"
      style={{ 
        width: "0.65em",
        height: "1.4em",
        perspective: "200px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      {/* Static bottom half - shows new char */}
      <span
        className="absolute inset-0 flex items-end justify-center overflow-hidden bg-primary/10 border-b border-primary/20"
        style={{ 
          clipPath: "inset(50% 0 0 0)",
          borderRadius: "0 0 2px 2px",
        }}
      >
        <span className="translate-y-[30%]">{displayChar}</span>
      </span>
      
      {/* Static top half - shows new char (revealed after flip) */}
      <span
        className="absolute inset-0 flex items-start justify-center overflow-hidden bg-primary/10"
        style={{ 
          clipPath: "inset(0 0 50% 0)",
          borderRadius: "2px 2px 0 0",
        }}
      >
        <span className="translate-y-[70%]">{displayChar}</span>
      </span>
      
      {/* Flipping top half - shows old char, flips down */}
      <span
        className="absolute inset-0 flex items-start justify-center overflow-hidden bg-primary/15"
        style={{ 
          clipPath: "inset(0 0 50% 0)",
          borderRadius: "2px 2px 0 0",
          transformOrigin: "50% 100%",
          transform: isFlipping ? "rotateX(-90deg)" : "rotateX(0deg)",
          transition: `transform ${duration}ms ease-in`,
          backfaceVisibility: "hidden",
        }}
      >
        <span className="translate-y-[70%]">{displayPrevChar}</span>
      </span>
      
      {/* Flipping bottom half - shows new char, flips from top */}
      <span
        className="absolute inset-0 flex items-end justify-center overflow-hidden bg-primary/15"
        style={{ 
          clipPath: "inset(50% 0 0 0)",
          borderRadius: "0 0 2px 2px",
          transformOrigin: "50% 0%",
          transform: isFlipping ? "rotateX(0deg)" : "rotateX(90deg)",
          transition: `transform ${duration}ms ease-out`,
          transitionDelay: `${duration * 0.5}ms`,
          backfaceVisibility: "hidden",
        }}
      >
        <span className="translate-y-[30%]">{displayChar}</span>
      </span>
    </span>
  );
};

const FlipText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipKey, setFlipKey] = useState(0);

  const currentText = scenarios[currentIndex];
  const prevText = scenarios[prevIndex];
  const maxLength = Math.max(currentText.length, prevText.length);

  // Generate random durations for each character (min 1000ms, max 2000ms)
  const durations = useMemo(() => {
    return Array.from({ length: maxLength }).map(() => 
      1000 + Math.random() * 1000
    );
  }, [flipKey, maxLength]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevIndex(currentIndex);
      setFlipKey(prev => prev + 1);
      setIsFlipping(true);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
      }, 100);
      
      // Reset after longest possible animation
      setTimeout(() => {
        setIsFlipping(false);
      }, 2500);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="min-h-10 md:min-h-12 overflow-hidden relative flex justify-center items-center">
      <div
        className="font-body text-primary text-sm md:text-lg tracking-wide flex flex-wrap justify-center gap-px"
        style={{
          fontFamily: "'Cutive Mono', monospace",
        }}
      >
        {Array.from({ length: maxLength }).map((_, index) => (
          <FlipChar
            key={`${flipKey}-${index}`}
            char={currentText[index] || " "}
            prevChar={prevText[index] || " "}
            isFlipping={isFlipping}
            duration={durations[index]}
          />
        ))}
      </div>
    </div>
  );
};

export default FlipText;
