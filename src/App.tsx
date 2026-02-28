/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Restaurant, Language } from './types';
import { MOCK_RESTAURANTS, CATEGORIES } from './constants';
import { LandingPage } from './components/LandingPage';
import { Auth } from './components/Auth';
import { OwnerDashboard } from './components/OwnerDashboard';
import { PublicMenu } from './components/PublicMenu';

type View = 'landing' | 'login' | 'signup' | 'dashboard' | 'public-menu';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem('menuflow_restaurants');
    return saved ? JSON.parse(saved) : MOCK_RESTAURANTS;
  });
  const [currentRestaurantId, setCurrentRestaurantId] = useState<string | null>(() => {
    return localStorage.getItem('menuflow_current_id');
  });
  const [publicMenuId, setPublicMenuId] = useState<string | null>(null);

  // Persist state
  useEffect(() => {
    localStorage.setItem('menuflow_restaurants', JSON.stringify(restaurants));
  }, [restaurants]);

  useEffect(() => {
    if (currentRestaurantId) {
      localStorage.setItem('menuflow_current_id', currentRestaurantId);
    } else {
      localStorage.removeItem('menuflow_current_id');
    }
  }, [currentRestaurantId]);

  // Derived state
  const currentRestaurant = restaurants.find(r => r.id === currentRestaurantId) || null;
  const publicRestaurant = restaurants.find(r => r.id === publicMenuId) || null;

  const handleLogin = (email: string, pass: string) => {
    const restaurant = restaurants.find(r => r.email.toLowerCase() === email.toLowerCase() && r.password === pass);
    if (restaurant) {
      setCurrentRestaurantId(restaurant.id);
      setView('dashboard');
    } else {
      alert('Invalid credentials. Please check your email and password.');
    }
  };

  const handleSignUp = (data: any) => {
    // Check if email exists
    if (restaurants.some(r => r.email.toLowerCase() === data.email.toLowerCase())) {
      alert('This email is already registered.');
      return;
    }

    const baseId = data.restaurantName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newId = `${baseId}-${Math.random().toString(36).substr(2, 4)}`;
    
    const newRestaurant: Restaurant = {
      id: newId,
      name: data.restaurantName,
      ownerName: data.ownerName,
      email: data.email,
      password: data.password,
      subscription: {
        status: 'trial',
        plan: 'trial',
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        autoRenew: false
      },
      menu: {
        categories: CATEGORIES,
        dishes: []
      },
      settings: {
        primaryLanguage: 'EN',
        currency: 'USD'
      }
    };
    setRestaurants([...restaurants, newRestaurant]);
    setCurrentRestaurantId(newId);
    setView('dashboard');
  };

  const handleUpdateRestaurant = (updated: Restaurant) => {
    setRestaurants(restaurants.map(r => r.id === updated.id ? updated : r));
  };

  const handleLogout = () => {
    setCurrentRestaurantId(null);
    setView('landing');
  };

  const viewDemo = () => {
    setPublicMenuId('osteria-contempo');
    setView('public-menu');
  };

  // Handle "routing" based on URL hash for demo purposes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/r/')) {
        const id = hash.replace('#/r/', '');
        setPublicMenuId(id);
        setView('public-menu');
      } else if (hash === '#/login') {
        setView('login');
      } else if (hash === '#/signup') {
        setView('signup');
      } else if (hash === '#/') {
        setView('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="relative">
      {/* Global Demo Info Banner */}
      <div className="fixed bottom-4 right-4 z-[1000] flex flex-col gap-2 pointer-events-none">
        <div className="bg-black text-white px-4 py-2 border-2 border-white shadow-edgy-sm font-mono text-[10px] uppercase tracking-widest pointer-events-auto">
          Demo Mode: SaaS Platform
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LandingPage 
              onViewDemo={viewDemo}
              onLogin={() => setView('login')}
              onSignUp={() => setView('signup')}
            />
          </motion.div>
        )}

        {(view === 'login' || view === 'signup') && (
          <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Auth 
              mode={view}
              onLogin={handleLogin}
              onSignUp={handleSignUp}
              onBack={() => setView('landing')}
            />
          </motion.div>
        )}

        {view === 'dashboard' && currentRestaurant && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <OwnerDashboard 
              restaurant={currentRestaurant}
              onUpdateRestaurant={handleUpdateRestaurant}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {view === 'public-menu' && (
          <motion.div key="public" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="fixed top-4 left-4 z-[1000]">
              <button 
                onClick={() => setView('landing')}
                className="bg-white border-2 border-black px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest shadow-edgy-sm hover:bg-black hover:text-white transition-all"
              >
                Back to SaaS Home
              </button>
            </div>
            <PublicMenu restaurant={publicRestaurant} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
