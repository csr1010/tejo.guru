import { useState } from "react";
import { X, Sparkles, MessageCircle, Lock, Calendar, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WaitlistModal = ({ isOpen, onClose }: WaitlistModalProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await fetch("https://nriroots-production.up.railway.app/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      
      if (!response.ok) throw new Error("Failed to join waitlist");
      
      toast.success("You're on the waitlist! We'll be in touch soon.");
      setEmail("");
      onClose();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const features = [
    {
      icon: MessageCircle,
      title: "Unlimited Conversations",
      description: "Chat as much as you need, without limits"
    },
    {
      icon: Lock,
      title: "Completely Private",
      description: "Your conversations are encrypted and secure"
    },
    {
      icon: UserCircle,
      title: "Tailored Life Coach",
      description: "Personalized guidance based on your journey"
    },
    {
      icon: Calendar,
      title: "Calendar Integration",
      description: "Sync with your schedule for mindful reminders"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl animate-fade-in relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <h2 className="font-heading text-xl md:text-2xl text-foreground mb-2">
            Join the Waitlist
          </h2>
          <p className="text-sm text-muted-foreground">
            Get early access to the full Tejo experience
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-6">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
            >
              <div className="p-1.5 bg-primary/10 rounded-md flex-shrink-0">
                <feature.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-light text-foreground">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Email input */}
        <div className="space-y-3">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />
          <Button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Joining..." : "Join the Waitlist"}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          We'll notify you when your spot is ready
        </p>
      </div>
    </div>
  );
};

export default WaitlistModal;
