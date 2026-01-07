import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Send, Plus, X, Menu, RotateCcw, Copy, Heart, Calendar } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import tejoLogo from "@/assets/tejo-logo.png";
import { trackPageView } from "@/lib/tracking";
import { 
  startAnalyticsPolling, 
  stopAnalyticsPolling, 
  updateAnalytics, 
  calculateTotalLikes, 
  calculateMessagesByConversation 
} from "@/lib/analytics";
import WaitlistModal from "@/components/WaitlistModal";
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

interface Guidance {
  stage: number;
  questionsAsked?: string[];
  actionsProvided?: boolean;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  poems?: Poem[];
  guidance?: Guidance;
  liked?: boolean;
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
  onRetry?: (content: string) => void;
  onLike?: () => void;
  onCalendarClick?: () => void;
}

const MessageBubble = ({ message, poetsWithPoems, onRetry, onLike, onCalendarClick }: MessageBubbleProps) => {
  const [selectedPoet, setSelectedPoet] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedPoemContent = selectedPoet 
    ? poetsWithPoems.find(p => p.poet_key === selectedPoet)
    : null;

  const displayContent = selectedPoemContent 
    ? `${selectedPoemContent.text ? `${selectedPoemContent.text}\n\n` : ''}${selectedPoemContent.meaning ? `_${selectedPoemContent.meaning}_` : ''}`
    : message.content;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex animate-fade-in ${
        message.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      {/* Avatars for assistant messages */}
      {message.role === "assistant" && (
        <div className="flex flex-col gap-1.5 mr-2 flex-shrink-0">
          {/* Tejo logo - default/main reply */}
          <button
            onClick={() => setSelectedPoet(null)}
            className={`w-8 h-8 rounded-full overflow-hidden shadow-sm transition-all duration-300 ${
              selectedPoet === null 
                ? 'opacity-100 scale-105' 
                : 'opacity-40 blur-[1px] hover:opacity-70 hover:blur-0'
            }`}
            title="Tejo's response"
          >
            <img
              src={tejoLogo}
              alt="Tejo"
              className="w-full h-full object-cover"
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
                className={`w-8 h-8 rounded-full overflow-hidden shadow-sm transition-all duration-300 ${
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
        
        {/* Actions row */}
        <div className={`flex items-center gap-2 mt-1 px-1 ${
          message.role === "user" ? "justify-end" : "justify-start"
        }`}>
          <p className="text-[10px] text-muted-foreground/60">
            {message.timestamp ? format(new Date(message.timestamp), "MMM d, h:mm a") : ""}
          </p>
          
          {message.role === "user" && onRetry && (
            <button
              onClick={() => onRetry(message.content)}
              className="p-1 text-muted-foreground/60 hover:text-foreground transition-colors"
              title="Retry"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
          
          {message.role === "assistant" && (
            <>
              <button
                onClick={handleCopy}
                className="p-1 text-muted-foreground/60 hover:text-foreground transition-colors"
                title={copied ? "Copied!" : "Copy"}
              >
                <Copy className={`w-3 h-3 ${copied ? 'text-green-500' : ''}`} />
              </button>
              <button
                onClick={onLike}
                className="p-1 text-muted-foreground/60 hover:text-foreground transition-colors"
                title="Like"
              >
                <Heart className={`w-3 h-3 ${message.liked ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
              {message.guidance && Object.keys(message.guidance).length > 0 && (
                <button
                  onClick={onCalendarClick}
                  className="p-1 text-muted-foreground/60 hover:text-primary transition-colors"
                  title="Add to Calendar"
                >
                  <Calendar className="w-3 h-3" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const STORAGE_KEY = "tejo_conversations";
const MAX_CONVERSATIONS = 1;
const MAX_REPLIES_PER_CHAT = 3;

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  conversationState: ConversationState | null;
  createdAt: number;
}

const generateId = () => crypto.randomUUID();

const Chat = () => {
  const navigate = useNavigate();
  const { convoId } = useParams<{ convoId: string }>();
  
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    // Create initial conversation
    const initialId = crypto.randomUUID();
    return [{
      id: initialId,
      title: "New Chat",
      messages: [],
      conversationState: null,
      createdAt: Date.now()
    }];
  });
  
  const [activeConversationId, setActiveConversationId] = useState<string>(() => {
    if (convoId) return convoId;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed[0]?.id || crypto.randomUUID();
    }
    return conversations[0]?.id;
  });
  
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 768);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Sync URL with active conversation
  useEffect(() => {
    if (convoId && convoId !== activeConversationId) {
      const exists = conversations.find(c => c.id === convoId);
      if (exists) {
        setActiveConversationId(convoId);
      } else {
        // Redirect to first conversation if convoId doesn't exist
        navigate(`/chat/${conversations[0]?.id}`, { replace: true });
      }
    }
  }, [convoId, conversations]);

  // Update URL when active conversation changes
  useEffect(() => {
    if (activeConversationId && activeConversationId !== convoId) {
      navigate(`/chat/${activeConversationId}`, { replace: true });
    }
  }, [activeConversationId]);

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const messages = activeConversation?.messages || [];
  const conversationState = activeConversation?.conversationState || null;
  
  // Count assistant replies in the current conversation
  const assistantReplyCount = useMemo(() => {
    return messages.filter(m => m.role === "assistant").length;
  }, [messages]);
  
  const hasReachedReplyLimit = assistantReplyCount >= MAX_REPLIES_PER_CHAT;
  const isInputDisabled = isLoading || hasReachedReplyLimit;

  // Save conversations to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  const updateActiveConversation = (updates: Partial<Conversation>) => {
    setConversations(prev => prev.map(conv => 
      conv.id === activeConversationId 
        ? { ...conv, ...updates }
        : conv
    ));
  };

  const handleNewChat = () => {
    // Check if there's already an empty "New Chat" - if so, just switch to it
    const existingEmptyChat = conversations.find(c => c.messages.length === 0);
    if (existingEmptyChat) {
      setActiveConversationId(existingEmptyChat.id);
      navigate(`/chat/${existingEmptyChat.id}`);
      return;
    }
    
    if (conversations.length >= MAX_CONVERSATIONS) {
      setShowWaitlistModal(true);
      return;
    }
    const newConv: Conversation = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: [],
      conversationState: null,
      createdAt: Date.now()
    };
    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    navigate(`/chat/${newConv.id}`);
  };

  const handleDeleteConversation = (id: string) => {
    if (conversations.length === 1) {
      toast.error("You need at least one conversation");
      return;
    }
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(conversations.find(c => c.id !== id)?.id || "");
    }
  };

  const handleWaitlistTrigger = () => {
    setShowWaitlistModal(true);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRetry = (content: string) => {
    setInput(content);
  };

  const handleLike = (messageIndex: number) => {
    setConversations(prev => {
      return prev.map(conv => {
        if (conv.id !== activeConversationId) return conv;
        const newMessages = [...conv.messages];
        newMessages[messageIndex] = {
          ...newMessages[messageIndex],
          liked: !newMessages[messageIndex].liked
        };
        return { ...conv, messages: newMessages };
      });
      // useEffect watching `conversations` will trigger updateAnalytics
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Start analytics polling on mount
  useEffect(() => {
    // Don't auto-focus on mobile to prevent keyboard from hiding the chat view
    const isMobile = window.innerWidth < 768;
    if (!isMobile) {
      inputRef.current?.focus();
    }
    trackPageView('chatpage');
    startAnalyticsPolling();
    
    return () => {
      stopAnalyticsPolling();
    };
  }, []);

  // Update analytics when conversations or active conversation changes
  useEffect(() => {
    updateAnalytics({
      conversationId: activeConversationId,
      messagesByConversation: calculateMessagesByConversation(conversations),
      totalLikes: calculateTotalLikes(conversations)
    });
  }, [conversations, activeConversationId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setIsLoading(true);

    // Add user message immediately
    const currentMessages = activeConversation?.messages || [];
    const isFirstMessage = currentMessages.length === 0;
    const newTitle = isFirstMessage 
      ? userMessage.slice(0, 40) + (userMessage.length > 40 ? "..." : "")
      : activeConversation?.title || "New Chat";
    
    const userMessageObj: Message = { role: "user", content: userMessage, timestamp: Date.now() };
    const messagesWithUser = [...currentMessages, userMessageObj];
    
    updateActiveConversation({
      messages: messagesWithUser,
      title: newTitle
    });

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
        // Clean the reply by removing any JSON block that might be included
        let cleanReply = data.reply || "";
        
        // Remove ```json code blocks
        const jsonBlockIndex = cleanReply.indexOf("```json");
        if (jsonBlockIndex !== -1) {
          cleanReply = cleanReply.substring(0, jsonBlockIndex).trim();
        }
        
        // Remove raw JSON objects at the end (e.g., { "reply": ..., "poems": ... })
        const rawJsonMatch = cleanReply.match(/\n\s*\{\s*\n?\s*"reply"/);
        if (rawJsonMatch && rawJsonMatch.index !== undefined) {
          cleanReply = cleanReply.substring(0, rawJsonMatch.index).trim();
        }
        
        // Also handle JSON that starts with { directly on a new line
        const jsonStartMatch = cleanReply.match(/\n\s*\{[\s\S]*"poems"[\s\S]*\}$/);
        if (jsonStartMatch && jsonStartMatch.index !== undefined) {
          cleanReply = cleanReply.substring(0, jsonStartMatch.index).trim();
        }
        
        const assistantMessage: Message = {
          role: "assistant",
          content: cleanReply,
          timestamp: Date.now(),
          poems: data.poems,
          guidance: data.guidance,
        };
        
        updateActiveConversation({
          messages: [...messagesWithUser, assistantMessage],
          conversationState: data.conversationState,
        });
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Chat error:", error);
      // User message already added, just add error response
      updateActiveConversation({
        messages: [...messagesWithUser, {
          role: "assistant",
          content: "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: Date.now(),
        }],
      });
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
    <div className="h-screen flex relative overflow-hidden">
      {/* Waitlist Modal */}
      <WaitlistModal 
        isOpen={showWaitlistModal} 
        onClose={() => setShowWaitlistModal(false)} 
      />
      
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside className={`
        fixed lg:relative inset-y-0 left-0 z-40 lg:z-20
        ${sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0'} 
        lg:w-64 flex-shrink-0 bg-background flex flex-col transition-all duration-300 overflow-hidden
      `}>
        <div className="p-4 pt-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity"
          >
            <img src={tejoLogo} alt="Tejo" className="w-8 h-8" />
            <span className="font-heading text-xl text-foreground tracking-wide">
              Tejo
            </span>
          </button>
          
          <button 
            onClick={handleNewChat} 
            className="flex items-center gap-3 px-3 py-2 w-full text-left text-foreground hover:bg-muted/50 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm">New chat</span>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-3 space-y-1">
          {conversations.map((conv) => (
            <div 
              key={conv.id}
              className={`group flex items-center px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                conv.id === activeConversationId 
                  ? 'bg-muted text-foreground' 
                  : 'hover:bg-muted/50 text-muted-foreground'
              }`}
              onClick={() => {
                setActiveConversationId(conv.id);
                if (window.innerWidth < 1024) setSidebarOpen(false);
              }}
            >
              <span className="flex-1 text-sm truncate">{conv.title}</span>
              {conversations.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteConversation(conv.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
        
        <div className="p-4 text-xs text-muted-foreground text-center">
          {conversations.length}/{MAX_CONVERSATIONS} chats
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header - only show hamburger and logo on mobile/tablet */}
        <header className="relative z-10 border-b border-border/50 lg:border-0 px-4 md:px-6 py-4 flex-shrink-0 lg:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted/50 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img src={tejoLogo} alt="Tejo" className="w-7 h-7" />
              <span className="font-heading text-lg text-foreground tracking-wide">
                Tejo
              </span>
            </button>
          </div>
        </header>

        {/* Messages area - when empty, center the input like ChatGPT */}
        {messages.length === 0 ? (
          <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 py-6 min-h-0">
            <div className="w-full max-w-2xl mx-auto animate-fade-in">
              <div className="text-center mb-8">
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {(() => {
                    const hour = new Date().getHours();
                    if (hour >= 5 && hour < 12) return "What weighs on your mind this morning?";
                    if (hour >= 12 && hour < 17) return "What weighs on your mind this afternoon?";
                    if (hour >= 17 && hour < 21) return "What weighs on your mind this evening?";
                    return "What weighs on your mind tonight?";
                  })()}
                </p>
                <p className="font-body text-muted-foreground/50 text-xs mt-4">
                  speak freely, without judgment
                </p>
              </div>
              
              {/* Centered input when empty */}
              <div>
                {hasReachedReplyLimit ? (
                  <div className="bg-muted/50 border border-border rounded-xl p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-3">
                      You've reached the message limit for this conversation
                    </p>
                    <Button onClick={handleWaitlistTrigger} className="px-6">
                      Join Waitlist
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="relative flex items-center bg-muted border border-primary/30 rounded-xl overflow-hidden focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all shadow-md">
                      <textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="what's on your heart..."
                        rows={1}
                        className="flex-1 bg-transparent px-4 py-4 font-body text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none"
                        style={{ minHeight: "52px", maxHeight: "120px" }}
                        disabled={isInputDisabled}
                      />
                      <button
                        type="submit"
                        disabled={!input.trim() || isInputDisabled}
                        className="m-2 p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex-shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </main>
        ) : (
          <>
            <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6 min-h-0">
              <div className="max-w-2xl mx-auto space-y-3">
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
                      onRetry={handleRetry}
                      onLike={() => handleLike(index)}
                      onCalendarClick={handleWaitlistTrigger}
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

            {/* Input area - fixed at bottom when messages exist */}
            <footer className="relative z-10 px-4 md:px-6 py-4 flex-shrink-0">
              {hasReachedReplyLimit ? (
                <div className="max-w-2xl mx-auto">
                  <div className="bg-muted/50 border border-border rounded-xl p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-3">
                      You've reached the message limit for this conversation
                    </p>
                    <Button onClick={handleWaitlistTrigger} className="px-6">
                      Join Waitlist
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                  <div className="relative flex items-center bg-muted border border-primary/30 rounded-xl overflow-hidden focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all shadow-md">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="what's on your heart..."
                      rows={1}
                      className="flex-1 bg-transparent px-4 py-4 font-body text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none"
                      style={{ minHeight: "52px", maxHeight: "120px" }}
                      disabled={isInputDisabled}
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || isInputDisabled}
                      className="m-2 p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;