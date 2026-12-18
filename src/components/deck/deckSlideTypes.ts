import type React from 'react';

export interface DeckSlide {
  id: number;
  title: string;
  theme: 'dark' | 'light';
  category: string;
  content: React.ReactNode;
}
