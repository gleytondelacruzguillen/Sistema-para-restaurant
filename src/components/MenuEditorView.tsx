import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  Check, 
  Image as ImageIcon,
  DollarSign,
  Tag,
  Layers,
  ChevronRight,
  Settings2,
  Menu
} from 'lucide-react';
import { Product, CustomizationOption } from '../types';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

interface MenuEditorViewProps {
  onToggleSidebar: () => void;
}

export const MenuEditorView: React.FC<MenuEditorViewProps> = ({ onToggleSidebar }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: 'Main',
    image: ''
  });

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: 0, category: 'Main', image: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...formData } as Product : p));
    } else {
      const newProduct: Product = {
        id: `${Date.now()}`,
        name: formData.name || '',
        price: Number(formData.price) || 0,
        category: formData.category || 'Main',
        image: formData.image || 'https://picsum.photos/seed/food/400/400'
      };
      setProducts(prev => [...prev, newProduct]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="h-full w-full flex flex-col p-8 bg-[#0f172a] overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Menu Management</h1>
            <p className="text-slate-400 text-sm md:text-base">Create and edit your restaurant's menu items</p>
          </div>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all w-full md:w-auto shrink-0"
        >
          <Plus size={20} />
          Add New Product
        </button>
      </header>

      {/* Filters */}
      <div className="flex gap-6 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <div className="relative min-w-[300px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/40 border border-slate-700/50 text-white pl-12 pr-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-3 rounded-2xl font-bold text-sm transition-all whitespace-nowrap border",
                activeCategory === cat 
                  ? "bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20" 
                  : "bg-slate-800/40 text-slate-400 border-slate-700/50 hover:text-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-slate-800/20 border border-slate-700/30 rounded-[32px] overflow-hidden group hover:border-orange-500/30 transition-all flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 gap-2">
                    <button 
                      onClick={() => handleOpenModal(product)}
                      className="flex-1 bg-white text-slate-900 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Edit2 size={16} />
                      Edit
                    </button>
                    <button className="p-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all backdrop-blur-md border border-red-500/30">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-slate-900/80 backdrop-blur-md text-white rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-700/50">
                    {product.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold text-lg leading-tight">{product.name}</h4>
                    <span className="text-orange-400 font-black font-mono">${product.price.toFixed(2)}</span>
                  </div>
                  <div className="mt-auto flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <Settings2 size={12} />
                    {product.customizationOptions?.length || 0} Customizations
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[40px] p-10 shadow-2xl overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white"><X size={24} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Product Name</label>
                  <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Price ($)</label>
                    <input required type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Category</label>
                    <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none">
                      <option value="Main">Main</option>
                      <option value="Starters">Starters</option>
                      <option value="Drinks">Drinks</option>
                      <option value="Dessert">Dessert</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Image URL</label>
                  <input type="text" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all" />
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all">Cancel</button>
                  <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"><Check size={20} />Save Product</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
