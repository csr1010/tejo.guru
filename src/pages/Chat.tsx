import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Send } from "lucide-react";
import { format } from "date-fns";
import morelLogo from "@/assets/morel-logo.png";
import guruAvatar from "@/assets/guru-avatar.png";
import { trackPageView } from "@/lib/tracking";
// Philosopher images for thinking animation and response avatars
import buddhaImg from "@/assets/philosophers/buddha.png";
import vivekanandaImg from "@/assets/philosophers/vivekananda.png";
import vemanaImg from "@/assets/philosophers/vemana.png";
import kabirImg from "@/assets/philosophers/kabir.png";
import chanakyaImg from "@/assets/philosophers/chanakya.png";
import gitaImg from "@/assets/philosophers/gita.png";
import kalidasaImg from "@/assets/philosophers/kalidasa.png";
import nannayaImg from "@/assets/philosophers/nannaya.png";
import tikkanaImg from "@/assets/philosophers/tikkana.png";
import varahamihiraImg from "@/assets/philosophers/varahamihira.png";

const thinkingPhilosophers = [
  { name: "Buddha", avatar: buddhaImg },
  { name: "Vivekananda", avatar: vivekanandaImg },
  { name: "Vemana", avatar: vemanaImg },
  { name: "Kabir", avatar: kabirImg },
  { name: "Chanakya", avatar: chanakyaImg },
  { name: "Gita", avatar: gitaImg },
];

// Map poet_key to avatar images
const poetAvatarMap: Record<string, string> = {
  buddha: buddhaImg,
  vivekananda: vivekanandaImg,
  vemana: vemanaImg,
  kabir: kabirImg,
  chanakya: chanakyaImg,
  gita: gitaImg,
  kalidasa: kalidasaImg,
  nannaya: nannayaImg,
  tikkana: tikkanaImg,
  varahamihira: varahamihiraImg,
};

