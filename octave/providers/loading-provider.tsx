'use client';

import { useEffect, useState } from 'react';

interface LoadingProviderProps {
  children: React.ReactNode;
}

export default function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Ensure we're on client side and theme is ready
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100); // Small delay to ensure theme CSS is applied

    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          {/* Musical Loading Animation */}
          <div className="flex space-x-2">
            <div className="w-4 h-4 bg-primary rounded-full animate-bounce"></div>
            <div className="w-4 h-4 bg-secondary rounded-full animate-bounce delay-100"></div>
            <div className="w-4 h-4 bg-accent rounded-full animate-bounce delay-200"></div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">🎵</div>
            <p className="text-sm text-muted-foreground">Loading OctaveForALL...</p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}