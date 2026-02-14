export enum MenuCategory {
  ALL = 'ALL',
  COFFEE = 'COFFEE',
  TEA = 'TEA',
  SWEETS = 'SWEETS',
  FOOD = 'FOOD'
}

export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: number;
  category: MenuCategory;
  imageUrl: string;
  isRecommended?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}