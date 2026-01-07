import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Heart, Share2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Import story images
import card01 from "@/assets/flashes/story1/card01_hollow_smile.png";
import card02 from "@/assets/flashes/story1/card02_vacation_stress.png";
import card03 from "@/assets/flashes/story1/card03_breaking_point.png";
import card04 from "@/assets/flashes/story1/card04_app_discovery.png";
import card05 from "@/assets/flashes/story1/card05_first_chat.png";
import card06 from "@/assets/flashes/story1/card06_going_deeper.png";
import card09 from "@/assets/flashes/story1/card09_win_jar_beginning.png";
import card10 from "@/assets/flashes/story1/card10_setback_jar_power.png";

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
    title: "The Win Jar Begins",
    image: card09,
    narrative: "He started the 'Win Jar.' It felt silly. His first entry was just: 'Woke up before 6 AM.' The next day: 'Did 20 minutes of focused work.' The wins were small, but he wrote them down anyway."
  },
  {
    id: 8,
    title: "Setback & The Jar's Power",
    image: card10,
    narrative: "A week later, his boss criticized his work in a team meeting. That evening, he looked at the Win Jar. It had ten small papers inside. He wasn't failing. He was trying. This gave him strength."
  }
];

const TIMER_DURATION = 45; // seconds
const VISIBLE_COUNT = 4; // Number of visible items on desktop

const Flashes = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState<number[]>([]);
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

  const toggleLike = () => {
    const currentId = storyCards[activeIndex].id;
    if (liked.includes(currentId)) {
      setLiked(liked.filter((id) => id !== currentId));
    } else {
      setLiked([...liked, currentId]);
    }
  };

  const handleShare = async () => {
    const card = storyCards[activeIndex];
    if (navigator.share) {
      try {
        await navigator.share({
          title: card.title,
          text: card.narrative,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    }
  };

  const { start, end } = getVisibleRange();
  const currentCard = storyCards[activeIndex];
  const isLiked = liked.includes(currentCard.id);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-border">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-body text-sm">Back</span>
        </button>
        <h1 className="font-heading text-lg font-semibold text-foreground">
          Raj's Journey
        </h1>
        <div className="w-16" /> {/* Spacer for centering */}
      </header>

      {/* Number Navigation */}
      <div className="py-6 px-4">
        <div className="flex items-center justify-center gap-2 md:gap-4">
          {/* Left Arrow */}
          <button
            onClick={goToPrev}
            disabled={activeIndex === 0}
            className="p-2 rounded-full bg-muted hover:bg-muted/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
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
                  className={`relative w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-heading text-xl md:text-3xl font-bold transition-all overflow-hidden ${
                    isActive
                      ? "bg-muted text-foreground ring-2 ring-primary"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {/* Progress fill for active card */}
                  {isActive && (
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-primary/30 transition-all duration-100"
                      style={{ height: `${progress}%` }}
                    />
                  )}
                  <span className="relative z-10">{card.id}</span>
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            disabled={activeIndex === storyCards.length - 1}
            className="p-2 rounded-full bg-muted hover:bg-muted/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
          </button>
        </div>

        {/* Indicator for cards out of view */}
        <div className="flex justify-center mt-2 gap-1 text-xs text-muted-foreground">
          {start > 0 && <span>[1-{start}]</span>}
          {end < storyCards.length - 1 && (
            <span>[{end + 2}-{storyCards.length}]</span>
          )}
        </div>
      </div>

      {/* Story Card */}
      <div className="flex-1 px-4 pb-6 flex flex-col items-center">
        <div className="w-full max-w-md mx-auto bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
          {/* Image */}
          <div className="aspect-[9/16] max-h-[50vh] md:max-h-[60vh] overflow-hidden">
            <img
              src={currentCard.image}
              alt={currentCard.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-4 md:p-6">
            <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-2">
              {currentCard.title}
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
              {currentCard.narrative}
            </p>
          </div>

          {/* Social Actions */}
          <div className="px-4 pb-4 md:px-6 md:pb-6 flex items-center gap-4">
            <button
              onClick={toggleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                isLiked
                  ? "bg-red-500/10 text-red-500"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
              />
              <span className="font-body text-sm">
                {isLiked ? "Liked" : "Like"}
              </span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <Share2 className="w-5 h-5" />
              <span className="font-body text-sm">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashes;
