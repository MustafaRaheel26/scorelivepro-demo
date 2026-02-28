/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, AlertCircle } from 'lucide-react';
import { Restaurant, Language, Dish } from '../types';
import { LANGUAGES } from '../constants';

interface PublicMenuProps {
  restaurant: Restaurant | null;
}

const LanguageSelector = ({ current, onChange }: { current: Language; onChange: (l: Language) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 font-mono text-sm font-bold border-2 border-black px-3 py-1 bg-white hover:shadow-edgy-sm transition-all">
        <Globe size={16} /> {current}
      </button>
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute right-0 mt-2 w-40 bg-white border-2 border-black shadow-edgy z-50 overflow-hidden">
              {LANGUAGES.map((lang) => (
                <button key={lang.code} onClick={() => { onChange(lang.code); setIsOpen(false); }} className={`w-full text-left px-4 py-2 font-mono text-xs hover:bg-black hover:text-white transition-colors ${current === lang.code ? 'bg-black text-white' : ''}`}>
                  {lang.name} ({lang.code})
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const DishCard = ({ dish }: { dish: Dish; key?: React.Key }) => (
  <motion.div layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex gap-4 p-4 bg-white border-b-2 border-black last:border-b-0 hover:bg-zinc-50 transition-colors">
    <div className="w-24 h-24 flex-shrink-0 border-2 border-black overflow-hidden bg-zinc-100 shadow-edgy-sm">
      <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-all duration-500" referrerPolicy="no-referrer" />
    </div>
    <div className="flex-grow flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold leading-tight">{dish.name}</h3>
          <span className="font-mono font-bold text-sm">${dish.price}</span>
        </div>
        <p className="text-xs text-zinc-600 mb-2 line-clamp-2">{dish.description}</p>
      </div>
      <div className="flex gap-2">
        {dish.allergens.map(a => (
          <span key={a} className="px-1.5 py-0.5 border border-black font-mono text-[10px] font-bold bg-zinc-100">{a}</span>
        ))}
      </div>
    </div>
  </motion.div>
);

export const PublicMenu: React.FC<PublicMenuProps> = ({ restaurant }) => {
  const [language, setLanguage] = useState<Language>(restaurant?.settings.primaryLanguage || 'EN');
  const [activeCategory, setActiveCategory] = useState(restaurant?.menu.categories[0]?.id || 'starters');

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-6 text-center">
        <div className="card-edgy max-w-md">
          <AlertCircle size={48} className="mx-auto mb-6 text-zinc-400" />
          <h1 className="text-3xl font-bold uppercase mb-4">Restaurant Not Found</h1>
          <p className="text-zinc-500 italic serif">The menu you are looking for does not exist or has been removed.</p>
        </div>
      </div>
    );
  }

  const isExpired = restaurant.subscription.status === 'expired';
  // If expired for more than 7 days, show a harder block
  const expiryDate = new Date(restaurant.subscription.expiryDate);
  const now = new Date();
  const diffDays = Math.ceil((now.getTime() - expiryDate.getTime()) / (1000 * 60 * 60 * 24));

  if (isExpired && diffDays > 7) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-6 text-center">
        <div className="card-edgy max-w-md">
          <AlertCircle size={48} className="mx-auto mb-6 text-red-500" />
          <h1 className="text-3xl font-bold uppercase mb-4">Menu Unavailable</h1>
          <p className="text-zinc-500 italic serif">This restaurant's subscription has expired. Please contact the restaurant staff for a physical menu.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center text-center px-4 bg-white border-b-4 border-black overflow-hidden">
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <span className="font-mono text-sm uppercase tracking-[0.3em] text-zinc-500 mb-4 block">Welcome to</span>
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-6 leading-[0.8]">
            {restaurant.name.split(' ').map((word, i) => <React.Fragment key={i}>{word}<br /></React.Fragment>)}
          </h1>
          <p className="text-lg italic serif mb-10 max-w-md mx-auto">Tap to explore our seasonal offerings.</p>
        </motion.div>
      </section>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b-4 border-black px-4 py-4 flex justify-between items-center">
        <div className="font-bold text-2xl uppercase tracking-tighter">{restaurant.name.split(' ').map(w => w[0]).join('')}</div>
        <LanguageSelector current={language} onChange={setLanguage} />
      </header>

      {/* Menu Content */}
      <main className="max-w-3xl mx-auto py-12 px-4">
        {/* Categories */}
        <div className="sticky top-[76px] z-30 bg-[#F5F5F5] py-4 mb-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {restaurant.menu.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-6 py-2 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${
                  activeCategory === cat.id ? 'bg-black text-white shadow-edgy-sm' : 'bg-white text-black hover:bg-zinc-100'
                }`}
              >
                {cat.label[language]}
              </button>
            ))}
          </div>
        </div>

        {/* Dish List */}
        <div className="card-edgy p-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={activeCategory} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="divide-y-2 divide-black">
              {restaurant.menu.dishes.filter(d => d.category === activeCategory).map(dish => (
                <DishCard key={dish.id} dish={dish} />
              ))}
              {restaurant.menu.dishes.filter(d => d.category === activeCategory).length === 0 && (
                <div className="p-12 text-center text-zinc-400 italic serif">No items in this category yet.</div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="mt-24 text-center border-t-2 border-black pt-12">
          <div className="font-bold text-xl mb-2 uppercase">{restaurant.name}</div>
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Digital Menu Powered by MenuFlow</p>
        </footer>
      </main>
    </div>
  );
};
