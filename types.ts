
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface SiteSettings {
  siteName: string;
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  guaranteeText: string;
  invertLogoInFooter?: boolean;
  // Video Management Fields
  videoSourceType: 'youtube' | 'direct';
  videoValue: string; // YouTube ID or Direct URL
  // Firebase Sync
  firebaseConfig?: FirebaseConfig;
  // Netlify Deployment
  netlifyWebhookUrl?: string;
}

export interface PageContent {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  heroImage?: string;
  generatedImageUrl?: string;
  content: string;
  seoTitle?: string;
  seoDescription?: string;
  isPublished: boolean;
  sectionOrder?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  subject: string;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName?: string;
}

export interface FAQ {
  id: string;
  q: string;
  a: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: string;
  size?: string;
  price?: string;
  desc: string;
  isPremium: boolean;
  fileUrl?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  popular: boolean;
  stripeUrl: string;
  category?: 'standard' | 'enhanced' | 'multi' | 'custom';
}

export interface LegalContent {
  id: string;
  title: string;
  subtitle: string;
  content: string;
}

export interface Enquiry {
  id: string;
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  yearGroup: string;
  subject: string;
  message: string;
  status: 'new' | 'contacted' | 'booked' | 'closed';
  createdAt: string;
}

export interface Booking {
  id: string;
  enquiryId?: string;
  subject: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface CMSState {
  settings: SiteSettings;
  pages: PageContent[];
  legalPages: LegalContent[];
  enquiries: Enquiry[];
  bookings: Booking[];
  testimonials: Testimonial[];
  stats: Stat[];
  benefits: Benefit[];
  faqs: FAQ[];
  resources: ResourceItem[];
  pricing: PricingPackage[];
}
