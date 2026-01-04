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
  id: "ad";
  type: "ad";
}

type CardType = QuoteCard | AdCard;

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

// Philosophers for the ad with positions (Apple Watch honeycomb style)
const adPhilosophers = [
  { name: "Buddha", avatar: buddha, x: 50, y: 45, size: 1 },
  { name: "Vivekananda", avatar: vivekananda, x: 75, y: 25, size: 0.8 },
  { name: "Vemana", avatar: vemana, x: 25, y: 25, size: 0.7 },
  { name: "Gita", avatar: gita, x: 80, y: 65, size: 0.6 },
  { name: "Chanakya", avatar: chanakya, x: 20, y: 65, size: 0.65 },
  { name: "Kabir", avatar: kabir, x: 50, y: 80, size: 0.55 },
];

// Filler circles for the honeycomb effect
const adFillerCircles = [
  { x: 10, y: 15, size: 0.25, color: "rgba(194, 139, 74, 0.3)" },
  { x: 90, y: 20, size: 0.2, color: "rgba(180, 120, 60, 0.25)" },
  { x: 5, y: 50, size: 0.18, color: "rgba(200, 150, 90, 0.2)" },
  { x: 95, y: 45, size: 0.22, color: "rgba(170, 110, 50, 0.25)" },
  { x: 35, y: 15, size: 0.15, color: "rgba(190, 130, 70, 0.2)" },
  { x: 65, y: 15, size: 0.12, color: "rgba(185, 125, 65, 0.25)" },
  { x: 8, y: 80, size: 0.16, color: "rgba(195, 135, 75, 0.2)" },
  { x: 92, y: 85, size: 0.14, color: "rgba(175, 115, 55, 0.25)" },
  { x: 38, y: 60, size: 0.12, color: "rgba(188, 128, 68, 0.2)" },
  { x: 62, y: 55, size: 0.1, color: "rgba(182, 122, 62, 0.2)" },
];

// Combined cards with ad as first item
const allCards: CardType[] = [
  { id: "ad", type: "ad" },
  ...quotes,
];

