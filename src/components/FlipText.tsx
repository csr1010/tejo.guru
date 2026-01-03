import { useState, useEffect } from "react";

const scenarios = [
  "Feeling lost and lacking motivation",
  "Working hard but getting no recognition",
  "Burned out and struggling with stress",
];

const FlipChar = ({ 
  char,
  prevChar,
  delay,
  isFlipping,
}: { 
  char: string;
  prevChar: string;
  delay: number;
  isFlipping: boolean;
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
        className="absolute inset-0 flex items-start justify-center overflow-hidden bg-primary/15 transition-transform duration-300 ease-in"
        style={{ 
          clipPath: "inset(0 0 50% 0)",
          borderRadius: "2px 2px 0 0",
          transformOrigin: "50% 100%",
          transform: isFlipping ? "rotateX(-90deg)" : "rotateX(0deg)",
          transitionDelay: `${delay}ms`,
          backfaceVisibility: "hidden",
        }}
      >
        <span className="translate-y-[70%]">{displayPrevChar}</span>
      </span>
      
      {/* Flipping bottom half - shows new char, flips from top */}
      <span
        className="absolute inset-0 flex items-end justify-center overflow-hidden bg-primary/15 transition-transform duration-300 ease-out"
        style={{ 
          clipPath: "inset(50% 0 0 0)",
          borderRadius: "0 0 2px 2px",
          transformOrigin: "50% 0%",
          transform: isFlipping ? "rotateX(0deg)" : "rotateX(90deg)",
          transitionDelay: `${delay + 150}ms`,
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

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevIndex(currentIndex);
      setIsFlipping(true);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
      }, 100);
      
      setTimeout(() => {
        setIsFlipping(false);
      }, 1200);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentText = scenarios[currentIndex];
  const prevText = scenarios[prevIndex];
  const maxLength = Math.max(currentText.length, prevText.length);
  const charDelay = 20;

  return (
    <div className="min-h-10 md:min-h-12 overflow-hidden relative flex justify-center items-center">
      <div
        className="font-body text-primary text-sm md:text-lg tracking-wide flex flex-wrap justify-center gap-px"
        style={{
          fontFamily: "'Cutive Mono', monospace",
        }}
      >
        <span className="mr-1 self-center">"</span>
        {Array.from({ length: maxLength }).map((_, index) => (
          <FlipChar
            key={index}
            char={currentText[index] || " "}
            prevChar={prevText[index] || " "}
            delay={index * charDelay}
            isFlipping={isFlipping}
          />
        ))}
        <span className="ml-1 self-center">"</span>
      </div>
    </div>
  );
};

export default FlipText;
