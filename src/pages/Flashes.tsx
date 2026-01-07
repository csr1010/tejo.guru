import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// Import story images
import card01 from "@/assets/flashes/story1/card01_hollow_smile.png";
import card02 from "@/assets/flashes/story1/card02_vacation_stress.png";
import card03 from "@/assets/flashes/story1/card03_breaking_point.png";
import card04 from "@/assets/flashes/story1/card04_app_discovery.png";
import card05 from "@/assets/flashes/story1/card05_first_chat.png";
import card06 from "@/assets/flashes/story1/card06_going_deeper.png";
import card07 from "@/assets/flashes/story1/card07_hitting_snooze.png";
import card08 from "@/assets/flashes/story1/card08_daughter_crying.png";
import card09 from "@/assets/flashes/story1/card09_win_jar_beginning.png";
import card10 from "@/assets/flashes/story1/card10_setback_jar_power.png";
import card11 from "@/assets/flashes/story1/card11_habit_stacking_chat.png";
import card12 from "@/assets/flashes/story1/card12_habit_stacking_action.png";
import card13 from "@/assets/flashes/story1/card13_small_appreciation.png";
import card14 from "@/assets/flashes/story1/card14_back_on_track.png";
import card15 from "@/assets/flashes/story1/card15_timeless_wisdom.png";

interface StoryCard {
  id: number;
  title: string;
  image: string;
  narrative: string;
}

const storyCards: StoryCard[] = [
  {
    id: 1,
    title: "The Hollow Smile",
    image: card01,
    narrative: "It was Diwali time. Everyone was happy. But Raj was only pretending. Inside, he was full of tension about his office work. He looked at his friends, all laughing and successful, and felt a little jealous. Why was he the only one feeling so stuck?"
  },
  {
    id: 2,
    title: "The Vacation That Wasn't",
    image: card02,
    narrative: "The family went for a holiday. But for Raj, it was not a holiday. Taking care of the kids felt like another job. He wanted a break from his office work, but now his family felt like work. He just wanted some peace."
  },
  {
    id: 3,
    title: "The Breaking Point",
    image: card03,
    narrative: "One night, after everyone was sleeping, Raj sat alone in the dark. He felt completely tired and defeated. He felt he was failing everywhere. He took his phone and just typed: 'how to fix my life.'"
  },
  {
    id: 4,
    title: "A Glimmer of Hope",
    image: card04,
    narrative: "He saw one link: 'tejo.guru'. The line said: 'Ancient wisdom for modern problems.' It felt different. He thought, 'Let me just try it,' and downloaded the app."
  },
  {
    id: 5,
    title: "The First Conversation",
    image: card05,
    narrative: "Raj opens up about failing at everything. Tejo responds with empathy and introduces Bhagavad Gita wisdom about doing work without worrying about results."
  },
  {
    id: 6,
    title: "Going Deeper",
    image: card06,
    narrative: "Raj shares about lack of appreciation and criticism. Tejo introduces Vivekananda's teaching about inner power and suggests the Win Jar habit."
  },
  {
    id: 7,
    title: "Hitting Snooze",
    image: card07,
    narrative: "Next morning, the alarm rang. Raj hit snooze. He wanted to wake up early but his body felt heavy. The new habit felt too hard. He thought, 'Maybe tomorrow.'"
  },
  {
    id: 8,
    title: "A Daughter's Tears",
    image: card08,
    narrative: "That evening, his daughter came crying. She had lost a school competition. Raj held her and said, 'It's okay to fail. What matters is you tried.' The words felt strange coming from his mouth."
  },
  {
    id: 9,
    title: "The Win Jar Begins",
    image: card09,
    narrative: "He started the 'Win Jar.' It felt silly. His first entry was just: 'Woke up before 6 AM.' The next day: 'Did 20 minutes of focused work.' The wins were small, but he wrote them down anyway."
  },
  {
    id: 10,
    title: "Setback & The Jar's Power",
    image: card10,
    narrative: "A week later, his boss criticized his work in a team meeting. That evening, he looked at the Win Jar. It had ten small papers inside. He wasn't failing. He was trying. This gave him strength."
  },
  {
    id: 11,
    title: "Habit Stacking",
    image: card11,
    narrative: "Raj told Tejo about his morning struggle. Tejo explained 'habit stacking' - connecting a new habit to an existing one. 'After your morning tea, write one win from yesterday.'"
  },
  {
    id: 12,
    title: "Small Steps Forward",
    image: card12,
    narrative: "Raj tried it. Tea, then Win Jar. It was easier. He added another: After dropping kids at school, take 5 deep breaths. Small changes, but they started adding up."
  },
  {
    id: 13,
    title: "A Small Appreciation",
    image: card13,
    narrative: "One day, his wife noticed. 'You seem different lately. More calm.' It was a small comment, but it meant everything. Someone saw his effort."
  },
  {
    id: 14,
    title: "Back on Track",
    image: card14,
    narrative: "Weeks passed. Raj still had bad days. But now he had tools. The Win Jar reminded him of progress. Tejo was always there. He wasn't fixed, but he was moving forward."
  },
  {
    id: 15,
    title: "Timeless Wisdom",
    image: card15,
    narrative: "Raj realized the ancient wisdom wasn't about becoming perfect. It was about showing up, trying, and being kind to yourself. The journey had just begun."
  }
];

