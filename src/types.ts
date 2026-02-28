/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export type Language = 'EN' | 'IT' | 'FR' | 'DE' | 'ES';

export interface Allergen {
  id: string;
  label: string;
  icon?: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  allergens: string[];
  image: string;
}

export interface Category {
  id: string;
  label: Record<Language, string>;
}

export interface Subscription {
  status: 'active' | 'trial' | 'expired' | 'canceled';
  plan: 'monthly' | 'yearly' | 'trial';
  startDate: string;
  expiryDate: string;
  autoRenew: boolean;
  paymentMethod?: {
    last4: string;
    brand: string;
  };
}

export interface Restaurant {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  password: string; // for demo only
  subscription: Subscription;
  menu: {
    categories: Category[];
    dishes: Dish[];
  };
  settings: {
    primaryLanguage: Language;
    currency: string;
  };
}
