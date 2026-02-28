/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QRCodeCanvas } from 'qrcode.react';
import { 
  LayoutDashboard, 
  Menu as MenuIcon, 
  Plus, 
  Pencil, 
  Trash2, 
  CreditCard, 
  Settings, 
  LogOut, 
  QrCode, 
  Check, 
  AlertCircle,
  Zap,
  X,
  Printer,
  Download,
  Smartphone
} from 'lucide-react';
import { Restaurant, Dish, Category, Allergen } from '../types';
import { CATEGORIES, ALLERGENS } from '../constants';

interface OwnerDashboardProps {
  restaurant: Restaurant;
  onUpdateRestaurant: (r: Restaurant) => void;
  onLogout: () => void;
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ restaurant, onUpdateRestaurant, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'qrcode' | 'subscription' | 'settings'>('home');
  const qrRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [formData, setFormData] = useState<Partial<Dish>>({
    name: '',
    description: '',
    price: 0,
    category: 'starters',
    allergens: [],
    image: ''
  });

  const handleAddEditDish = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedMenu = { ...restaurant.menu };
    if (editingDish) {
      updatedMenu.dishes = updatedMenu.dishes.map(d => d.id === editingDish.id ? { ...d, ...formData } as Dish : d);
    } else {
      const newDish: Dish = {
        ...formData as Dish,
        id: Math.random().toString(36).substr(2, 9),
      };
      updatedMenu.dishes = [...updatedMenu.dishes, newDish];
    }
    onUpdateRestaurant({ ...restaurant, menu: updatedMenu });
    setIsModalOpen(false);
    setEditingDish(null);
    setFormData({ name: '', description: '', price: 0, category: 'starters', allergens: [], image: '' });
  };

  const deleteDish = (id: string) => {
    if (confirm('Are you sure you want to delete this dish?')) {
      const updatedMenu = { ...restaurant.menu };
      updatedMenu.dishes = updatedMenu.dishes.filter(d => d.id !== id);
      onUpdateRestaurant({ ...restaurant, menu: updatedMenu });
    }
  };

  const openEditModal = (dish: Dish) => {
    setEditingDish(dish);
    setFormData(dish);
    setIsModalOpen(true);
  };

  const isExpired = restaurant.subscription.status === 'expired';
  const isTrial = restaurant.subscription.status === 'trial';
  const daysRemaining = Math.ceil((new Date(restaurant.subscription.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <aside className="w-64 border-r-4 border-black flex flex-col fixed h-full bg-white z-20">
        <div className="p-8 border-b-4 border-black">
          <h2 className="text-2xl font-bold uppercase tracking-tighter">{restaurant.name}</h2>
          <p className="text-[10px] font-mono text-zinc-500">Owner: {restaurant.ownerName}</p>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'home' ? 'bg-black text-white shadow-edgy-sm' : 'hover:bg-zinc-100'}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'menu' ? 'bg-black text-white shadow-edgy-sm' : 'hover:bg-zinc-100'}`}
          >
            <MenuIcon size={18} />
            Menu Editor
          </button>
          <button 
            onClick={() => setActiveTab('qrcode')}
            className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'qrcode' ? 'bg-black text-white shadow-edgy-sm' : 'hover:bg-zinc-100'}`}
          >
            <QrCode size={18} />
            QR Code
          </button>
          <button 
            onClick={() => setActiveTab('subscription')}
            className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'subscription' ? 'bg-black text-white shadow-edgy-sm' : 'hover:bg-zinc-100'}`}
          >
            <CreditCard size={18} />
            Subscription
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'settings' ? 'bg-black text-white shadow-edgy-sm' : 'hover:bg-zinc-100'}`}
          >
            <Settings size={18} />
            Settings
          </button>
        </nav>

        <div className="p-4 border-t-4 border-black">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 border-2 border-black font-bold uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-12 bg-[#F5F5F5] min-h-screen">
        {isExpired && (
          <div className="mb-8 p-4 bg-red-500 text-white border-4 border-black shadow-edgy flex items-center gap-4">
            <AlertCircle size={24} />
            <div>
              <p className="font-bold uppercase tracking-widest">Subscription Expired</p>
              <p className="text-xs opacity-90">Your public menu is currently hidden. Renew your subscription to reactivate.</p>
            </div>
            <button onClick={() => setActiveTab('subscription')} className="ml-auto bg-white text-black px-4 py-2 font-bold uppercase text-[10px] border-2 border-black">Renew Now</button>
          </div>
        )}

        {isTrial && !isExpired && (
          <div className="mb-8 p-4 bg-black text-white border-4 border-black shadow-edgy flex items-center gap-4">
            <Zap size={24} />
            <div>
              <p className="font-bold uppercase tracking-widest">Free Trial Active</p>
              <p className="text-xs opacity-90">{daysRemaining} days remaining. Upgrade to keep your menu online.</p>
            </div>
            <button onClick={() => setActiveTab('subscription')} className="ml-auto bg-white text-black px-4 py-2 font-bold uppercase text-[10px] border-2 border-black">Upgrade Plan</button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h1 className="text-5xl font-bold uppercase tracking-tighter mb-12">Welcome, {restaurant.ownerName}</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="card-edgy">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Subscription</h4>
                  <p className="text-2xl font-bold uppercase mb-2">{restaurant.subscription.status}</p>
                  <p className="text-xs text-zinc-500">Plan: {restaurant.subscription.plan}</p>
                </div>
                <div className="card-edgy">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Menu Items</h4>
                  <p className="text-2xl font-bold uppercase mb-2">{restaurant.menu.dishes.length}</p>
                  <p className="text-xs text-zinc-500">Across {restaurant.menu.categories.length} categories</p>
                </div>
                <div className="card-edgy">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Quick Actions</h4>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => setActiveTab('menu')} className="text-left text-xs font-bold uppercase hover:underline flex items-center gap-2"><Plus size={14} /> Edit Menu</button>
                    <button onClick={() => setActiveTab('qrcode')} className="text-left text-xs font-bold uppercase hover:underline flex items-center gap-2"><QrCode size={14} /> View QR Code</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div key="menu" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-5xl font-bold uppercase tracking-tighter mb-2">Menu Editor</h1>
                  <p className="text-zinc-500 italic serif">Curate your restaurant's digital experience.</p>
                </div>
                <button 
                  onClick={() => {
                    setEditingDish(null);
                    setFormData({ name: '', description: '', price: 0, category: 'starters', allergens: [], image: '' });
                    setIsModalOpen(true);
                  }}
                  className="btn-edgy flex items-center gap-2"
                >
                  <Plus size={20} />
                  Add New Dish
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {restaurant.menu.dishes.map(dish => (
                  <div key={dish.id} className="card-edgy flex gap-6 group">
                    <div className="w-32 h-32 border-2 border-black overflow-hidden flex-shrink-0 shadow-edgy-sm bg-zinc-100">
                      <img src={dish.image} className="w-full h-full object-cover transition-all duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold uppercase tracking-tight">{dish.name}</h3>
                          <span className="font-mono font-bold">${dish.price}</span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1 mb-2 line-clamp-2">{dish.description}</p>
                        <span className="px-2 py-0.5 bg-zinc-100 border border-black font-mono text-[10px] uppercase font-bold">
                          {dish.category}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button onClick={() => openEditModal(dish)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><Pencil size={16} /></button>
                        <button onClick={() => deleteDish(dish.id)} className="p-2 border-2 border-black hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'qrcode' && (
            <motion.div key="qrcode" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl mx-auto text-center">
              <h1 className="text-5xl font-bold uppercase tracking-tighter mb-12">Your QR Code</h1>
              <div className="card-edgy p-12 bg-white flex flex-col items-center">
                <div ref={qrRef} className="p-8 bg-white border-4 border-black shadow-edgy mb-8 flex items-center justify-center relative">
                  <QRCodeCanvas
                    value={`${window.location.origin}/#/r/${restaurant.id}`}
                    size={256}
                    level="H"
                    includeMargin={false}
                  />
                </div>
                <div className="w-full mb-8">
                  <p className="font-mono text-[10px] font-bold uppercase break-all mb-2 opacity-50">
                    Menu Link:
                  </p>
                  <div className="flex gap-2 items-center justify-center p-3 bg-zinc-100 border-2 border-black border-dashed">
                    <span className="font-mono text-xs font-bold truncate">
                      {window.location.origin}/#/r/{restaurant.id}
                    </span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/#/r/${restaurant.id}`);
                        setIsCopied(true);
                        setTimeout(() => setIsCopied(false), 2000);
                      }}
                      className="p-1.5 border-2 border-black bg-white hover:bg-black hover:text-white transition-all"
                    >
                      {isCopied ? <Check size={14} /> : <Smartphone size={14} />}
                    </button>
                  </div>
                </div>
                <p className="text-zinc-500 italic serif mb-8">Place this QR code on your tables. Customers can scan it to view your menu instantly.</p>
                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => {
                      const canvas = qrRef.current?.querySelector('canvas');
                      if (canvas) {
                        const url = canvas.toDataURL('image/png');
                        const link = document.createElement('a');
                        link.download = `qrcode-${restaurant.id}.png`;
                        link.href = url;
                        link.click();
                      }
                    }}
                    className="btn-edgy flex-grow flex items-center justify-center gap-2"
                  >
                    <Download size={18} /> Download PNG
                  </button>
                  <button onClick={() => window.print()} className="btn-edgy-outline flex-grow flex items-center justify-center gap-2"><Printer size={18} /> Print PDF</button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'subscription' && (
            <motion.div key="sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl">
              <h1 className="text-5xl font-bold uppercase tracking-tighter mb-12">Subscription</h1>
              <div className="card-edgy">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="px-3 py-1 bg-black text-white font-mono text-[10px] uppercase tracking-widest">{restaurant.subscription.plan} Plan</span>
                    <h2 className="text-4xl font-bold mt-4">
                      {restaurant.subscription.plan === 'monthly' ? '$29.00' : restaurant.subscription.plan === 'yearly' ? '$290.00' : 'Free Trial'}
                      <span className="text-lg font-normal text-zinc-500"> / {restaurant.subscription.plan === 'yearly' ? 'year' : 'month'}</span>
                    </h2>
                  </div>
                  <div className={`flex items-center gap-2 font-bold uppercase tracking-widest text-xs ${isExpired ? 'text-red-500' : 'text-green-600'}`}>
                    {isExpired ? <AlertCircle size={16} /> : <Check size={16} />}
                    {restaurant.subscription.status}
                  </div>
                </div>

                <div className="space-y-4 mb-8 border-y-2 border-black py-6">
                  <div className="flex justify-between font-mono text-sm">
                    <span className="text-zinc-500 uppercase">Expiry Date</span>
                    <span className="font-bold">{restaurant.subscription.expiryDate}</span>
                  </div>
                  {restaurant.subscription.paymentMethod && (
                    <div className="flex justify-between font-mono text-sm">
                      <span className="text-zinc-500 uppercase">Payment Method</span>
                      <span className="font-bold">{restaurant.subscription.paymentMethod.brand} •••• {restaurant.subscription.paymentMethod.last4}</span>
                    </div>
                  )}
                </div>

                <button onClick={() => alert('Simulating payment portal...')} className="btn-edgy w-full">
                  {isExpired ? 'Reactivate Subscription' : 'Manage Billing'}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl">
              <h1 className="text-5xl font-bold uppercase tracking-tighter mb-12">Settings</h1>
              <div className="card-edgy space-y-8">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Restaurant Name</label>
                  <input type="text" className="input-edgy" defaultValue={restaurant.name} />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Owner Name</label>
                  <input type="text" className="input-edgy" defaultValue={restaurant.ownerName} />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Primary Language</label>
                  <select className="input-edgy" defaultValue={restaurant.settings.primaryLanguage}>
                    <option value="EN">English</option>
                    <option value="IT">Italiano</option>
                    <option value="ES">Español</option>
                  </select>
                </div>
                <button className="btn-edgy">Save Changes</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-2xl bg-white border-4 border-black shadow-edgy p-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-4">
                <h2 className="text-3xl font-bold uppercase tracking-tighter">{editingDish ? 'Edit Dish' : 'Add New Dish'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-black hover:text-white transition-colors border-2 border-black"><X size={24} /></button>
              </div>
              <form onSubmit={handleAddEditDish} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Dish Name</label>
                    <input required type="text" className="input-edgy" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Description</label>
                    <textarea required className="input-edgy h-24 resize-none" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Price ($)</label>
                    <input required type="number" className="input-edgy" value={formData.price} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Category</label>
                    <select className="input-edgy" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                      {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label.EN}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-2">Image URL</label>
                    <input required type="text" className="input-edgy" placeholder="https://images.unsplash.com/..." value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest mb-4">Allergens</label>
                    <div className="flex flex-wrap gap-4">
                      {ALLERGENS.map(a => (
                        <label key={a.id} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-6 h-6 border-2 border-black flex items-center justify-center transition-all ${formData.allergens?.includes(a.id) ? 'bg-black text-white' : 'bg-white'}`}>
                            {formData.allergens?.includes(a.id) && <Check size={14} />}
                          </div>
                          <input type="checkbox" className="hidden" checked={formData.allergens?.includes(a.id)} onChange={(e) => {
                            const current = formData.allergens || [];
                            if (e.target.checked) setFormData({ ...formData, allergens: [...current, a.id] });
                            else setFormData({ ...formData, allergens: current.filter(id => id !== a.id) });
                          }} />
                          <span className="font-mono text-xs uppercase tracking-widest group-hover:underline">{a.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t-4 border-black flex gap-4">
                  <button type="submit" className="btn-edgy flex-grow">{editingDish ? 'Update Dish' : 'Create Dish'}</button>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-edgy-outline">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
