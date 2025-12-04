import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "../components/theme-switcher";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-primary rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border-4 border-secondary rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 border-4 border-accent rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-40 right-1/3 w-16 h-16 border-4 border-ring rounded-full animate-pulse delay-1500"></div>
      </div>

      {/* Theme Switcher */}
      <ThemeSwitcher />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 py-16">
        {/* Musical Notes Animation */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 text-6xl opacity-10 animate-bounce delay-100">♪</div>
          <div className="absolute top-1/3 right-1/4 text-4xl opacity-10 animate-bounce delay-700">♫</div>
          <div className="absolute bottom-1/3 left-1/3 text-5xl opacity-10 animate-bounce delay-500">♪</div>
          <div className="absolute bottom-1/4 right-1/3 text-3xl opacity-10 animate-bounce delay-1200">♫</div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo/Title */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4 animate-fade-in leading-tight">
              OctaveForALL
            </h1>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in delay-200 px-4">
            Master the <span className="font-semibold text-primary">octave</span> through interactive music games.
            Learn notes, intervals, and rhythms with falling notes and guided lessons.
          </p>

          {/* CTA Button */}
          <div className="mb-12 md:mb-16 animate-fade-in delay-400">
            <Link
              href="/octaveforall"
              className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
            >
              <span className="mr-2 text-lg">🎵</span>
              Start Your Musical Journey
              <span className="ml-2 text-lg">🎼</span>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-3xl mx-auto animate-fade-in delay-600">
            <div className="p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-colors">
              <div className="text-3xl mb-4">🎹</div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">Interactive Games</h3>
              <p className="text-sm text-muted-foreground">Learn through fun, engaging musical challenges</p>
            </div>

            <div className="p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-secondary/50 transition-colors">
              <div className="text-3xl mb-4">📈</div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">Progressive Learning</h3>
              <p className="text-sm text-muted-foreground">Master concepts step by step, from basics to advanced</p>
            </div>

            <div className="p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">Beautiful Themes</h3>
              <p className="text-sm text-muted-foreground">Enjoy learning with musical-inspired visual themes</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-xs text-muted-foreground">
          Made with 🎵 for music lovers everywhere
        </p>
      </footer>
    </div>
  );
}
