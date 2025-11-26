import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Music, Leaf, Video, Shirt, Calendar, ChevronLeft, ChevronRight, ChevronDown, Home as HomeIcon, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { useState, useEffect } from "react";

const SECTIONS = [
  "hero",
  "overview",
  "euro-rack",
  "herbal",
  "gate",
  "vestments",
  "circle-gate",
  "contact",
] as const;

type Section = typeof SECTIONS[number];

export default function Home() {
  const [currentSection, setCurrentSection] = useState<Section>("hero");
  const currentIndex = SECTIONS.indexOf(currentSection);

  const goToSection = (section: Section) => {
    setCurrentSection(section);
  };

  const goNext = () => {
    if (currentIndex < SECTIONS.length - 1) {
      setCurrentSection(SECTIONS[currentIndex + 1]);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentSection(SECTIONS[currentIndex - 1]);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="h-screen w-screen overflow-hidden relative">
      {/* Global Background Image */}
      <div className="fixed inset-0 bg-cover bg-center z-0" style={{ backgroundImage: 'url(/studio-background.jpg)' }} />
      <div className="fixed inset-0 bg-black/60 z-0" />
      {/* God Rays Effect */}
      <div className="fixed inset-0 z-0 opacity-30" style={{ 
        background: 'radial-gradient(ellipse at 50% 20%, rgba(200, 200, 220, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 60%, rgba(180, 180, 200, 0.1) 0%, transparent 40%)'
      }} />
      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/20" style={{ boxShadow: '0 4px 24px 0 rgba(255, 255, 255, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)' }}>
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={() => goToSection("hero")} 
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10" />}
              <span className="text-xl font-bold text-foreground">Metamaitreya</span>
            </button>
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => goToSection("overview")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "overview" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Divisions
              </button>
              <button
                onClick={() => goToSection("euro-rack")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "euro-rack" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Circuit Gate
              </button>
              <button
                onClick={() => goToSection("herbal")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "herbal" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Herbal Gate
              </button>
              <button
                onClick={() => goToSection("gate")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "gate" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Media Gate
              </button>
              <button
                onClick={() => goToSection("vestments")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "vestments" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Vestments
              </button>
              <button
                onClick={() => goToSection("circle-gate")}
                className={`text-sm font-medium transition-colors ${
                  currentSection === "circle-gate" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Circle Gate
              </button>
              <Button onClick={() => goToSection("contact")} size="sm">
                Contact
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Navigation Controls */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {SECTIONS.map((section, index) => {
          const isFirst = index === 0;
          const isLast = index === SECTIONS.length - 1;
          const isActive = currentSection === section;
          
          return (
            <button
              key={section}
              onClick={() => goToSection(section)}
              className={`transition-all ${
                isActive
                  ? "text-primary scale-125"
                  : "text-muted-foreground/40 hover:text-muted-foreground/70"
              }`}
              aria-label={`Go to ${section}`}
            >
              {isFirst ? (
                <HomeIcon className="w-5 h-5" />
              ) : isLast ? (
                <Mail className="w-5 h-5" />
              ) : (
                <div className="w-3 h-3 rounded-full bg-current" />
              )}
            </button>
          );
        })}
      </div>

      {/* Previous/Next Buttons */}
      {currentIndex > 0 && (
        <button
          onClick={goPrev}
          className="fixed left-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
          aria-label="Previous section"
        >
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
      )}

      {currentIndex < SECTIONS.length - 1 && (
        <button
          onClick={goNext}
          className="fixed right-6 bottom-6 z-40 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors animate-bounce"
          aria-label="Next section"
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </button>
      )}

      {/* Sections Container */}
      <div className="h-full w-full transition-transform duration-500 ease-in-out relative z-10">
        {/* Hero Section */}
        {currentSection === "hero" && (
          <section className="h-full w-full flex items-center justify-center relative overflow-hidden">
            <div className="container relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                  Building the Future Through Creativity
                </h1>
                <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed drop-shadow-lg">
                  Metamaitreya is a multifaceted creative enterprise spanning music technology, natural wellness, media production, tactical vestment design, and transformative events.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={goNext} className="text-lg text-white bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/30 transition-all duration-300 hover:scale-105" style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.15), inset 0 1px 0 0 rgba(255, 255, 255, 0.3)' }}>
                    Explore Our Divisions
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => goToSection("contact")} className="text-lg text-white bg-white/5 hover:bg-white/10 backdrop-blur-xl border-white/30 transition-all duration-300 hover:scale-105" style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                    Get in Touch
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Divisions Overview */}
        {currentSection === "overview" && (
          <section className="h-full w-full flex items-center justify-center pt-20 pb-8 overflow-y-auto">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">Our Five Divisions</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Each division represents a unique facet of our creative vision, unified by innovation and excellence.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" onClick={() => goToSection("euro-rack")} style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Music className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Circuit Gate</h3>
                    <p className="text-sm text-muted-foreground mb-2">Synthesizer Modules</p>
                    <p className="text-sm text-muted-foreground">
                      Modular synthesizer components for electronic music production.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" onClick={() => goToSection("herbal")} style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Herbal Gate</h3>
                    <p className="text-sm text-muted-foreground mb-2">Natural Wellness</p>
                    <p className="text-sm text-muted-foreground">
                      Handcrafted perfumes, incenses, and herbal medicines.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" onClick={() => goToSection("gate")} style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Video className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Media Gate</h3>
                    <p className="text-sm text-muted-foreground mb-2">Visual Media & Publishing</p>
                    <p className="text-sm text-muted-foreground">
                      Content creation across all platforms and media.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" onClick={() => goToSection("vestments")} style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Shirt className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Vestments Gate</h3>
                    <p className="text-sm text-muted-foreground mb-2">Tactical Clothing</p>
                    <p className="text-sm text-muted-foreground">
                      Ergonomic designs with concealed carry functionality.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" onClick={() => goToSection("circle-gate")} style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Circle Gate</h3>
                    <p className="text-sm text-muted-foreground mb-2">Events & Festivals</p>
                    <p className="text-sm text-muted-foreground">
                      Wellness events, music festivals, and gatherings.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )}

        {/* Euro Rack Division */}
        {currentSection === "euro-rack" && (
          <section className="h-full w-full flex items-center justify-center pt-20 overflow-y-auto">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Music className="w-4 h-4" />
                    Division One
                  </div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Circuit Gate</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Our Circuit Gate division specializes in creating high-quality modular synthesizer components that empower musicians and sound designers to craft unique electronic music. Like guitar pedals for synthesizers, our modules offer endless sonic possibilities for creative expression.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We design and manufacture precision-engineered modules that integrate seamlessly into Eurorack systems, providing artists with the tools to explore new dimensions of sound.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl aspect-square flex items-center justify-center">
                  <Music className="w-32 h-32 text-primary/40" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Herbal Essences Division */}
        {currentSection === "herbal" && (
          <section className="h-full w-full flex items-center justify-center pt-20 overflow-y-auto">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="order-2 lg:order-1 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl aspect-square flex items-center justify-center">
                  <Leaf className="w-32 h-32 text-primary/40" />
                </div>
                <div className="order-1 lg:order-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Leaf className="w-4 h-4" />
                    Division Two
                  </div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Herbal Gate</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Our Herbal Gate division honors ancient traditions of natural wellness through handcrafted perfumes, incenses, and herbal medicines. Each product is carefully formulated using time-tested botanical knowledge.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We believe in the power of nature to heal, inspire, and transform. Our artisanal approach ensures that every incense captures the pure vitality of its botanical sources.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Gate Division */}
        {currentSection === "gate" && (
          <section className="h-full w-full flex items-center justify-center pt-20 overflow-y-auto">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Video className="w-4 h-4" />
                    Division Three
                  </div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Media Gate</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Media Gate is our comprehensive visual media and publishing division, creating content across all digital platforms. From TikTok and Instagram to Twitch streaming and YouTube, we produce engaging visual narratives.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Our work spans short films, music production, field recording samples, and print media. We combine technical excellence with artistic vision to tell stories that matter.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl aspect-square flex items-center justify-center">
                  <Video className="w-32 h-32 text-primary/40" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Vestments Division */}
        {currentSection === "vestments" && (
          <section className="h-full w-full flex items-center justify-center pt-20 overflow-y-auto">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="order-2 lg:order-1 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl aspect-square flex items-center justify-center">
                  <Shirt className="w-32 h-32 text-primary/40" />
                </div>
                <div className="order-1 lg:order-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Shirt className="w-4 h-4" />
                    Division Four
                  </div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Vestments Gate</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Vestments reimagines clothing design through the lens of ergonomics, comfort, and tactical functionality. Our garments feature innovative concealed carry solutions and strategic storage systems.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Every piece is engineered for real-world use, combining technical fabrics with thoughtful design details that adapt to your lifestyle.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Circle Gate Division */}
        {currentSection === "circle-gate" && (
          <section className="h-full w-full flex items-center justify-center pt-20 overflow-y-auto">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Calendar className="w-4 h-4" />
                    Division Five
                  </div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Circle Gate</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Circle Gate produces transformative events that bring communities together through wellness, music, and shared experiences. From intimate wellness gatherings to large-scale music festivals.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Our events are carefully curated to foster authentic human connection and creative expression. We handle every aspect of production, ensuring each event becomes a memorable journey.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl aspect-square flex items-center justify-center">
                  <Calendar className="w-32 h-32 text-primary/40" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        {currentSection === "contact" && (
          <section className="h-full w-full flex items-center justify-center pt-20 pb-8 overflow-y-auto">
            <div className="container">
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-foreground mb-6">Get in Touch</h2>
                  <p className="text-lg text-muted-foreground">
                    Ready to collaborate or learn more about our divisions? We'd love to hear from you.
                  </p>
                </div>
                <Card className="bg-white/5 backdrop-blur-xl border-white/20 shadow-lg" style={{ boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)' }}>
                  <CardContent className="pt-6">
                    <ContactForm />
                  </CardContent>
                </Card>
                <div className="mt-8 text-center">
                  <div className="flex items-center justify-center gap-3 text-muted-foreground">
                    {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-6 w-6" />}
                    <span className="text-sm">Building the Future Through Creativity</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
