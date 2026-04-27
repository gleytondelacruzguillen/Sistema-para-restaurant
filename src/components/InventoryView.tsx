import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle, 
  TrendingDown, 
  Truck, 
  Edit2, 
  Trash2, 
  X, 
  Check,
  Filter,
  Menu
} from 'lucide-react';
import { Ingredient, Supplier } from '../types';
import { MOCK_INGREDIENTS, MOCK_SUPPLIERS } from '../constants';
import { cn } from '../lib/utils';

interface InventoryViewProps {
  onToggleSidebar: () => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ onToggleSidebar }) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(MOCK_INGREDIENTS);
  const [suppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'stock' | 'suppliers'>('stock');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);

  const [formData, setFormData] = useState<Partial<Ingredient>>({
    name: '',
    stock: 0,
    minStock: 0,
    unit: 'kg',
    category: 'General',
    pricePerUnit: 0
  });

  const filteredIngredients = ingredients.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (item?: Ingredient) => {
    if (item) {
      setEditingIngredient(item);
      setFormData(item);
    } else {
      setEditingIngredient(null);
      setFormData({
        name: '',
        stock: 0,
        minStock: 0,
        unit: 'kg',
        category: 'General',
        pricePerUnit: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingIngredient) {
      setIngredients(prev => prev.map(i => i.id === editingIngredient.id ? { ...i, ...formData } as Ingredient : i));
    } else {
      const newItem: Ingredient = {
        id: `i${Date.now()}`,
        name: formData.name || '',
        stock: Number(formData.stock) || 0,
        minStock: Number(formData.minStock) || 0,
        unit: formData.unit as any || 'kg',
        category: formData.category || 'General',
        pricePerUnit: Number(formData.pricePerUnit) || 0
      };
      setIngredients(prev => [...prev, newItem]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setIngredients(prev => prev.filter(i => i.id !== id));
    }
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
            <h1 className="text-3xl font-bold text-white mb-2">Inventory Management</h1>
            <p className="text-slate-400 text-sm md:text-base">Track stock levels, ingredients, and suppliers</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="bg-slate-800/50 p-1 rounded-2xl flex shrink-0">
            <button 
              onClick={() => setActiveTab('stock')}
              className={cn(
                "px-6 py-2 rounded-xl font-bold text-sm transition-all",
                activeTab === 'stock' ? "bg-orange-500 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
              )}
            >
              Stock
            </button>
            <button 
              onClick={() => setActiveTab('suppliers')}
              className={cn(
                "px-6 py-2 rounded-xl font-bold text-sm transition-all",
                activeTab === 'suppliers' ? "bg-orange-500 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
              )}
            >
              Suppliers
            </button>
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all shrink-0"
          >
            <Plus size={20} />
            Add {activeTab === 'stock' ? 'Ingredient' : 'Supplier'}
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <Package size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Items</p>
          </div>
          <h3 className="text-3xl font-bold text-white">{ingredients.length}</h3>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
              <AlertTriangle size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Low Stock</p>
          </div>
          <h3 className="text-3xl font-bold text-red-400">{ingredients.filter(i => i.stock <= i.minStock).length}</h3>
        </div>
        <div className="sm:col-span-2 bg-slate-800/40 border border-slate-700/50 rounded-3xl p-4 flex items-center">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-slate-800/20 border border-slate-700/30 rounded-[32px] overflow-hidden flex flex-col">
        {activeTab === 'stock' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Ingredient</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Category</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Stock Level</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Unit Price</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {filteredIngredients.map((item) => (
                  <tr key={item.id} className="group hover:bg-slate-700/20 transition-colors">
                    <td className="px-8 py-5">
                      <div>
                        <p className="text-white font-bold text-sm">{item.name}</p>
                        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">ID: {item.id}</p>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-[10px] font-bold uppercase tracking-wider border border-slate-600/50">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col gap-1.5 w-32">
                        <div className="flex justify-between items-end">
                          <span className={cn(
                            "text-xs font-bold",
                            item.stock <= item.minStock ? "text-red-400" : "text-green-400"
                          )}>
                            {item.stock} {item.unit}
                          </span>
                          <span className="text-[10px] text-slate-500 font-bold">Min: {item.minStock}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full transition-all duration-500",
                              item.stock <= item.minStock ? "bg-red-500" : "bg-green-500"
                            )}
                            style={{ width: `${Math.min((item.stock / (item.minStock * 2)) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-white font-mono text-sm">
                      ${item.pricePerUnit.toFixed(2)}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(item)}
                          className="p-2 text-slate-400 hover:text-orange-500 hover:bg-slate-700/50 rounded-xl transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
            {suppliers.map(supplier => (
              <div key={supplier.id} className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 hover:border-orange-500/30 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-400">
                    <Truck size={24} />
                  </div>
                  <button className="p-2 text-slate-500 hover:text-white transition-colors">
                    <Edit2 size={18} />
                  </button>
                </div>
                <h4 className="text-white font-bold text-lg mb-1">{supplier.name}</h4>
                <p className="text-slate-500 text-xs mb-4 uppercase font-bold tracking-widest">{supplier.category}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-slate-400 text-sm">
                    <Check size={14} className="text-green-400" />
                    <span>{supplier.contact}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-400 text-sm">
                    <TrendingDown size={14} className="text-slate-500" />
                    <span>{supplier.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[40px] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white">
                  {editingIngredient ? 'Edit Ingredient' : 'Add New Ingredient'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Stock</label>
                    <input 
                      required
                      type="number" 
                      step="0.1"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Min Stock</label>
                    <input 
                      required
                      type="number" 
                      step="0.1"
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Unit</label>
                    <select 
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value as any })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none"
                    >
                      <option value="kg">Kilograms (kg)</option>
                      <option value="g">Grams (g)</option>
                      <option value="l">Liters (l)</option>
                      <option value="ml">Milliliters (ml)</option>
                      <option value="unit">Units</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Price/Unit</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={formData.pricePerUnit}
                      onChange={(e) => setFormData({ ...formData, pricePerUnit: Number(e.target.value) })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={20} />
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
