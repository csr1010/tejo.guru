import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Clock, Layers, X, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import tejoLogo from "@/assets/tejo-logo.png";
import { trackChatButtonClick, trackChatButtonHover, trackPageView } from "@/lib/tracking";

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
import card16 from "@/assets/flashes/story1/card16_present_joy.png";
import card17 from "@/assets/flashes/story1/card17_full_circle.png";

interface StoryCard {
  id: number;
  title: string;
  image: string;
  narrative: string;
}

interface Story {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  cards: StoryCard[];
  themes: string[];
  readTime: number; // in minutes
}

const story1Cards: StoryCard[] = [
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
    narrative: "The problems change, Raj, but the human emotions are the same. The gurus who wrote these words thousands of years ago also felt doubt, fear, and the need for appreciation. They understood the human mind. That is why their wisdom is timeless."
  },
  {
    id: 16,
    title: "Present Joy",
    image: card16,
    narrative: "That weekend, Raj sat on the floor playing with his kids. He wasn't thinking about work or the future. He was just there, fully present, laughing with them. His wife watched from the couch, smiling with her tea."
  },
  {
    id: 17,
    title: "Full Circle",
    image: card17,
    narrative: "It was Diwali again. One year later. The same lights, the same celebrations. But this time, Raj's smile was real. He looked at his family and felt gratitude. The journey wasn't over, but he had found his way back."
  }
];

const stories: Story[] = [
  {
    id: "rajs-journey",
    title: "Raj's Journey",
    description: "A father struggling with work-life balance discovers ancient wisdom through Tejo. Follow his transformation as he learns to find peace in small wins, builds new habits, and reconnects with what truly matters.",
    coverImage: card01,
    cards: story1Cards,
    readTime: 9,
    themes: ["Work-Life Balance", "Self-Discovery", "Habits"]
  }
];

const TIMER_DURATION = 30;
const VISIBLE_COUNT = 4;

// Story Card Viewer Component
const StoryViewer = ({ story, onClose }: { story: Story; onClose: () => void }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const numbersContainerRef = useRef<HTMLDivElement>(null);

  const storyCards = story.cards;

  // Handle ESC key to close
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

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
          setActiveIndex(0);
        }
      } else {
        setProgress(newProgress);
      }
    }, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeIndex, storyCards.length]);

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
    <div className="h-screen bg-background flex flex-col overflow-hidden relative">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-muted transition-colors"
        aria-label="Close story"
      >
        <X className="w-5 h-5 text-foreground" />
      </button>

      {/* Number Navigation */}
      <div className="py-2 px-4 shrink-0">
        <div className="flex items-center justify-center gap-2 md:gap-4">
          <button
            onClick={goToPrev}
            disabled={activeIndex === 0}
            className="p-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
          </button>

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
                  <span className="absolute text-muted-foreground/40">
                    {card.id}
                  </span>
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
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 md:w-5 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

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
          <div className="flex-1 min-h-0">
            <img
              src={currentCard.image}
              alt={currentCard.title}
              className="w-full h-full object-cover"
            />
          </div>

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

// Story Grid Component (Airbnb style)
const StoryGrid = ({ onSelectStory }: { onSelectStory: (storyId: string) => void }) => {
  const navigate = useNavigate();
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Track page view
  useEffect(() => {
    trackPageView('flashpage');
  }, []);

  // Show/hide header on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY.current;
      
      if (isScrollingUp || currentScrollY < 50) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHeaderVisible(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-6 md:px-8 py-8 md:py-10 bg-background/80 backdrop-blur-md transition-transform duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate("/")}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img src={tejoLogo} alt="Tejo" className="w-8 h-8" />
              <span className="font-heading text-2xl md:text-3xl text-foreground tracking-wide">
                Tejo
              </span>
            </button>
            <button
              onClick={() => {
                trackChatButtonClick();
                navigate("/chat");
              }}
              onMouseEnter={() => trackChatButtonHover()}
              className="font-body text-sm md:text-base px-4 py-2 bg-[hsl(142,45%,25%)] text-white hover:bg-[hsl(142,45%,20%)] transition-colors flex items-center gap-2 rounded-lg"
            >
              <Send className="w-4 h-4" />
              Chat
            </button>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-24 md:h-28" />

      <div className="max-w-xl mx-auto px-4 py-8">
        <h1 className="font-heading text-3xl md:text-4xl font-light text-cream-soft mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          Introducing Flashes
        </h1>
        <p className="font-body text-muted-foreground mb-8 max-w-xl">
          These stories might feel familiar. See how people like you navigated life's challenges with ancient wisdom — and found their way back. Their journey could spark yours.
        </p>

        {/* Single Column Grid */}
        <div className="flex flex-col gap-6">
          {stories.map((story) => (
            <motion.button
              key={story.id}
              onClick={() => onSelectStory(story.id)}
              className="group text-left bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {/* Cover Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-heading text-xl font-light text-foreground mb-2">
                  {story.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-3 line-clamp-4 leading-relaxed">
                  {story.description}
                </p>

                {/* Themes */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {story.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-2 py-0.5 text-xs font-body bg-primary/10 text-primary rounded-full"
                    >
                      {theme}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{story.cards.length} cards</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{story.readTime} min read</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Flashes = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);

  // Handle hash changes for navigation
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (hash) {
      const story = stories.find(s => s.id === hash);
      if (story) {
        setActiveStoryId(hash);
      }
    } else {
      setActiveStoryId(null);
    }
  }, [location.hash]);

  const handleSelectStory = (storyId: string) => {
    navigate(`#${storyId}`);
  };

  const handleCloseStory = () => {
    navigate("/flashes");
  };

  const activeStory = stories.find(s => s.id === activeStoryId);

  if (activeStory) {
    return <StoryViewer story={activeStory} onClose={handleCloseStory} />;
  }

  return <StoryGrid onSelectStory={handleSelectStory} />;
};

export default Flashes;
