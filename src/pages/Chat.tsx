import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";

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

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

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
      const response = await fetch("/api/morel/chat", {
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
      <header className="relative z-10 border-b border-border/50 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-heading text-lg text-foreground/80">
            a quiet conversation
          </span>
        </div>
      </header>

      {/* Messages area */}
      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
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
              className={`animate-fade-in ${
                message.role === "user" ? "text-right" : "text-left"
              }`}
            >
              {message.role === "user" ? (
                <div className="inline-block max-w-[85%]">
                  <p className="font-body text-foreground/90 text-sm leading-relaxed">
                    {message.content}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="font-body text-foreground/80 text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                  
                  {message.poems && message.poems.length > 0 && (
                    <div className="mt-6 space-y-4">
                      {message.poems.map((poem, pIndex) => (
                        <blockquote
                          key={pIndex}
                          className="border-l-2 border-primary/30 pl-4 py-2"
                        >
                          <p className="font-heading text-foreground/70 text-sm italic leading-relaxed">
                            {poem.text}
                          </p>
                          <cite className="font-body text-muted-foreground/60 text-xs mt-2 block not-italic">
                            — {poem.poet}
                          </cite>
                        </blockquote>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-breathe" />
                <span className="font-body text-xs">listening...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input area */}
      <footer className="relative z-10 border-t border-border/50 px-6 py-4">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="what's on your heart..."
                rows={1}
                className="w-full bg-secondary/50 border border-border/50 rounded-lg px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                style={{ minHeight: "48px", maxHeight: "120px" }}
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-3 bg-primary/20 border border-primary/30 rounded-lg text-primary hover:bg-primary/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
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
