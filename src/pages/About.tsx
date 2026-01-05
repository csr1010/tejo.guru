import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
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
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <h1 className="font-heading text-2xl md:text-3xl text-center mb-12">
            About Us
          </h1>

          {/* Content */}
          <div className="space-y-6 font-heading font-extralight text-foreground/90 leading-relaxed text-xl md:text-2xl">
            <p>
              From very old times, many great thinkers and saints tried to help people live better lives. They spoke about how to handle fear, anger, confusion, success, failure, and relationships. Even today, we all face the same feelings.
            </p>

            <p>
              We live in a world full of modern technology, but inside, we are still the same humans. We feel stress, doubt, pressure, love, and hope just like people did long ago. Their teachings were not written just to be read. They were meant to be used in real life.
            </p>

            <h2 className="text-xl md:text-2xl pt-4">Tejo started with our curiosity.</h2>

            <p>
              We kept going back to the Bhagavad Gita, Chanakya Niti, the poems of Vemana, the wisdom in Sumati Satakam, and the words of Swami Vivekananda. These teachings felt powerful, but we often didn't know how to apply them when real problems came into our lives.
            </p>

            <p>
              When you are confused about your career, relationships, or yourself, it is not easy to remember the right verse at the right time.
            </p>

            <h2 className="text-xl md:text-2xl pt-4">That is where the idea of Tejo came from.</h2>

            <p>
              We felt that AI can help bring this wisdom closer to daily life. Not to replace your thinking, but to support you. Tejo listens to your problems and guides you using ancient teachings in a simple and practical way.
            </p>

            <p>
              Tejo is here to be your quiet companion. To help you feel less alone. To give you clear and useful guidance when life feels difficult.
            </p>

            <p className="pt-4 text-primary/90">
              Our hope is that Tejo will help you feel happier, more confident, and more peaceful in your everyday life.
            </p>

            {/* Contact */}
            <div className="mt-12 pt-8 border-t border-border text-center">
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
