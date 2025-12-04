import ThemeSwitcher from '../../components/theme-switcher';
import OctaveGame from './components/OctaveGame';

export default function OctaveForALL() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ThemeSwitcher />
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center md:text-left">
          🎵 Octave For All
        </h1>
        <div className="max-w-4xl mx-auto">
          <OctaveGame />
        </div>
      </main>
    </div>
  );
}