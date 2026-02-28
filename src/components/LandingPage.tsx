/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Globe, LayoutDashboard, Zap, Shield, Smartphone } from 'lucide-react';

interface LandingPageProps {
  onViewDemo: () => void;
  onLogin: () => void;
  onSignUp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onViewDemo, onLogin, onSignUp }) => {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b-4 border-black px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-2xl uppercase tracking-tighter">MenuFlow</div>
        <div className="flex gap-4">
          <button onClick={onLogin} className="font-mono text-xs font-bold uppercase hover:underline">Login</button>
          <button onClick={onSignUp} className="btn-edgy py-2 px-4 text-xs">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 border-b-4 border-black relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-sm uppercase tracking-widest text-zinc-500 mb-6 block">The Future of Dining</span>
            <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter leading-[0.85] mb-8">
              Digital Menus<br />For Modern<br />Restaurants
            </h1>
            <p className="text-xl md:text-2xl italic serif mb-12 max-w-2xl">
              Elevate your guest experience with high-fidelity digital menus. No apps, no friction, just pure aesthetic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={onSignUp} className="btn-edgy text-lg px-10 py-5">
                Create Your Menu
              </button>
              <button onClick={onViewDemo} className="btn-edgy-outline text-lg px-10 py-5 flex items-center justify-center gap-2">
                View Demo Menu <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="grid grid-cols-6 h-full w-full">
            {[...Array(36)].map((_, i) => (
              <div key={i} className="border border-black" />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-zinc-50 border-b-4 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="card-edgy">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6 border-2 border-black shadow-edgy-sm">
                <Smartphone size={24} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Mobile-First</h3>
              <p className="text-zinc-600 leading-relaxed">Beautifully optimized for every smartphone. No app downloads required, just a simple QR scan.</p>
            </div>
            <div className="card-edgy">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6 border-2 border-black shadow-edgy-sm">
                <Zap size={24} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Instant Updates</h3>
              <p className="text-zinc-600 leading-relaxed">Change prices, add dishes, or update availability in real-time. Your digital menu is always current.</p>
            </div>
            <div className="card-edgy">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6 border-2 border-black shadow-edgy-sm">
                <Globe size={24} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Multi-Language</h3>
              <p className="text-zinc-600 leading-relaxed">Cater to international guests with seamless language switching. Professional translations at their fingertips.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-12">Simple, Edgy Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-edgy p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-black text-white px-4 py-1 font-mono text-[10px] uppercase tracking-widest">Most Popular</div>
              <h4 className="font-mono text-xs uppercase tracking-widest mb-4">Monthly</h4>
              <div className="text-6xl font-bold mb-6">$29<span className="text-xl font-normal text-zinc-500">/mo</span></div>
              <ul className="text-left space-y-4 mb-10 font-mono text-xs">
                <li className="flex items-center gap-2"><Shield size={14} /> Unlimited Menu Items</li>
                <li className="flex items-center gap-2"><Shield size={14} /> QR Code Generation</li>
                <li className="flex items-center gap-2"><Shield size={14} /> Multi-language Support</li>
              </ul>
              <button onClick={onSignUp} className="btn-edgy w-full">Start 7-Day Trial</button>
            </div>
            <div className="card-edgy p-12">
              <h4 className="font-mono text-xs uppercase tracking-widest mb-4">Yearly</h4>
              <div className="text-6xl font-bold mb-6">$290<span className="text-xl font-normal text-zinc-500">/yr</span></div>
              <ul className="text-left space-y-4 mb-10 font-mono text-xs">
                <li className="flex items-center gap-2"><Shield size={14} /> All Monthly Features</li>
                <li className="flex items-center gap-2"><Shield size={14} /> 2 Months Free</li>
                <li className="flex items-center gap-2"><Shield size={14} /> Priority Support</li>
              </ul>
              <button onClick={onSignUp} className="btn-edgy-outline w-full">Save with Yearly</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t-4 border-black px-6 text-center">
        <div className="font-bold text-2xl uppercase tracking-tighter mb-4">MenuFlow</div>
        <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">© 2026 MenuFlow SaaS. All rights reserved.</p>
      </footer>
    </div>
  );
};
