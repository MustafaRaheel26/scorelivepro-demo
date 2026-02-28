/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language, Category, Allergen, Dish, Restaurant } from './types';

export const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'EN', name: 'English' },
  { code: 'IT', name: 'Italiano' },
  { code: 'FR', name: 'Français' },
  { code: 'DE', name: 'Deutsch' },
  { code: 'ES', name: 'Español' },
];

export const CATEGORIES: Category[] = [
  { id: 'starters', label: { EN: 'Starters', IT: 'Antipasti', FR: 'Entrées', DE: 'Vorspeisen', ES: 'Entrantes' } },
  { id: 'pasta', label: { EN: 'Pasta', IT: 'Primi Piatti', FR: 'Pâtes', DE: 'Pasta', ES: 'Pasta' } },
  { id: 'mains', label: { EN: 'Mains', IT: 'Secondi Piatti', FR: 'Plats', DE: 'Hauptgerichte', ES: 'Principales' } },
  { id: 'desserts', label: { EN: 'Desserts', IT: 'Dolci', FR: 'Desserts', DE: 'Desserts', ES: 'Postres' } },
];

export const ALLERGENS: Allergen[] = [
  { id: 'GF', label: 'Gluten Free' },
  { id: 'V', label: 'Vegetarian' },
  { id: 'DF', label: 'Dairy Free' },
  { id: 'N', label: 'Contains Nuts' },
];

export const INITIAL_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls with black truffle and mozzarella core.',
    price: 14,
    category: 'starters',
    allergens: ['V'],
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Wild Boar Pappardelle',
    description: 'Hand-cut pasta with slow-cooked wild boar ragù and pecorino.',
    price: 26,
    category: 'pasta',
    allergens: [],
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    name: 'Osso Buco',
    description: 'Braised veal shanks with gremolata and saffron risotto.',
    price: 38,
    category: 'mains',
    allergens: ['GF'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '4',
    name: 'Pistachio Tiramisu',
    description: 'Modern take on the classic with Bronte pistachios.',
    price: 12,
    category: 'desserts',
    allergens: ['V', 'N'],
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400'
  }
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'osteria-contempo',
    name: 'Osteria Contempo',
    ownerName: 'Marco Rossi',
    email: 'marco@osteria.it',
    password: 'password',
    subscription: {
      status: 'active',
      plan: 'monthly',
      startDate: '2024-01-01',
      expiryDate: '2026-03-27',
      autoRenew: true,
      paymentMethod: { last4: '4242', brand: 'Visa' }
    },
    menu: {
      categories: CATEGORIES,
      dishes: INITIAL_DISHES
    },
    settings: {
      primaryLanguage: 'IT',
      currency: 'EUR'
    }
  },
  {
    id: 'table-nord',
    name: 'Table Nord',
    ownerName: 'Sven Larsson',
    email: 'sven@tablenord.se',
    password: 'password',
    subscription: {
      status: 'trial',
      plan: 'trial',
      startDate: '2026-02-25',
      expiryDate: '2026-03-04',
      autoRenew: false
    },
    menu: {
      categories: CATEGORIES,
      dishes: INITIAL_DISHES
    },
    settings: {
      primaryLanguage: 'EN',
      currency: 'USD'
    }
  },
  {
    id: 'cafe-rustico',
    name: 'Cafe Rustico',
    ownerName: 'Elena Gomez',
    email: 'elena@rustico.es',
    password: 'password',
    subscription: {
      status: 'expired',
      plan: 'monthly',
      startDate: '2024-01-01',
      expiryDate: '2025-12-31',
      autoRenew: false
    },
    menu: {
      categories: CATEGORIES,
      dishes: INITIAL_DISHES
    },
    settings: {
      primaryLanguage: 'ES',
      currency: 'EUR'
    }
  }
];
