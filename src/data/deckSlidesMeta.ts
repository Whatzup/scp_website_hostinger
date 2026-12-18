import { COMPANY } from '../config/company';

interface DeckSlideMeta {
  theme: 'dark' | 'light';
  category: string;
  title: string;
}

export const DECK_SLIDES_META: DeckSlideMeta[] = [
  { theme: 'dark', category: 'Welcome Presentation', title: COMPANY.shortName.toUpperCase() },
  { theme: 'light', category: 'Company Snapshot', title: 'A Dependable HVAC Partner' },
  { theme: 'light', category: 'We Support', title: 'Complete HVAC Support' },
  { theme: 'dark', category: 'Selected Project Gallery', title: 'On-Site Execution Showcase' },
  { theme: 'light', category: 'Product Portfolio', title: 'Bespoke Engineering Product Line' },
  { theme: 'dark', category: 'Achievements', title: 'Hallmarks of Our Work' },
  { theme: 'light', category: 'Working Process', title: 'From Inquiry to Commissioning' },
  { theme: 'light', category: 'Our Services', title: 'Commercial HVAC Solutions Catalog' },
  { theme: 'light', category: 'Why Choose Us?', title: 'Clean Process. Better Outcome.' },
  { theme: 'light', category: 'Industries Served', title: 'Targeted High-Efficiency Solutions' },
  { theme: 'light', category: 'Selected Work References', title: 'On-Site Commissioning List' },
  { theme: 'dark', category: 'SLA Support Desk', title: 'Contact Us' },
  { theme: 'light', category: 'Summary', title: 'Slide Deck Complete' },
];
