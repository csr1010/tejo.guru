import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Sparkles, BookOpen, Brain, Heart } from "lucide-react";
import tejoLogo from "@/assets/tejo-logo.png";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-body text-sm">Back</span>
          </button>
          <div className="flex items-center gap-2">
            <img src={tejoLogo} alt="Tejo" className="w-6 h-6" />
            <span className="font-heading text-lg tracking-wide">Tejo</span>
          </div>
          <div className="w-16" /> {/* Spacer for alignment */}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <h1 className="font-heading text-2xl md:text-3xl text-center mb-12">
            Sacred Teachings From Gurus for Today's World
          </h1>

          {/* Content Sections */}
          <div className="space-y-8 font-body text-foreground/80 leading-relaxed">
            {/* Section 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <p>
                Many great philosophers have shared their teachings which are time-tested and apply to any generation, as the core fundamental human emotions remain the same.
              </p>
            </div>

            {/* Section 2 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <p>
                We might be in the modern AI era with the most advanced technology around us, but we can still gain insights and value from those sacred teachings that today's generation often ignores.
              </p>
            </div>

            {/* Section 3 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <p>
                We got curious about many philosophers and yogis who had written verses by dedicating their lives to providing moral values.
              </p>
            </div>

            {/* Section 4 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p>
                  But those teachings are ignored because people don't know what they mean and how to apply them in their lives. One can't memorize every teaching and know when to apply them—and with AI, that's now possible.
                </p>
              </div>
            </div>

            {/* How it works */}
            <div className="mt-12 p-6 bg-muted/30 rounded-lg border border-border">
              <h2 className="font-heading text-xl mb-4 text-center">How It Works</h2>
              <p className="text-center">
                You describe a situation and we provide guidance based on the teachings through our <strong>4-stage questionnaire framework</strong>—from learning about your situation to providing actionable guidance.
              </p>
            </div>

            {/* Contact */}
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-3">Have feedback? We'd love to hear from you.</p>
              <a
                href="mailto:admin@tejo.guru"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Mail className="w-4 h-4" />
                admin@tejo.guru
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[hsl(var(--footer-bg))] text-foreground px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-body text-muted-foreground/60 text-xs">
            © 2025 Tejo. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
