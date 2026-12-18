export interface Booking {
  id: string;
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
  leadFor?: string;
  status: string;
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  serviceType: string;
  date: string;
  isCustom?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Services' | 'Pricing' | 'Emergency' | 'Maintenance';
}

export interface Article {
  id: string;
  category: string;
  title: string;
  description: string;
  readTime: string;
  content: string;
  imageUrl: string;
  date: string;
}
