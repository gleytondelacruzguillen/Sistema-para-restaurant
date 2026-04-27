import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ShoppingBag, Calendar, Bell, ChevronLeft, Plus, Minus, Trash2, Check, X, ArrowRight } from 'lucide-react';
import { Product, OrderItem, Reservation, CustomerSettings, View } from '../types';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

interface CustomerAppProps {
  settings: CustomerSettings;
  onAddReservation: (res: Reservation) => void;
  onPlaceOrder: (items: OrderItem[]) => void;
}

export const CustomerApp: React.FC<CustomerAppProps> = ({ settings, onAddReservation, onPlaceOrder }) => {
  const [view, setView] = useState<View>('customer-home');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [category, setCategory] = useState('All');
  const [isCallingWaiter, setIsCallingWaiter] = useState(false);

  const categories = ['All', 'Main', 'Starters', 'Drinks', 'Dessert'];
  const filteredProducts = category === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCallWaiter = () => {
    setIsCallingWaiter(true);
    setTimeout(() => setIsCallingWaiter(false), 3000);
  };

  // --- Sub-views ---

  const HomeView = () => (
    <div className="flex flex-col items-center justify-center min-h-full p-8 text-center bg-[#0f172a]">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-orange-500 rounded-[32px] flex items-center justify-center shadow-2xl shadow-orange-500/20 mb-8"
      >
        <span className="text-white font-black text-4xl">L</span>
      </motion.div>
      <h1 className="text-3xl font-black text-white mb-2 tracking-tight">LUXE DINING</h1>
      <p className="text-slate-400 mb-12 text-sm uppercase tracking-[0.2em] font-bold">Table 07 • Welcome</p>

      <div className="w-full space-y-4">
        {settings.allowMenu && (
          <button 
            onClick={() => setView('customer-menu')}
            className="w-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-6 rounded-[32px] flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <Menu size={20} />
              </div>
              <span className="text-lg font-bold text-white">View Menu</span>
            </div>
            <ChevronLeft size={20} className="text-slate-600 rotate-180" />
          </button>
        )}

        {settings.allowReservations && (
          <button 
            onClick={() => setView('customer-reserve')}
            className="w-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-6 rounded-[32px] flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                <Calendar size={20} />
              </div>
              <span className="text-lg font-bold text-white">Reserve Table</span>
            </div>
            <ChevronLeft size={20} className="text-slate-600 rotate-180" />
          </button>
        )}

        {settings.allowCallWaiter && (
          <button 
            onClick={handleCallWaiter}
            className={cn(
              "w-full p-6 rounded-[32px] flex items-center justify-between group transition-all border",
              isCallingWaiter 
                ? "bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/20" 
                : "bg-slate-800/50 hover:bg-slate-800 border-slate-700/50"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                isCallingWaiter ? "bg-white/20 text-white" : "bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white"
              )}>
                {isCallingWaiter ? <Check size={20} /> : <Bell size={20} />}
              </div>
              <span className={cn("text-lg font-bold", isCallingWaiter ? "text-white" : "text-white")}>
                {isCallingWaiter ? "Waiter Called!" : "Call Waiter"}
              </span>
            </div>
            {!isCallingWaiter && <ChevronLeft size={20} className="text-slate-600 rotate-180" />}
          </button>
        )}
      </div>
    </div>
  );

  const MenuView = () => (
    <div className="flex flex-col h-full bg-[#0f172a]">
      <header className="p-6 pb-2 flex items-center justify-between sticky top-0 bg-[#0f172a]/80 backdrop-blur-xl z-20">
        <button onClick={() => setView('customer-home')} className="p-3 bg-slate-800/50 rounded-2xl text-white">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-white">Our Menu</h2>
        <button 
          onClick={() => setView('customer-cart')}
          className="p-3 bg-orange-500 rounded-2xl text-white relative shadow-lg shadow-orange-500/20"
        >
          <ShoppingBag size={20} />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-orange-500 text-[10px] font-black rounded-full flex items-center justify-center border-2 border-orange-500">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      {/* Categories Scroll */}
      <div className="px-6 py-4 overflow-x-auto no-scrollbar flex gap-3 sticky top-20 bg-[#0f172a]/80 backdrop-blur-xl z-20">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all",
              category === cat ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-slate-800 text-slate-400"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-slate-800/30 border border-slate-700/50 rounded-[32px] p-4 flex gap-4 group"
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="text-white font-bold text-lg">{product.name}</h3>
                <p className="text-orange-500 font-black text-sm">${product.price.toFixed(2)}</p>
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="self-end bg-slate-900 hover:bg-orange-500 text-slate-400 hover:text-white p-2.5 rounded-xl transition-all"
              >
                <Plus size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const CartView = () => (
    <div className="flex flex-col h-full bg-[#0f172a]">
      <header className="p-6 pb-2 flex items-center justify-between">
        <button onClick={() => setView('customer-menu')} className="p-3 bg-slate-800/50 rounded-2xl text-white">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-white">Your Order</h2>
        <div className="w-11" />
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {cart.map((item, idx) => (
          <motion.div
            key={item.product.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-800/30 border border-slate-700/50 rounded-[32px] p-5 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">{item.product.name}</h3>
                <p className="text-orange-500 font-black text-xs">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
              <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1.5 text-slate-500 hover:text-white"><Minus size={14} /></button>
              <span className="text-white font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.product.id, 1)} className="p-1.5 text-slate-500 hover:text-white"><Plus size={14} /></button>
            </div>
          </motion.div>
        ))}

        {cart.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-4">
            <ShoppingBag size={64} className="opacity-20" />
            <p className="text-xl font-medium">Your cart is empty</p>
            <button onClick={() => setView('customer-menu')} className="text-orange-500 font-bold">Browse Menu</button>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-8 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 rounded-t-[40px] space-y-6">
          <div className="flex justify-between items-end">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Order Total</p>
            <h2 className="text-4xl font-bold text-white">${total.toFixed(2)}</h2>
          </div>
          <button 
            onClick={() => {
              onPlaceOrder(cart);
              alert('Order sent to kitchen!');
              setCart([]);
              setView('customer-home');
            }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-[24px] font-bold text-lg shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-3"
          >
            <span>Send Order</span>
            <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );

  const ReserveView = () => (
    <div className="flex flex-col h-full bg-[#0f172a]">
      <header className="p-6 pb-2 flex items-center justify-between">
        <button onClick={() => setView('customer-home')} className="p-3 bg-slate-800/50 rounded-2xl text-white">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-white">Book a Table</h2>
        <div className="w-11" />
      </header>

      <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const newRes: Reservation = {
            id: `res-${Date.now()}`,
            tableId: 't1', // Mock table
            customerName: formData.get('name') as string,
            phone: formData.get('phone') as string,
            guests: Number(formData.get('guests')),
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            status: 'confirmed',
          };
          onAddReservation(newRes);
          alert('Reservation confirmed!');
          setView('customer-home');
        }} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Name</label>
            <input name="name" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Phone Number</label>
            <input name="phone" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="+34 600..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Guests</label>
              <input name="guests" type="number" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue={2} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Time</label>
              <input name="time" type="time" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue="19:30" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Date</label>
            <input name="date" type="date" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
          <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-[24px] font-bold text-lg shadow-lg shadow-orange-500/20 transition-all mt-8">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="h-full w-full max-w-md mx-auto bg-[#0f172a] overflow-hidden relative shadow-2xl border-x border-slate-800">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full w-full"
        >
          {view === 'customer-home' && <HomeView />}
          {view === 'customer-menu' && <MenuView />}
          {view === 'customer-cart' && <CartView />}
          {view === 'customer-reserve' && <ReserveView />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
