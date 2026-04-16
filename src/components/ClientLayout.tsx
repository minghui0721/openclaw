'use client';

import { LanguageProvider } from '@/contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';
import { ReactNode } from 'react';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <LanguageToggle />
      {children}
    </LanguageProvider>
  );
}
