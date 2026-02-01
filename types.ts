export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}
