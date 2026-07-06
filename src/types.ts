/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Desserts' | 'Drinks';
  price: number;
  description: string;
  image: string;
  tags: string[]; // e.g., ["Vegan", "Gluten-Free", "Nut-Free", "Warm", "Iced"]
  chefRecommendation?: boolean;
}

export interface Cat {
  id: string;
  name: string;
  age: number | string; // e.g. 2 or "6 months"
  breed: string;
  favoriteSnack: string;
  personality: string; // e.g. "Sleepy", "Playful", "Sweet", "Sassy"
  bio: string;
  image: string;
  purrCount: number;
  lovePoints: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  text: string;
  date: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
}

export interface CafeEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  price: number;
  image: string;
  category: 'Workshop' | 'Social' | 'Adoption' | 'Relaxation';
  spotsLeft: number;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'Cats' | 'Food' | 'Interior' | 'Moments';
  caption: string;
}