interface Poem {
  id: string;
  poet: string;
  poet_key: string;
  title?: string;
  text?: string;
  meaning?: string;
  relevance?: number;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  poems?: Poem[];
}
// Format message content with support for bold, quotes/verses, and new lines
const formatMessageContent = (content: string) => {
  const lines = content.split('\n');
  const elements: JSX.Element[] = [];
  let inQuote = false;
  let quoteLines: string[] = [];
  let key = 0;

  const processLine = (line: string) => {
    // Handle emphasis: **text**, __text__, *_text_*, _*text*_, *text*, _text_
    const parts = line.split(/(\*\*[^*]+\*\*|__[^_]+__|_\*[^*]+\*_|\*_[^_]+_\*|\*[^*]+\*|_[^_]+_)/g);
    return parts.map((part, i) => {
      // **bold** or __bold__
      if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      // *_italic/emphasis_* or _*italic/emphasis*_
      if ((part.startsWith('*_') && part.endsWith('_*')) || (part.startsWith('_*') && part.endsWith('*_'))) {
        return <em key={i} className="italic font-medium">{part.slice(2, -2)}</em>;
      }
      // *italic* or _italic_
      if ((part.startsWith('*') && part.endsWith('*') && part.length > 2) || 
          (part.startsWith('_') && part.endsWith('_') && part.length > 2)) {
        return <em key={i} className="italic">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  const flushQuote = () => {
    if (quoteLines.length > 0) {
      elements.push(
        <blockquote 
          key={key++} 
          className="my-3 pl-3 border-l-2 border-primary/40 bg-primary/5 py-2 pr-3 rounded-r-lg italic text-foreground/80"
        >
          {quoteLines.map((ql, i) => (
            <span key={i} className="block leading-relaxed">
              {processLine(ql.replace(/^[">]\s*/, ''))}
            </span>
          ))}
        </blockquote>
      );
      quoteLines = [];
    }
    inQuote = false;
  };

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    
    // Check if line is a quote (starts with > or ")
    const isQuoteLine = trimmedLine.startsWith('>') || 
      (trimmedLine.startsWith('"') && !trimmedLine.endsWith('"')) ||
      (inQuote && trimmedLine.length > 0 && !trimmedLine.match(/^[A-Z]/));
    
    // Detect verse-like content (short lines, possibly with punctuation patterns)
    const isVerseLike = trimmedLine.length > 0 && 
      trimmedLine.length < 80 && 
      (trimmedLine.includes('।') || trimmedLine.includes('॥') || 
       (lines.length > 3 && lines.filter(l => l.trim().length > 0 && l.trim().length < 60).length > lines.length / 2));

    if (isQuoteLine || (inQuote && trimmedLine.length > 0)) {
      inQuote = true;
      quoteLines.push(line);
    } else {
      flushQuote();
      
      if (trimmedLine.length === 0) {
        elements.push(<br key={key++} />);
      } else {
        elements.push(
          <span key={key++} className="block leading-relaxed">
            {processLine(line)}
          </span>
        );
      }
    }
  });

  flushQuote();
  return elements;
};

interface ConversationState {
  history: Array<{ role: string; content: string }>;
  workingMemory: string;
  recentHistory: Array<{ role: string; content: string }>;
  totalExchanges?: number;
}

interface PoetWithPoem {
  poet_key: string;
  poet: string;
  text: string;
  meaning: string;
}

interface MessageBubbleProps {
  message: Message;
  poetsWithPoems: PoetWithPoem[];
}

const MessageBubble = ({ message, poetsWithPoems }: MessageBubbleProps) => {
  const [selectedPoet, setSelectedPoet] = useState<string | null>(null);

  const selectedPoemContent = selectedPoet 
    ? poetsWithPoems.find(p => p.poet_key === selectedPoet)
    : null;

  const displayContent = selectedPoemContent 
    ? `${selectedPoemContent.text ? `${selectedPoemContent.text}\n\n` : ''}${selectedPoemContent.meaning ? `_${selectedPoemContent.meaning}_` : ''}`
    : message.content;

  return (
    <div
      className={`flex animate-fade-in ${
        message.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      {/* Avatars for assistant messages */}
      {message.role === "assistant" && (
        <div className="flex flex-col gap-2 mr-3 flex-shrink-0">
          {/* Morel logo - default/main reply */}
          <button
            onClick={() => setSelectedPoet(null)}
            className={`w-12 h-12 rounded-full overflow-hidden shadow-sm transition-all duration-300 ${
              selectedPoet === null 
                ? 'opacity-100 scale-105' 
                : 'opacity-40 blur-[1px] hover:opacity-70 hover:blur-0'
            }`}
            title="Moral.guru's response"
          >
            <img
              src={guruAvatar}
              alt="Moral.guru"
              className="w-full h-full object-cover rounded-full"
            />
          </button>
          
          {/* Poet avatars */}
          {poetsWithPoems.map((poet) => {
            const avatar = poetAvatarMap[poet.poet_key.toLowerCase()];
            if (!avatar) return null;
            const isActive = selectedPoet === poet.poet_key;
            return (
              <button
                key={poet.poet_key}
                onClick={() => setSelectedPoet(poet.poet_key)}
                className={`w-12 h-12 rounded-full overflow-hidden shadow-sm transition-all duration-300 ${
                  isActive 
                    ? 'opacity-100 scale-105' 
                    : 'opacity-40 blur-[1px] hover:opacity-70 hover:blur-0'
                }`}
                title={`View ${poet.poet}'s verse`}
              >
                <img
                  src={avatar}
                  alt={poet.poet}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      <div className={`max-w-[80%] md:max-w-[70%] ${message.role === "user" ? "" : "max-w-[85%] md:max-w-[75%]"}`}>
        <div className={`px-4 py-3 rounded-2xl shadow-sm ${
          message.role === "user" 
            ? "bg-primary text-primary-foreground rounded-br-md" 
            : "bg-muted/60 text-foreground rounded-bl-md"
        }`}>
          {/* Show poet name when viewing their verse */}
          {selectedPoemContent && (
            <p className="text-xs font-medium text-primary mb-2 pb-1 border-b border-primary/20">
              {selectedPoemContent.poet}
            </p>
          )}
          <div className="font-body text-base">
            {message.role === "user" 
              ? <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
              : formatMessageContent(displayContent)
            }
          </div>
        </div>
        <p className={`text-[10px] text-muted-foreground/60 mt-1 px-1 ${
          message.role === "user" ? "text-right" : "text-left"
        }`}>
          {message.timestamp ? format(new Date(message.timestamp), "MMM d, h:mm a") : ""}
        </p>
      </div>
    </div>
  );
};

const STORAGE_KEY = "moral_guru_chat";

const Chat = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.messages || [];
    }
    return [];
  });
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.conversationState || null;
    }
    return null;
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const hasProcessedUrlQuestion = useRef(false);

  // Save to localStorage whenever messages or conversationState change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      messages,
      conversationState
    }));
  }, [messages, conversationState]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
    trackPageView('chatpage');
  }, []);

  const sendMessage = useCallback(async (userMessage: string) => {
    if (!userMessage.trim() || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", content: userMessage, timestamp: Date.now() }]);
    setIsLoading(true);

    try {
      const response = await fetch("https://nriroots-production.up.railway.app/api/morel/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          conversationState: conversationState,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            timestamp: Date.now(),
            poems: data.poems,
          },
        ]);
        setConversationState(data.conversationState);
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [conversationState, isLoading]);

  // Handle question from URL
  useEffect(() => {
    const question = searchParams.get("q");
    if (question && !hasProcessedUrlQuestion.current) {
      hasProcessedUrlQuestion.current = true;
      // Clear the URL param
      setSearchParams({});
      // Send the message
      sendMessage(question);
    }
  }, [searchParams, setSearchParams, sendMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput("");
    sendMessage(userMessage);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 px-4 md:px-6 py-4 flex-shrink-0">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img src={morelLogo} alt="Moral.guru" className="w-8 h-8" />
            <span className="font-heading text-xl md:text-2xl text-foreground tracking-wide">
              Moral.guru
            </span>
          </button>
        </div>
      </header>

      {/* Messages area */}
      <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6 min-h-0">
        <div className="max-w-2xl mx-auto space-y-3">
          {messages.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                What weighs on your mind tonight?
              </p>
              <p className="font-body text-muted-foreground/50 text-xs mt-4">
                speak freely, without judgment
              </p>
            </div>
          )}

          {messages.map((message, index) => {
            // Get unique poets with their poems
            const poetsWithPoems = message.poems?.reduce((acc, poem) => {
              if (poem.poet_key && !acc.find(p => p.poet_key === poem.poet_key)) {
                acc.push({ 
                  poet_key: poem.poet_key, 
                  poet: poem.poet,
                  text: poem.text || '',
                  meaning: poem.meaning || ''
                });
              }
              return acc;
            }, [] as Array<{ poet_key: string; poet: string; text: string; meaning: string }>) || [];

            return (
              <MessageBubble
                key={index}
                message={message}
                poetsWithPoems={poetsWithPoems}
              />
            );
          })}

          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-muted/60 px-4 py-3 rounded-2xl rounded-bl-md">
                {/* Mini honeycomb thinking animation */}
                <div className="relative w-28 h-24">
                  {thinkingPhilosophers.slice(0, 6).map((philosopher, index) => {
                    // Mini honeycomb positions
                    const positions = [
                      { x: 50, y: 50 },  // center
                      { x: 20, y: 30 },  // top-left
                      { x: 80, y: 30 },  // top-right
                      { x: 20, y: 70 },  // bottom-left
                      { x: 80, y: 70 },  // bottom-right
                      { x: 50, y: 10 },  // top-center
                    ];
                    const pos = positions[index];
                    
                    return (
                      <div
                        key={philosopher.name}
                        className="absolute rounded-full overflow-hidden animate-pulse"
                        style={{
                          left: `${pos.x}%`,
                          top: `${pos.y}%`,
                          transform: 'translate(-50%, -50%)',
                          width: index === 0 ? '32px' : '22px',
                          height: index === 0 ? '32px' : '22px',
                          animationDelay: `${index * 200}ms`,
                          animationDuration: '1.5s',
                        }}
                      >
                        <img 
                          src={philosopher.avatar} 
                          alt={philosopher.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input area */}
      <footer className="relative z-10 border-t border-border/50 px-4 md:px-6 py-4 flex-shrink-0 bg-background">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="relative flex items-center bg-card/50 border border-primary/30 rounded-xl overflow-hidden focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="what's on your heart..."
              rows={1}
              className="flex-1 bg-transparent px-4 py-4 font-body text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none"
              style={{ minHeight: "52px", maxHeight: "120px" }}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="m-2 p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default Chat;
