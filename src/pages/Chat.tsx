import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send } from "lucide-react";
import morelLogo from "@/assets/morel-logo.png";

interface Message {
  role: "user" | "assistant";
  content: string;
  poems?: Array<{
    text: string;
    poet: string;
    relevance?: number;
  }>;
}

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
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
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
              {message.role === "user" ? (
                <div className="max-w-[80%] md:max-w-[70%]">
                  <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-br-md shadow-sm">
                    <p className="font-body text-sm leading-relaxed">
                      {message.content}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="max-w-[85%] md:max-w-[75%] space-y-3">
                  <div className="bg-muted/60 text-foreground px-4 py-2.5 rounded-2xl rounded-bl-md shadow-sm">
                    <p className="font-body text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  
                  {message.poems && message.poems.length > 0 && (
                    <div className="space-y-3 pl-2">
                      {message.poems.map((poem, pIndex) => (
                        <div
                          key={pIndex}
                          className="bg-primary/10 border-l-2 border-primary/40 px-4 py-3 rounded-r-xl"
                        >
                          <p className="font-heading text-foreground/80 text-sm italic leading-relaxed">
                            {poem.text}
                          </p>
                          <cite className="font-body text-muted-foreground text-xs mt-2 block not-italic">
                            — {poem.poet}
                          </cite>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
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
