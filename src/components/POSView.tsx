import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Minus, Trash2, CreditCard, X, Receipt, History, MessageSquare, Settings2, Utensils, PieChart, Menu, ShoppingBag, Printer, CheckCircle, Loader2, User, Hash, ArrowRight, ChevronRight, Building2, User2 } from 'lucide-react';
import { Product, OrderItem, Order, Table, CustomizationOption, SelectedCustomization, FiscalReceiptData } from '../types';
import { PRODUCTS, MOCK_ORDERS, MOCK_PAST_ORDERS } from '../constants';
import { cn } from '../lib/utils';
import { FiscalReceiptModal } from './FiscalReceiptModal';
import { PrintableTicket } from './PrintableTicket';
import { useSound } from '../hooks/useSound';

interface POSViewProps {
  selectedTableId: string | null;
  onClearTable: () => void;
  tables: Table[];
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export const POSView: React.FC<POSViewProps> = ({ 
  selectedTableId, 
  onClearTable, 
  tables,
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [category, setCategory] = useState('All');
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showFiscalModal, setShowFiscalModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [fiscalData, setFiscalData] = useState<FiscalReceiptData | null>(null);
  const [lastOrderData, setLastOrderData] = useState<{ items: OrderItem[]; total: number; notes: string; fiscalData: FiscalReceiptData | null } | null>(null);
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  const [selectedCustomizations, setSelectedCustomizations] = useState<SelectedCustomization[]>([]);
  const [editingCartIndex, setEditingCartIndex] = useState<number | null>(null);
  const [splitCount, setSplitCount] = useState(1);
  const [showOrderSidebar, setShowOrderSidebar] = useState(true);
  const [sidebarTab, setSidebarTab] = useState<'current' | 'history'>('current');
  const { playSound } = useSound();

  const selectedTable = tables.find(t => t.id === selectedTableId);
  const existingOrder = MOCK_ORDERS.find(o => o.tableId === selectedTableId);

  const categories = ['All', 'Main', 'Starters', 'Drinks', 'Dessert'];

  const addToCart = (product: Product, scs: SelectedCustomization[] = []) => {
    playSound('click');
    setCart(prev => {
      const existingIndex = prev.findIndex(item => 
        item.product.id === product.id && 
        JSON.stringify(item.selectedCustomizations) === JSON.stringify(scs)
      );

      if (existingIndex !== -1) {
        const newCart = [...prev];
        newCart[existingIndex] = { 
          ...newCart[existingIndex], 
          quantity: newCart[existingIndex].quantity + 1 
        };
        return newCart;
      }
      return [...prev, { product, quantity: 1, selectedCustomizations: scs }];
    });
  };

  const handleProductClick = (product: Product) => {
    if (product.customizationOptions && product.customizationOptions.length > 0) {
      setCustomizingProduct(product);
      // Initialize with default selections if any, or empty
      setSelectedCustomizations(product.customizationOptions.map(opt => ({
        optionId: opt.id,
        choiceIds: []
      })));
    } else {
      addToCart(product);
    }
  };

  const toggleChoice = (optionId: string, choiceId: string, type: 'single' | 'multiple') => {
    playSound('click');
    setSelectedCustomizations(prev => prev.map(sc => {
      if (sc.optionId === optionId) {
        if (type === 'single') {
          return { ...sc, choiceIds: [choiceId] };
        } else {
          const exists = sc.choiceIds.includes(choiceId);
          return {
            ...sc,
            choiceIds: exists 
              ? sc.choiceIds.filter(id => id !== choiceId)
              : [...sc.choiceIds, choiceId]
          };
        }
      }
      return sc;
    }));
  };

  const getCustomizationPrice = (item: OrderItem) => {
    let extra = 0;
    if (!item.selectedCustomizations || !item.product.customizationOptions) return 0;
    
    item.selectedCustomizations.forEach(sc => {
      const opt = item.product.customizationOptions?.find(o => o.id === sc.optionId);
      if (opt) {
        sc.choiceIds.forEach(cid => {
          const choice = opt.choices.find(c => c.id === cid);
          if (choice?.price) extra += choice.price;
        });
      }
    });
    return extra;
  };

  const getItemTotal = (item: OrderItem) => {
    return (item.product.price + getCustomizationPrice(item)) * item.quantity;
  };

  const removeFromCart = (index: number) => {
    playSound('click');
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, delta: number) => {
    playSound('click');
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + getItemTotal(item), 0);

  const filteredProducts = category === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === category);

  return (
    <div className="h-full w-full flex overflow-hidden bg-[#0f172a]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col p-8 overflow-hidden">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onToggleSidebar}
              className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Menu</h1>
              <p className="text-slate-400 text-sm md:text-base">Choose from our delicious categories</p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setShowOrderSidebar(!showOrderSidebar)}
              className={cn(
                "p-3 rounded-2xl border transition-all relative shrink-0",
                showOrderSidebar 
                  ? "bg-orange-500 border-orange-500 text-white" 
                  : "bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white"
              )}
            >
              <ShoppingBag size={24} />
              {(cart.length > 0 || existingOrder) && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#0f172a]">
                  {(cart.length + (existingOrder?.items.length || 0))}
                </span>
              )}
            </button>
            <div className="relative flex-1 md:w-64 xl:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search dishes..."
                className="bg-slate-800/50 border border-slate-700 text-white pl-12 pr-6 py-3 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
              />
            </div>
          </div>
        </header>

        {/* Categories */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                playSound('click');
                setCategory(cat);
              }}
              className={cn(
                "px-6 py-3 rounded-2xl font-medium transition-all whitespace-nowrap",
                category === cat 
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-4 md:gap-6 pr-4 no-scrollbar">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={product.id}
              onClick={() => handleProductClick(product)}
              className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-4 cursor-pointer hover:bg-slate-800/60 transition-all group"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-sm font-medium">Add to order</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">{product.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-orange-500 font-bold">${product.price.toFixed(2)}</span>
                <span className="text-slate-500 text-sm">{product.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Order Sidebar */}
      <AnimatePresence>
        {showOrderSidebar && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOrderSidebar(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
        {showOrderSidebar && (
          <motion.aside 
            key="sidebar"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full sm:w-[400px] lg:w-[400px] bg-slate-900/95 lg:bg-slate-900/50 border-l border-slate-800 flex flex-col overflow-hidden fixed lg:relative right-0 top-0 bottom-0 z-50 lg:z-0 shadow-2xl lg:shadow-none"
          >
            <div className="p-6 md:p-8 flex-1 flex flex-col overflow-hidden min-w-full lg:min-w-[400px]">
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSidebarTab('current')}
                    className={cn(
                      "text-2xl font-bold transition-all",
                      sidebarTab === 'current' ? "text-white" : "text-slate-600 hover:text-slate-400"
                    )}
                  >
                    Current
                  </button>
                  <button 
                    onClick={() => setSidebarTab('history')}
                    className={cn(
                      "text-2xl font-bold transition-all",
                      sidebarTab === 'history' ? "text-white" : "text-slate-600 hover:text-slate-400"
                    )}
                  >
                    History
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  {selectedTable && (
                    <div className="flex items-center gap-2 bg-orange-500/10 text-orange-500 px-3 py-1.5 rounded-xl border border-orange-500/20">
                      <span className="text-xs font-bold uppercase tracking-wider">Table {selectedTable.number}</span>
                      <button onClick={onClearTable} className="hover:text-white transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  {/* Close button for mobile/tablet */}
                  <button 
                    onClick={() => setShowOrderSidebar(false)}
                    className="lg:hidden p-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all border border-slate-700"
                    title="Close Order"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-6">
                {sidebarTab === 'current' ? (
                  <>
                    {/* Existing Order Section */}
                    {existingOrder && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest px-1">
                          <History size={14} />
                          <span>Active Order ({existingOrder.id})</span>
                        </div>
                        <div className="space-y-3">
                          {existingOrder.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-slate-800/20 p-3 rounded-xl border border-slate-700/20">
                              <div className="flex items-center gap-3">
                                <div className="w-6 h-6 bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-white">
                                  {item.quantity}
                                </div>
                                <div>
                                  <p className="text-white text-sm font-medium">{item.product.name}</p>
                                  <p className="text-slate-500 text-xs">${item.product.price.toFixed(2)} each</p>
                                </div>
                              </div>
                              <span className="text-slate-300 font-bold text-sm">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="h-px bg-slate-800 mx-2" />
                      </div>
                    )}

                    {/* New Items Section */}
                    <div className="space-y-4">
                      {cart.length > 0 && (
                        <div className="flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-widest px-1">
                          <Plus size={14} />
                          <span>New Items</span>
                        </div>
                      )}
                      <AnimatePresence mode="popLayout">
                        {cart.length === 0 && !existingOrder ? (
                          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">
                            <Utensils size={48} className="mb-4 opacity-20" />
                            <p>Your cart is empty</p>
                            <p className="text-sm">Select items to start an order</p>
                          </div>
                        ) : (
                          cart.map((item, idx) => (
                            <motion.div
                              key={`${item.product.id}-${idx}`}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="flex flex-col gap-3 bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30"
                            >
                              <div className="flex items-center gap-4">
                                <img 
                                  src={item.product.image} 
                                  alt={item.product.name}
                                  className="w-16 h-16 rounded-xl object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="flex-1">
                                  <div className="flex justify-between items-start mb-1">
                                    <h4 className="text-white font-medium text-sm">{item.product.name}</h4>
                                    {item.product.customizationOptions && (
                                      <button 
                                        onClick={() => {
                                          setCustomizingProduct(item.product);
                                          setSelectedCustomizations(item.selectedCustomizations || []);
                                          setEditingCartIndex(idx);
                                        }}
                                        className="text-orange-500 hover:text-orange-400 transition-colors"
                                      >
                                        <Settings2 size={14} />
                                      </button>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-orange-500 font-bold text-sm">${getItemTotal(item).toFixed(2)}</span>
                                    <span className="text-slate-500 text-[10px] font-medium">(${(item.product.price + getCustomizationPrice(item)).toFixed(2)} ea)</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-900/50 rounded-xl p-1">
                                  <button 
                                    onClick={() => updateQuantity(idx, -1)}
                                    className="p-1 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="text-white font-bold text-sm w-4 text-center">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateQuantity(idx, 1)}
                                    className="p-1 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                                <button 
                                  onClick={() => removeFromCart(idx)}
                                  className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                              
                              {item.selectedCustomizations && item.selectedCustomizations.some(sc => sc.choiceIds.length > 0) && (
                                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-700/30">
                                  {item.selectedCustomizations.map(sc => {
                                    const opt = item.product.customizationOptions?.find(o => o.id === sc.optionId);
                                    return sc.choiceIds.map(cid => {
                                      const choice = opt?.choices.find(c => c.id === cid);
                                      return (
                                        <span key={cid} className="text-[9px] font-bold uppercase tracking-wider bg-slate-900/50 text-slate-400 px-2 py-0.5 rounded-md border border-slate-800">
                                          {choice?.name} {choice?.price ? `(+$${choice.price})` : ''}
                                        </span>
                                      );
                                    });
                                  })}
                                </div>
                              )}
                            </motion.div>
                          ))
                        )}
                      </AnimatePresence>
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    {MOCK_PAST_ORDERS.filter(o => o.tableId === selectedTableId).length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">
                        <History size={48} className="mb-4 opacity-20" />
                        <p>No past orders for this table</p>
                      </div>
                    ) : (
                      MOCK_PAST_ORDERS
                        .filter(o => o.tableId === selectedTableId)
                        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                        .map((order) => (
                          <div key={order.id} className="bg-slate-800/30 p-5 rounded-3xl border border-slate-700/30 space-y-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-white font-bold text-sm">{order.id}</p>
                                <p className="text-slate-500 text-[10px] font-medium">
                                  {order.timestamp.toLocaleDateString()} • {order.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                              </div>
                              <span className="bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border border-green-500/20">
                                {order.status}
                              </span>
                            </div>
                            
                            <div className="space-y-2">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-xs">
                                  <span className="text-slate-300">{item.quantity}x {item.product.name}</span>
                                  <span className="text-slate-500">${(item.product.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            
                            <div className="pt-3 border-t border-slate-700/30 flex justify-between items-center">
                              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Paid</span>
                              <span className="text-white font-bold">${order.total.toFixed(2)}</span>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                )}
              </div>

          {/* Notes Section */}
          <div className="mt-4 px-1">
            <button 
              onClick={() => setShowNotes(!showNotes)}
              className={cn(
                "flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors hover:text-orange-500",
                notes ? "text-orange-500" : "text-slate-500"
              )}
            >
              <MessageSquare size={14} />
              <span>Order Notes</span>
              {notes && <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />}
            </button>
            
            <AnimatePresence>
              {showNotes && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add special instructions, allergies, etc..."
                    className="w-full mt-3 bg-slate-800/30 border border-slate-700/50 rounded-xl p-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-orange-500/50 resize-none h-24"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            {!showNotes && notes && (
              <p className="text-xs text-slate-400 mt-2 line-clamp-1 italic">"{notes}"</p>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 space-y-4">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span>${(total + (existingOrder?.total || 0)).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tax (10%)</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-white text-xl font-bold pt-2">
              <span>Total</span>
              <span>${((total + (existingOrder?.total || 0)) * 1.1).toFixed(2)}</span>
            </div>
            
                <button 
                  disabled={cart.length === 0 && !existingOrder}
                  onClick={() => {
                    playSound('click');
                    setShowPaymentModal(true);
                  }}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:hover:bg-orange-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-orange-500/20 mt-4"
                >
                  <CreditCard size={20} />
                  Pay Now
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Customization Modal */}
      <AnimatePresence>
        {customizingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-2xl rounded-[40px] p-10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <img src={customizingProduct.image} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">Customize {customizingProduct.name}</h3>
                    <p className="text-slate-400 text-sm">Select your preferences</p>
                  </div>
                </div>
                <button onClick={() => setCustomizingProduct(null)} className="text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-8">
                {customizingProduct.customizationOptions?.map((opt) => (
                  <div key={opt.id} className="space-y-4">
                    <div className="flex justify-between items-end">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{opt.name}</p>
                      <span className="text-[10px] text-orange-500 font-bold uppercase tracking-widest bg-orange-500/10 px-2 py-0.5 rounded-md">
                        {opt.type === 'single' ? 'Pick one' : 'Select multiple'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {opt.choices.map((choice) => {
                        const isSelected = selectedCustomizations.find(sc => sc.optionId === opt.id)?.choiceIds.includes(choice.id);
                        return (
                          <button
                            key={choice.id}
                            onClick={() => toggleChoice(opt.id, choice.id, opt.type)}
                            className={cn(
                              "flex justify-between items-center p-4 rounded-2xl border transition-all text-left",
                              isSelected 
                                ? "bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-500/20" 
                                : "bg-slate-800/50 border-slate-700/50 text-slate-400 hover:border-slate-600"
                            )}
                          >
                            <span className="font-bold text-sm">{choice.name}</span>
                            {choice.price && (
                              <span className={cn("text-xs font-black", isSelected ? "text-white" : "text-orange-500")}>
                                +${choice.price.toFixed(2)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Item Price</p>
                  <h4 className="text-2xl font-bold text-white">
                    ${(customizingProduct.price + selectedCustomizations.reduce((sum, sc) => {
                      const opt = customizingProduct.customizationOptions?.find(o => o.id === sc.optionId);
                      return sum + sc.choiceIds.reduce((cSum, cid) => {
                        const choice = opt?.choices.find(c => c.id === cid);
                        return cSum + (choice?.price || 0);
                      }, 0);
                    }, 0)).toFixed(2)}
                  </h4>
                </div>
                <button 
                  onClick={() => {
                    if (editingCartIndex !== null) {
                      setCart(prev => prev.map((item, i) => 
                        i === editingCartIndex 
                          ? { ...item, selectedCustomizations } 
                          : item
                      ));
                      setEditingCartIndex(null);
                    } else {
                      addToCart(customizingProduct, selectedCustomizations);
                    }
                    setCustomizingProduct(null);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all"
                >
                  {editingCartIndex !== null ? 'Update Item' : 'Add to Order'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Confirmation Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-lg rounded-[40px] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white">Payment Summary</h3>
                <button onClick={() => setShowPaymentModal(false)} className="text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-2 no-scrollbar">
                {/* Consolidated Items List */}
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Order Details</p>
                  
                  {[...(existingOrder?.items || []), ...cart].map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-400 font-bold text-sm">{item.quantity}x</span>
                          <span className="text-white text-sm font-medium">{item.product.name}</span>
                        </div>
                        <span className="text-slate-300 font-bold text-sm">
                          ${getItemTotal(item).toFixed(2)}
                        </span>
                      </div>
                      {/* Customizations in Summary */}
                      {item.selectedCustomizations && item.selectedCustomizations.some(sc => sc.choiceIds.length > 0) && (
                        <div className="pl-8 flex flex-wrap gap-x-2">
                          {item.selectedCustomizations.map(sc => {
                            const opt = item.product.customizationOptions?.find(o => o.id === sc.optionId);
                            return sc.choiceIds.map(cid => {
                              const choice = opt?.choices.find(c => c.id === cid);
                              return (
                                <span key={cid} className="text-[10px] text-slate-500 italic">
                                  + {choice?.name}
                                </span>
                              );
                            });
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {notes && (
                  <div className="bg-orange-500/5 border border-orange-500/10 p-4 rounded-2xl">
                    <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">Order Notes</p>
                    <p className="text-slate-300 text-sm italic">"{notes}"</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-800">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span>${(total + (existingOrder?.total || 0)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Tax (10%)</span>
                  <span>${((total + (existingOrder?.total || 0)) * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white text-3xl font-bold pt-4">
                  <span>Total</span>
                  <span className="text-orange-500">${((total + (existingOrder?.total || 0)) * 1.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-800/40 rounded-[32px] border border-slate-700/50">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <PieChart size={20} className="text-blue-400" />
                    Split Bill
                  </h4>
                  <div className="flex items-center gap-2 bg-slate-900/50 p-1 rounded-xl">
                    <button 
                      onClick={() => setSplitCount(Math.max(1, splitCount - 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center text-white font-bold">{splitCount}</span>
                    <button 
                      onClick={() => setSplitCount(splitCount + 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Per Person</p>
                  <p className="text-blue-400 font-black text-xl">
                    ${(((total + (existingOrder?.total || 0)) * 1.1) / splitCount).toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-10">
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowPaymentModal(false);
                    setShowFiscalModal(true);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard size={20} />
                  Confirm Pay
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <FiscalReceiptModal 
        isOpen={showFiscalModal}
        onClose={() => setShowFiscalModal(false)}
        onComplete={(data) => {
          if (data) {
            setFiscalData(data);
            console.log('NCF Generated:', data.ncf);
          }
          
          // Store last order data for printing
          setLastOrderData({
            items: [...(existingOrder?.items || []), ...cart],
            total: (total + (existingOrder?.total || 0)) * 1.1,
            notes: notes,
            fiscalData: data || null
          });

          setShowFiscalModal(false);
          setCart([]);
          setNotes('');
          onClearTable();
          setShowSuccessModal(true);
        }}
        total={(total + (existingOrder?.total || 0)) * 1.1}
        items={[...(existingOrder?.items || []), ...cart]}
      />

      {lastOrderData && (
        <PrintableTicket 
          items={lastOrderData.items}
          total={lastOrderData.total}
          fiscalData={lastOrderData.fiscalData}
          notes={lastOrderData.notes}
        />
      )}

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && lastOrderData && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[40px] p-10 shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-emerald-500/10 rounded-[32px] flex items-center justify-center mx-auto mb-6 text-emerald-500">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Order Finalized</h3>
              <p className="text-slate-400 mb-8">The payment has been processed successfully.</p>
              
              <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 mb-8 text-left">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Amount</span>
                  <span className="text-xl font-black text-orange-500">${lastOrderData.total.toFixed(2)}</span>
                </div>
                {lastOrderData.fiscalData && (
                  <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">NCF Generated</span>
                    <span className="text-sm font-bold text-white">{lastOrderData.fiscalData.ncf}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button 
                  onClick={() => window.print()}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Printer size={20} />
                  Print Ticket
                </button>
                <button 
                  onClick={() => {
                    setShowSuccessModal(false);
                    setLastOrderData(null);
                  }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
