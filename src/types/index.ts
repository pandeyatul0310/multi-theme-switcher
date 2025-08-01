export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export type ThemeType = 'theme1' | 'theme2' | 'theme3';

export interface ThemeContextType {
  currentTheme: ThemeType;
  switchTheme: (theme: ThemeType) => void;
}

export interface FormData {
  name: string;
  email: string;
  message: string;
}