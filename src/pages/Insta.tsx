import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";

// Logo
import tejoLogo from "@/assets/tejo-logo.png";

// Philosopher avatars
import vivekananda from "@/assets/philosophers/vivekananda.png";
import gita from "@/assets/philosophers/gita.png";
import vemana from "@/assets/philosophers/vemana.png";
import buddha from "@/assets/philosophers/buddha.png";
import chanakya from "@/assets/philosophers/chanakya.png";
import kabir from "@/assets/philosophers/kabir.png";

interface QuoteCard {
  id: number;
  type: "quote";
  philosopher: string;
  avatar: string;
  quote: string;
  modernApplication: string;
  bgGradient: string;
}

// Ad card type
interface AdCard {
  id: "ad-gita" | "ad-vivekananda" | "ad-vemana";
  type: "ad";
  philosopher: string;
  avatar: string;
  message: string;
  tags: string[];
}

type CardType = QuoteCard | AdCard;

const ads: AdCard[] = [
  {
    id: "ad-gita",
    type: "ad",
    philosopher: "Bhagavad Gita",
    avatar: gita,
    message: "The timeless conversation between Krishna and Arjuna — now on Tejo AI to guide you through your battles.",
    tags: ["Burnout", "Work Pressure", "Anxiety", "Life Decisions", "Overthinking"],
  },
  {
    id: "ad-vivekananda",
    type: "ad",
    philosopher: "Swami Vivekananda",
    avatar: vivekananda,
    message: "The Swami who electrified the world — now on Tejo AI to awaken the lion within you.",
    tags: ["Self-Doubt", "Fear of Failure", "Finding Purpose", "Low Confidence"],
  },
  {
    id: "ad-vemana",
    type: "ad",
    philosopher: "Yogi Vemana",
    avatar: vemana,
    message: "Viswadabhirama Vinura Vema — the king who renounced wealth to find truth. Now on Tejo AI to guide your inner journey.",
    tags: ["Materialism", "Inner Peace", "Life's Purpose", "Spiritual Awakening"],
  },
];

const quotes: QuoteCard[] = [
  {
    id: 1,
    type: "quote",
    philosopher: "Swami Vivekananda",
    avatar: vivekananda,
    quote: "Arise, awake, and stop not till the goal is reached.",
    modernApplication: "Push through procrastination. Your goals won't achieve themselves.",
    bgGradient: "from-amber-600 via-orange-500 to-red-500",
  },
  {
    id: 2,
    type: "quote",
    philosopher: "Bhagavad Gita",
    avatar: gita,
    quote: "You have the right to work, but never to the fruit of work.",
    modernApplication: "Focus on your effort, not outcomes. Let go of anxiety about results.",
    bgGradient: "from-indigo-600 via-purple-500 to-pink-500",
  },
  {
    id: 3,
    type: "quote",
    philosopher: "Vemana",
    avatar: vemana,
    quote: "What is the use of education if it does not remove arrogance?",
    modernApplication: "Stay humble. True learning means unlearning ego.",
    bgGradient: "from-teal-600 via-cyan-500 to-blue-500",
  },
  {
    id: 4,
    type: "quote",
    philosopher: "Buddha",
    avatar: buddha,
    quote: "The mind is everything. What you think, you become.",
    modernApplication: "Guard your thoughts. Your mindset shapes your reality.",
    bgGradient: "from-yellow-500 via-amber-400 to-orange-400",
  },
  {
    id: 5,
    type: "quote",
    philosopher: "Swami Vivekananda",
    avatar: vivekananda,
    quote: "In a conflict between heart and brain, follow your heart.",
    modernApplication: "When overthinking, trust your intuition for big decisions.",
    bgGradient: "from-rose-600 via-pink-500 to-fuchsia-500",
  },
  {
    id: 6,
    type: "quote",
    philosopher: "Bhagavad Gita",
    avatar: gita,
    quote: "Change is the law of the universe.",
    modernApplication: "Embrace disruption. Adaptability is your greatest strength.",
    bgGradient: "from-emerald-600 via-green-500 to-teal-500",
  },
  {
    id: 7,
    type: "quote",
    philosopher: "Chanakya",
    avatar: chanakya,
    quote: "Before you start some work, always ask yourself three questions.",
    modernApplication: "Why am I doing it? What might the results be? Will I succeed?",
    bgGradient: "from-slate-700 via-zinc-600 to-gray-500",
  },
  {
    id: 8,
    type: "quote",
    philosopher: "Buddha",
    avatar: buddha,
    quote: "Peace comes from within. Do not seek it without.",
    modernApplication: "Stop doom-scrolling for happiness. Inner work beats external validation.",
    bgGradient: "from-sky-600 via-blue-500 to-indigo-500",
  },
  {
    id: 9,
    type: "quote",
    philosopher: "Kabir",
    avatar: kabir,
    quote: "Wherever you are is the entry point.",
    modernApplication: "Start where you are. There's no perfect time to begin.",
    bgGradient: "from-violet-600 via-purple-500 to-indigo-500",
  },
  {
    id: 10,
    type: "quote",
    philosopher: "Bhagavad Gita",
    avatar: gita,
    quote: "The soul is neither born, and nor does it die.",
    modernApplication: "Your essence is eternal. Don't let failures define your identity.",
    bgGradient: "from-orange-600 via-red-500 to-rose-500",
  },
];

