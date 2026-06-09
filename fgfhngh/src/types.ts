export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  highlights?: string[];
  price: string;
  duration?: string;
  image: string;
  tag?: string;
  pricingNotes?: string[];
  travelFeeNote?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  carModel: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  carMakeModel: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export interface QuoteForm {
  name: string;
  email: string;
  phone: string;
  carMakeModel: string;
  serviceId: string;
  condition: string;
  notes: string;
}