const Insta = () => {
  const [downloading, setDownloading] = useState<number | "ad" | null>(null);

  const downloadAdImage = async () => {
    setDownloading("ad");
    
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Taller format for Instagram (4:5 ratio)
      const width = 1080;
      const height = 1350;
      canvas.width = width;
      canvas.height = height;

      // Warm, earthy background matching Tejo theme
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#1a1610"); // dark earthy
      gradient.addColorStop(0.5, "#2a2218"); // warm brown
      gradient.addColorStop(1, "#1a1610");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Add warm glow effect in center
      const radialGlow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height / 2);
      radialGlow.addColorStop(0, "rgba(194, 139, 74, 0.12)"); // warm amber
      radialGlow.addColorStop(0.5, "rgba(194, 139, 74, 0.05)");
      radialGlow.addColorStop(1, "transparent");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Decorative subtle circles
      ctx.strokeStyle = "rgba(194, 139, 74, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 250 + i * 100, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Load logo
      const logo = new Image();
      logo.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        logo.onload = resolve;
        logo.onerror = reject;
        logo.src = tejoLogo;
      });

      // Load philosopher avatars
      const avatarImages: HTMLImageElement[] = [];
      for (const phil of adPhilosophers) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = phil.avatar;
        });
        avatarImages.push(img);
      }

      // BACKGROUND: Full honeycomb covering entire canvas
      // Draw filler circles first
      for (const filler of adFillerCircles) {
        const fx = (filler.x / 100) * width;
        const fy = (filler.y / 100) * height;
        const fSize = filler.size * 100;
        
        ctx.beginPath();
        ctx.arc(fx, fy, fSize, 0, Math.PI * 2);
        ctx.fillStyle = filler.color;
        ctx.fill();
      }

      // Draw philosopher avatars spread across canvas
      const baseAvatarSize = 140;
      
      avatarImages.forEach((img, i) => {
        const phil = adPhilosophers[i];
        const px = (phil.x / 100) * width;
        const py = (phil.y / 100) * height;
        const avatarSize = baseAvatarSize * phil.size;
        
        ctx.save();
        
        // Warm glow behind avatar
        const avatarGlow = ctx.createRadialGradient(px, py, avatarSize / 2 - 15, px, py, avatarSize / 2 + 30);
        avatarGlow.addColorStop(0, "rgba(194, 139, 74, 0.4)");
        avatarGlow.addColorStop(1, "transparent");
        ctx.fillStyle = avatarGlow;
        ctx.fillRect(px - avatarSize, py - avatarSize, avatarSize * 2, avatarSize * 2);
        
        // Circular clip
        ctx.beginPath();
        ctx.arc(px, py, avatarSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.globalAlpha = 0.4 + phil.size * 0.5;
        ctx.drawImage(img, px - avatarSize / 2, py - avatarSize / 2, avatarSize, avatarSize);
        ctx.globalAlpha = 1;
        ctx.restore();

        // Border with opacity based on size
        ctx.strokeStyle = `rgba(194, 139, 74, ${0.2 + phil.size * 0.4})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, avatarSize / 2, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Helper function to draw glass panel
      const drawGlassPanel = (x: number, y: number, w: number, h: number, radius: number) => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, radius);
        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      };

      // TOP GLASS PANEL - Logo & Tagline
      const topPanelW = 500;
      const topPanelH = 220;
      const topPanelX = width / 2 - topPanelW / 2;
      const topPanelY = 60;
      
      drawGlassPanel(topPanelX, topPanelY, topPanelW, topPanelH, 30);
      
      // Logo
      const logoSize = 80;
      ctx.drawImage(logo, width / 2 - logoSize / 2, topPanelY + 25, logoSize, logoSize);
      
      // Tagline
      ctx.fillStyle = "rgba(232, 211, 185, 1)";
      ctx.font = "italic 300 42px Georgia, Spectral, serif";
      ctx.textAlign = "center";
      ctx.fillText("Ancient Wisdom", width / 2, topPanelY + 145);
      ctx.fillText("for Modern Hearts", width / 2, topPanelY + 195);

      // MIDDLE GLASS PANEL - Description
      const midPanelW = 800;
      const midPanelH = 340;
      const midPanelX = width / 2 - midPanelW / 2;
      const midPanelY = 480;
      
      drawGlassPanel(midPanelX, midPanelY, midPanelW, midPanelH, 30);
      
      ctx.fillStyle = "rgba(194, 139, 74, 1)";
      ctx.font = "bold 30px Georgia, Spectral, serif";
      ctx.fillText("With Tejo, you can talk to", width / 2, midPanelY + 50);
      ctx.fillText("Swami Vivekananda & Chanakya", width / 2, midPanelY + 90);
      
      ctx.fillStyle = "rgba(232, 211, 185, 0.95)";
      ctx.font = "26px Courier, Cutive Mono, monospace";
      ctx.fillText("and get solutions for any", width / 2, midPanelY + 140);
      ctx.fillText("situation in your life.", width / 2, midPanelY + 175);
      
      ctx.fillStyle = "rgba(194, 139, 74, 0.9)";
      ctx.font = "italic 24px Georgia, serif";
      ctx.fillText("Until now, you studied the Gita.", width / 2, midPanelY + 230);
      ctx.fillText("Now, learn to use it practically", width / 2, midPanelY + 265);
      ctx.fillText("with AI consultation.", width / 2, midPanelY + 300);

      // BOTTOM GLASS PANEL - Features & CTA
      const botPanelW = 700;
      const botPanelH = 280;
      const botPanelX = width / 2 - botPanelW / 2;
      const botPanelY = 1000;
      
      drawGlassPanel(botPanelX, botPanelY, botPanelW, botPanelH, 30);
      
      // Features
      ctx.fillStyle = "rgba(194, 139, 74, 0.95)";
      ctx.font = "24px Georgia, serif";
      ctx.fillText("✦ Guidance for career, relationships & life", width / 2, botPanelY + 50);
      ctx.fillText("✦ Timeless philosophy, modern answers", width / 2, botPanelY + 85);
      ctx.fillText("✦ Free. Private. Always available.", width / 2, botPanelY + 120);

      // CTA Button
      const btnWidth = 380;
      const btnHeight = 60;
      const btnX = width / 2 - btnWidth / 2;
      const btnY = botPanelY + 150;
      
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX + btnWidth, btnY + btnHeight);
      btnGradient.addColorStop(0, "#c28b4a");
      btnGradient.addColorStop(1, "#a67339");
      
      ctx.fillStyle = btnGradient;
      ctx.beginPath();
      ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 30);
      ctx.fill();

      ctx.fillStyle = "#1a1610";
      ctx.font = "bold 24px Georgia, serif";
      ctx.fillText("Chat with AI Guru →", width / 2, btnY + 40);

      // Handle
      ctx.fillStyle = "rgba(194, 139, 74, 0.6)";
      ctx.font = "18px Courier, monospace";
      ctx.fillText("tejo.ai  •  @tejoguru", width / 2, botPanelY + 260);

      // Download
      const link = document.createElement("a");
      link.download = "tejo-ad-instagram.png";
      link.href = canvas.toDataURL("image/png");
      link.click();

      toast({
        title: "Downloaded!",
        description: "Tejo ad image saved (1080×1350).",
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
              // Ad card - taller format (4:5 ratio)
              return (
                <div
                  key="ad"
                  className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ring-2 ring-primary/30 sm:row-span-2"
                >
                  <div className="aspect-[4/5] relative bg-gradient-to-br from-[#1a1610] via-[#2a2218] to-[#1a1610] overflow-hidden">
                    {/* Warm glow effect */}
                    <div className="absolute inset-0 bg-gradient-radial from-amber-600/10 via-amber-800/5 to-transparent" />
                    
                    {/* BACKGROUND: Full honeycomb avatars */}
                    <div className="absolute inset-0">
                      {/* Filler circles */}
                      {adFillerCircles.map((filler, i) => (
                        <div
                          key={`filler-${i}`}
                          className="absolute rounded-full"
                          style={{
                            left: `${filler.x}%`,
                            top: `${filler.y}%`,
                            width: `${filler.size * 80}px`,
                            height: `${filler.size * 80}px`,
                            transform: 'translate(-50%, -50%)',
                            backgroundColor: filler.color,
                          }}
                        />
                      ))}
                      
                      {/* Philosopher avatars */}
                      {adPhilosophers.map((phil) => (
                        <div
                          key={phil.name}
                          className="absolute rounded-full overflow-hidden border-2 border-primary/40"
                          style={{
                            left: `${phil.x}%`,
                            top: `${phil.y}%`,
                            width: `${phil.size * 70}px`,
                            height: `${phil.size * 70}px`,
                            transform: 'translate(-50%, -50%)',
                            opacity: 0.4 + phil.size * 0.4,
                            zIndex: Math.round(phil.size * 10),
                          }}
                        >
                          <img src={phil.avatar} alt={phil.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    
                    {/* FOREGROUND: Glass-blurred text panels */}
                    <div className="absolute inset-0 flex flex-col items-center justify-between p-4">
                      {/* Top glass panel - Logo & Tagline */}
                      <div className="backdrop-blur-md bg-black/30 rounded-2xl px-4 py-3 border border-white/10">
                        <img src={tejoLogo} alt="Tejo" className="w-10 h-10 mx-auto mb-2" />
                        <p className="text-base italic font-heading text-center text-[hsl(40,35%,92%)]">Ancient Wisdom</p>
                        <p className="text-base italic font-heading text-center text-[hsl(40,35%,92%)]">for Modern Hearts</p>
                      </div>
                      
                      {/* Middle glass panel - Description */}
                      <div className="backdrop-blur-md bg-black/40 rounded-2xl px-4 py-3 border border-white/10 max-w-[90%]">
                        <p className="text-[10px] font-heading font-bold text-primary text-center mb-1">
                          With Tejo, you can talk to<br />
                          Swami Vivekananda & Chanakya
                        </p>
                        <p className="text-[9px] font-mono text-[hsl(40,35%,92%)]/90 text-center mb-2">
                          and get solutions for any<br />
                          situation in your life.
                        </p>
                        <p className="text-[8px] italic font-heading text-primary/80 text-center">
                          Until now, you studied the Gita.<br />
                          Now, learn to use it practically<br />
                          with AI consultation.
                        </p>
                      </div>
                      
                      {/* Bottom glass panel - Features & CTA */}
                      <div className="backdrop-blur-md bg-black/40 rounded-2xl px-4 py-3 border border-white/10">
                        <div className="text-[9px] text-primary/90 space-y-0.5 mb-3 text-center">
                          <p>✦ Guidance for career, relationships & life</p>
                          <p>✦ Timeless philosophy, modern answers</p>
                          <p>✦ Free. Private. Always available.</p>
                        </div>
                        
                        <div className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold text-center">
                          Chat with AI Guru →
                        </div>
                        
                        <p className="text-[8px] text-primary/50 mt-2 font-mono text-center">tejo.ai • @tejoguru</p>
                      </div>
                    </div>

                    {/* Download overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                      <Button
                        onClick={downloadAdImage}
                        disabled={downloading === "ad"}
                        className="bg-white text-black hover:bg-white/90"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {downloading === "ad" ? "Generating..." : "Download Ad (1080×1350)"}
                      </Button>
                    </div>
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium z-10">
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
