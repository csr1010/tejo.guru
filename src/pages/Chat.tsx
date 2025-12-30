import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send } from "lucide-react";
import { format } from "date-fns";
import morelLogo from "@/assets/morel-logo.png";
import { trackPageView } from "@/lib/tracking";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  poems?: Array<{
    text: string;
    poet: string;
    relevance?: number;
  }>;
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

const STORAGE_KEY = "moral_guru_chat";

const Chat = () => {
  const navigate = useNavigate();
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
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
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 px-4 md:px-6 py-4">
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
      <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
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

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex animate-fade-in ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div className={`max-w-[80%] md:max-w-[70%] ${message.role === "user" ? "" : "max-w-[85%] md:max-w-[75%]"}`}>
                <div className={`px-4 py-2.5 rounded-2xl shadow-sm ${
                  message.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-br-md" 
                    : "bg-muted/60 text-foreground rounded-bl-md"
                }`}>
                  <div className="font-body text-sm">
                    {message.role === "user" 
                      ? <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
                      : formatMessageContent(message.content)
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
          ))}

          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-muted/60 px-4 py-3 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input area */}
      <footer className="relative z-10 border-t border-border/50 px-4 md:px-6 py-4">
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