const TIMER_DURATION = 30; // seconds
const VISIBLE_COUNT = 4; // Number of visible items on desktop

const Flashes = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const numbersContainerRef = useRef<HTMLDivElement>(null);

  // Calculate visible range for number navigation
  const getVisibleRange = () => {
    const half = Math.floor(VISIBLE_COUNT / 2);
    let start = activeIndex - half;
    let end = activeIndex + half;

    if (start < 0) {
      start = 0;
      end = Math.min(VISIBLE_COUNT - 1, storyCards.length - 1);
    }
    if (end >= storyCards.length) {
      end = storyCards.length - 1;
      start = Math.max(0, end - VISIBLE_COUNT + 1);
    }

    return { start, end };
  };

  // Timer logic
  useEffect(() => {
    setProgress(0);

    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const newProgress = (elapsed / TIMER_DURATION) * 100;

      if (newProgress >= 100) {
        if (activeIndex < storyCards.length - 1) {
          setActiveIndex((prev) => prev + 1);
        } else {
          setActiveIndex(0); // Loop back to start
        }
      } else {
        setProgress(newProgress);
      }
    }, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeIndex]);

  const goToPrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const goToNext = () => {
    if (activeIndex < storyCards.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };


  const { start, end } = getVisibleRange();
  const currentCard = storyCards[activeIndex];

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Number Navigation */}
      <div className="py-2 px-4 shrink-0">
        <div className="flex items-center justify-center gap-2 md:gap-4">
          {/* Left Arrow */}
          <button
            onClick={goToPrev}
            disabled={activeIndex === 0}
            className="p-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
          </button>

          {/* Number Pills */}
          <div
            ref={numbersContainerRef}
            className="flex items-center gap-2 md:gap-3 mx-4 md:mx-8"
          >
            {storyCards.map((card, index) => {
              const isVisible = index >= start && index <= end;
              const isActive = index === activeIndex;

              if (!isVisible) return null;

              return (
                <button
                  key={card.id}
                  onClick={() => setActiveIndex(index)}
                  className="relative w-8 h-10 md:w-10 md:h-12 flex items-center justify-center font-body text-3xl md:text-4xl font-extralight transition-all"
                >
                  {/* Base number (unfilled) */}
                  <span className="absolute text-muted-foreground/40">
                    {card.id}
                  </span>
                  {/* Filled number with clip animation */}
                  <motion.span
                    className="absolute text-primary"
                    style={{
                      clipPath: isActive 
                        ? `inset(${100 - progress}% 0 0 0)` 
                        : "inset(100% 0 0 0)",
                    }}
                  >
                    {card.id}
                  </motion.span>
                  {/* Underline for active */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 md:w-5 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            disabled={activeIndex === storyCards.length - 1}
            className="p-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
          </button>
        </div>
      </div>

      {/* Story Card */}
      <div className="flex-1 flex flex-col items-center min-h-0 px-4 pb-4">
        <div className="w-full max-w-md h-full flex flex-col bg-card rounded-2xl overflow-hidden border border-border">
          {/* Image - takes remaining space */}
          <div className="flex-1 min-h-0">
            <img
              src={currentCard.image}
              alt={currentCard.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-4 shrink-0">
            <h2 className="font-body text-lg md:text-xl font-light text-foreground mb-1">
              {currentCard.title}
            </h2>
            <p className="font-body text-sm md:text-base font-light text-muted-foreground leading-relaxed">
              {currentCard.narrative}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashes;
