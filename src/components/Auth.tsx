/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, Mail, Phone, Building, AlertCircle, ChevronLeft } from 'lucide-react';

interface AuthProps {
  mode: 'login' | 'signup';
  onLogin: (email: string, pass: string) => void;
  onSignUp: (data: any) => void;
  onBack: () => void;
}

export const Auth: React.FC<AuthProps> = ({ mode, onLogin, onSignUp, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      onLogin(email, password);
    } else {
      onSignUp({ restaurantName, ownerName, email, password, phone });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-4 relative">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 font-mono text-xs font-bold uppercase hover:underline"
      >
        <ChevronLeft size={16} /> Back to Home
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md card-edgy p-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-6 border-2 border-black shadow-edgy-sm">
            <Lock size={32} />
          </div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">
            {mode === 'login' ? 'Restaurant Login' : 'Create Your Menu'}
          </h1>
          <p className="text-zinc-500 font-mono text-xs">
            {mode === 'login' ? 'Secure access to your dashboard' : 'Join the modern dining revolution'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Restaurant Name</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" required className="input-edgy pl-10" placeholder="e.g. Table Nord"
                    value={restaurantName} onChange={(e) => setRestaurantName(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Owner Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" required className="input-edgy pl-10" placeholder="e.g. Marco Rossi"
                    value={ownerName} onChange={(e) => setOwnerName(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="tel" required className="input-edgy pl-10" placeholder="+46 123 456 789"
                    value={phone} onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="email" required className="input-edgy pl-10" placeholder="marco@osteria.it"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="password" required className="input-edgy pl-10" placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <button type="submit" className="btn-edgy w-full py-4 text-lg">
            {mode === 'login' ? 'Login to Dashboard' : 'Start 7-Day Trial'}
          </button>
        </form>

        {mode === 'login' && (
          <div className="mt-8 p-4 bg-zinc-100 border-2 border-black border-dashed flex items-start gap-3">
            <AlertCircle className="text-zinc-500 flex-shrink-0" size={18} />
            <p className="text-[10px] font-mono text-zinc-600 leading-relaxed">
              DEMO CREDENTIALS:<br />
              Email: <span className="font-bold">marco@osteria.it</span><br />
              Password: <span className="font-bold">password</span>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};