// Combined cards with ads first
const allCards: CardType[] = [
  ...ads,
  ...quotes,
];

const Insta = () => {
  const [downloading, setDownloading] = useState<number | "ad-gita" | "ad-vivekananda" | "ad-vemana" | null>(null);

  const downloadAdImage = async (ad: AdCard) => {
    setDownloading(ad.id);
    
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Same size as quote posts (1:1)
      const size = 1080;
      canvas.width = size;
      canvas.height = size;

      // Warm, earthy background matching Tejo theme
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, "#1a1610");
      gradient.addColorStop(0.5, "#2a2218");
      gradient.addColorStop(1, "#1a1610");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      // Add warm glow effect in center
      const radialGlow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      radialGlow.addColorStop(0, "rgba(194, 139, 74, 0.15)");
      radialGlow.addColorStop(0.6, "rgba(194, 139, 74, 0.05)");
      radialGlow.addColorStop(1, "transparent");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, size, size);

      // Load logo
      const logo = new Image();
      logo.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        logo.onload = resolve;
        logo.onerror = reject;
        logo.src = tejoLogo;
      });

      // Load avatar
      const avatar = new Image();
      avatar.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        avatar.onload = resolve;
        avatar.onerror = reject;
        avatar.src = ad.avatar;
      });

      // Draw logo + avatar at top (side by side)
      const logoSize = 100;
      const avatarSize = 100;
      const gap = 30;
      const totalWidth = logoSize + gap + avatarSize;
      const startX = (size - totalWidth) / 2;
      const topY = 100;

      // Draw logo
      ctx.drawImage(logo, startX, topY, logoSize, logoSize);

      // Draw avatar with circular clip
      ctx.save();
      const avatarCenterX = startX + logoSize + gap + avatarSize / 2;
      const avatarCenterY = topY + avatarSize / 2;
      ctx.beginPath();
      ctx.arc(avatarCenterX, avatarCenterY, avatarSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(avatar, startX + logoSize + gap, topY, avatarSize, avatarSize);
      ctx.restore();

      // Avatar border
      ctx.strokeStyle = "rgba(194, 139, 74, 0.6)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(avatarCenterX, avatarCenterY, avatarSize / 2, 0, Math.PI * 2);
      ctx.stroke();

      // Philosopher name
      ctx.fillStyle = "rgba(232, 211, 185, 0.8)";
      ctx.font = "28px Georgia, Spectral, serif";
      ctx.textAlign = "center";
      ctx.fillText(ad.philosopher, size / 2, topY + avatarSize + 50);

      // Decorative divider
      ctx.strokeStyle = "rgba(194, 139, 74, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(size / 2 - 80, topY + avatarSize + 80);
      ctx.lineTo(size / 2 + 80, topY + avatarSize + 80);
      ctx.stroke();

      // Main message
      ctx.fillStyle = "rgba(232, 211, 185, 1)";
      ctx.font = "italic 40px Georgia, Spectral, serif";
      ctx.textAlign = "center";
      
      // Word wrap the message
      const words = ad.message.split(" ");
      let line = "";
      const lines: string[] = [];
      const maxWidth = size - 140;
      
      for (const word of words) {
        const testLine = line + word + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && line !== "") {
          lines.push(line.trim());
          line = word + " ";
        } else {
          line = testLine;
        }
      }
      lines.push(line.trim());

      let messageY = 380;
      for (const l of lines) {
        ctx.fillText(l, size / 2, messageY);
        messageY += 55;
      }

      // Tagline
      ctx.fillStyle = "rgba(194, 139, 74, 0.9)";
      ctx.font = "italic 28px Georgia, Spectral, serif";
      ctx.fillText("Bridging ancient wisdom for modern day problems", size / 2, 660);

      // Target audience pills - two rows
      const tags = ad.tags;
      const pillHeight = 32;
      const pillPadding = 18;
      const pillGap = 12;
      const rowGap = 14;
      
      ctx.font = "16px Arial, sans-serif";
      
      // Split tags into two rows
      const row1 = tags.slice(0, 4);
      const row2 = tags.slice(4);
      
      const drawPillRow = (rowTags: string[], yPos: number) => {
        const pillWidths = rowTags.map(tag => ctx.measureText(tag).width + pillPadding * 2);
        const totalWidth = pillWidths.reduce((sum, w) => sum + w, 0) + pillGap * (rowTags.length - 1);
        let pillX = (size - totalWidth) / 2;
        
        for (let i = 0; i < rowTags.length; i++) {
          const tag = rowTags[i];
          const pw = pillWidths[i];
          
          // Pill background
          ctx.fillStyle = "rgba(194, 139, 74, 0.2)";
          ctx.strokeStyle = "rgba(194, 139, 74, 0.4)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(pillX, yPos - pillHeight / 2, pw, pillHeight, pillHeight / 2);
          ctx.fill();
          ctx.stroke();
          
          // Pill text
          ctx.fillStyle = "rgba(194, 139, 74, 1)";
          ctx.textAlign = "center";
          ctx.fillText(tag, pillX + pw / 2, yPos + 5);
          
          pillX += pw + pillGap;
        }
      };
      
      drawPillRow(row1, 720);
      if (row2.length > 0) {
        drawPillRow(row2, 720 + pillHeight + rowGap);
      }

      // CTA Button
      const btnWidth = 380;
      const btnHeight = 60;
      const btnX = size / 2 - btnWidth / 2;
      const btnY = 820;
      
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX + btnWidth, btnY + btnHeight);
      btnGradient.addColorStop(0, "#c28b4a");
      btnGradient.addColorStop(1, "#a67339");
      
      ctx.fillStyle = btnGradient;
      ctx.beginPath();
      ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 30);
      ctx.fill();

      // CTA text
      ctx.fillStyle = "#1a1610";
      ctx.font = "bold 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Chat now with Tejo", size / 2, btnY + 40);

      // Download
      const link = document.createElement("a");
      link.download = `tejo-ad-${ad.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      toast({
        title: "Downloaded!",
        description: `${ad.philosopher} ad image saved (1080×1080).`,
      });
    } catch (error) {
      console.error("Error downloading ad image:", error);
      toast({
        title: "Download failed",
        description: "Could not generate the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setDownloading(null);
    }
  };

  const downloadImage = async (card: QuoteCard) => {
    setDownloading(card.id);
    
    try {
      // Create a canvas for the Instagram-sized image (1080x1080)
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const size = 1080;
      canvas.width = size;
      canvas.height = size;

      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      const colors = getGradientColors(card.bgGradient);
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(0.5, colors[1]);
      gradient.addColorStop(1, colors[2]);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      // Add subtle pattern overlay
      ctx.fillStyle = "rgba(0,0,0,0.1)";
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * size, Math.random() * size, Math.random() * 100 + 50, 0, Math.PI * 2);
        ctx.fill();
      }

      // Load and draw avatar
      const avatar = new Image();
      avatar.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        avatar.onload = resolve;
        avatar.onerror = reject;
        avatar.src = card.avatar;
      });

      // Draw circular avatar
      const avatarSize = 180;
      const avatarX = size / 2 - avatarSize / 2;
      const avatarY = 100;
      
      ctx.save();
      ctx.beginPath();
      ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(avatar, avatarX, avatarY, avatarSize, avatarSize);
      ctx.restore();

      // Draw avatar border
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
      ctx.stroke();

      // Draw philosopher name
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = "bold 36px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(card.philosopher, size / 2, avatarY + avatarSize + 60);

      // Draw quote
      ctx.fillStyle = "white";
      ctx.font = "italic 48px Georgia, serif";
      ctx.textAlign = "center";
      
      // Word wrap the quote
      const words = card.quote.split(" ");
      let line = "";
      const lines: string[] = [];
      const maxWidth = size - 120;
      
      for (const word of words) {
        const testLine = line + word + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && line !== "") {
          lines.push(line.trim());
          line = word + " ";
        } else {
          line = testLine;
        }
      }
      lines.push(line.trim());

      // Draw quote marks
      ctx.font = "120px Georgia, serif";
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.fillText('"', 80, 450);
      ctx.fillText('"', size - 80, 700);

      // Draw quote lines
      ctx.font = "italic 48px Georgia, serif";
      ctx.fillStyle = "white";
      let quoteY = 480;
      for (const l of lines) {
        ctx.fillText(l, size / 2, quoteY);
        quoteY += 65;
      }

      // Draw modern application
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "32px Arial, sans-serif";
      
      const appWords = card.modernApplication.split(" ");
      let appLine = "";
      const appLines: string[] = [];
      const appMaxWidth = size - 160;
      
      for (const word of appWords) {
        const testLine = appLine + word + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > appMaxWidth && appLine !== "") {
          appLines.push(appLine.trim());
          appLine = word + " ";
        } else {
          appLine = testLine;
        }
      }
      appLines.push(appLine.trim());

      let appY = 820;
      for (const l of appLines) {
        ctx.fillText(l, size / 2, appY);
        appY += 45;
      }

      // Draw branding
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.font = "24px Arial, sans-serif";
      ctx.fillText("@tejoguru", size / 2, size - 40);

      // Download the image
      const link = document.createElement("a");
      link.download = `tejoguru-${card.philosopher.toLowerCase().replace(/\s+/g, "-")}-${card.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      toast({
        title: "Downloaded!",
        description: `Quote card from ${card.philosopher} saved.`,
      });
    } catch (error) {
      console.error("Error downloading image:", error);
      toast({
        title: "Download failed",
        description: "Could not generate the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setDownloading(null);
    }
  };

  const getGradientColors = (gradient: string): string[] => {
    const colorMap: Record<string, string[]> = {
      "from-amber-600 via-orange-500 to-red-500": ["#d97706", "#f97316", "#ef4444"],
      "from-indigo-600 via-purple-500 to-pink-500": ["#4f46e5", "#a855f7", "#ec4899"],
      "from-teal-600 via-cyan-500 to-blue-500": ["#0d9488", "#06b6d4", "#3b82f6"],
      "from-yellow-500 via-amber-400 to-orange-400": ["#eab308", "#fbbf24", "#fb923c"],
      "from-rose-600 via-pink-500 to-fuchsia-500": ["#e11d48", "#ec4899", "#d946ef"],
      "from-emerald-600 via-green-500 to-teal-500": ["#059669", "#22c55e", "#14b8a6"],
      "from-slate-700 via-zinc-600 to-gray-500": ["#334155", "#52525b", "#6b7280"],
      "from-sky-600 via-blue-500 to-indigo-500": ["#0284c7", "#3b82f6", "#6366f1"],
      "from-violet-600 via-purple-500 to-indigo-500": ["#7c3aed", "#a855f7", "#6366f1"],
      "from-orange-600 via-red-500 to-rose-500": ["#ea580c", "#ef4444", "#f43f5e"],
    };
    return colorMap[gradient] || ["#4f46e5", "#a855f7", "#ec4899"];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Instagram Quote Cards
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ancient wisdom for modern challenges. Download these Instagram-ready quote cards 
            and share timeless insights with your followers.
          </p>
        </div>
      </div>

      {/* Grid of cards */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCards.map((card) => {
            if (card.type === "ad") {
              const adCard = card as AdCard;
              // Ad card - same 1:1 ratio as quote posts
              return (
                <div
                  key={adCard.id}
                  className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ring-2 ring-primary/30"
                >
                  <div className="aspect-square relative bg-gradient-to-br from-[#1a1610] via-[#2a2218] to-[#1a1610]">
                    {/* Warm glow effect */}
                    <div className="absolute inset-0 bg-gradient-radial from-amber-600/10 via-amber-800/5 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-foreground">
                      {/* Logo + Avatar side by side */}
                      <div className="flex items-center gap-3 mb-3">
                        <img src={tejoLogo} alt="Tejo" className="w-14 h-14" />
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/50">
                          <img src={adCard.avatar} alt={adCard.philosopher} className="w-full h-full object-cover" />
                        </div>
                      </div>
                      
                      {/* Philosopher name */}
                      <p className="text-sm text-[hsl(40,35%,92%)]/80 mb-2">{adCard.philosopher}</p>
                      
                      {/* Divider */}
                      <div className="w-12 h-0.5 bg-primary/40 mb-4" />
                      
                      {/* Main message */}
                      <p className="text-lg italic font-heading text-center mb-3 text-[hsl(40,35%,92%)] leading-relaxed max-w-xs">
                        {adCard.message}
                      </p>
                      
                      {/* Tagline */}
                      <p className="text-sm text-primary/80 italic mb-3">
                        Bridging ancient wisdom for modern day problems
                      </p>
                      
                      {/* Target audience pills */}
                      <div className="flex flex-wrap justify-center gap-1.5 mb-4 max-w-[280px]">
                        {adCard.tags.map((tag) => (
                          <span key={tag} className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold">
                        Chat now with Tejo
                      </div>
                    </div>

                    {/* Download overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button
                        onClick={() => downloadAdImage(adCard)}
                        disabled={downloading === adCard.id}
                        className="bg-white text-black hover:bg-white/90"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {downloading === adCard.id ? "Generating..." : "Download Ad"}
                      </Button>
                    </div>
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                    AD
                  </div>
                </div>
              );
            }

            // Quote card
            const quoteCard = card as QuoteCard;
            return (
              <div
                key={quoteCard.id}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Card preview (1:1 aspect ratio for Instagram) */}
                <div className="aspect-square relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${quoteCard.bgGradient}`}
                  />
                  
                  {/* Content overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
                    {/* Avatar */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50 mb-3">
                      <img
                        src={quoteCard.avatar}
                        alt={quoteCard.philosopher}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Philosopher name */}
                    <p className="text-sm font-medium text-white/80 mb-4">
                      {quoteCard.philosopher}
                    </p>
                    
                    {/* Quote */}
                    <blockquote className="text-center mb-4">
                      <p className="text-lg font-serif italic leading-relaxed">
                        "{quoteCard.quote}"
                      </p>
                    </blockquote>
                    
                    {/* Modern application */}
                    <p className="text-sm text-white/80 text-center max-w-xs">
                      {quoteCard.modernApplication}
                    </p>
                  </div>

                  {/* Download overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      onClick={() => downloadImage(quoteCard)}
                      disabled={downloading === quoteCard.id}
                      className="bg-white text-black hover:bg-white/90"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {downloading === quoteCard.id ? "Generating..." : "Download for Instagram"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer note */}
      <div className="max-w-6xl mx-auto px-4 pb-12 text-center">
        <p className="text-sm text-muted-foreground">
          Images are generated at 1080×1080 pixels, optimized for Instagram posts.
        </p>
      </div>
    </div>
  );
};

export default Insta;
