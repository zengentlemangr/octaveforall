'use client';

import { useTheme } from '../providers/theme-provider';

const themes = [
  { value: 'light', label: 'Light', emoji: '☀️' },
  { value: 'dark', label: 'Dark', emoji: '🌙' },
  { value: 'classical', label: 'Classical', emoji: '🎻' },
  { value: 'jazz', label: 'Jazz', emoji: '🎷' },
  { value: 'rock', label: 'Rock', emoji: '🎸' },
  { value: 'ambient', label: 'Ambient', emoji: '🌸' },
] as const;

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed top-2 right-2 sm:top-4 sm:right-4 z-50">
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as typeof theme)}
        className="px-2 py-1 sm:px-3 sm:py-2 bg-card/95 backdrop-blur-sm border border-border rounded-md text-foreground shadow-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm"
      >
        {themes.map(({ value, label, emoji }) => (
          <option key={value} value={value}>
            {emoji} {label}
          </option>
        ))}
      </select>
    </div>
  );
}