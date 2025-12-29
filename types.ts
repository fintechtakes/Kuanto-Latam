
export type Locale = 'en' | 'es';

export interface Country {
  code: string;
  name: string;
  currency: string;
  flag: string;
}

export interface Provider {
  id: string;
  name: string;
  logo: string;
  affiliateUrl: string;
}

export interface Quote {
  providerId: string;
  providerName: string;
  fee: number;
  exchangeRate: number;
  recipientAmount: number;
  deliveryTime: string;
  speedCategory: 'instant' | 'same-day' | '1-3 days' | '3-5 days';
  totalCostPercentage: number;
}

export interface ComparisonSearch {
  origin: string;
  destination: string;
  amount: number;
}
