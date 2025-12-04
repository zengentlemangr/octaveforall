'use client';

import React from 'react';
import LoadingProvider from './loading-provider';
import ThemeProvider from './theme-provider';

interface MasterProviderProps {
  children: React.ReactNode;
}

export default function MasterProvider({ children }: MasterProviderProps) {
  return (
    <LoadingProvider>
      <ThemeProvider>
        {/* All other providers will be added here */}
        {children}
      </ThemeProvider>
    </LoadingProvider>
  );
}