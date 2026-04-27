import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Search, 
  Star, 
  Mail, 
  Phone, 
  Calendar, 
  DollarSign, 
  Award, 
  History, 
  Plus,
  X,
  Check,
  MoreVertical,
  ChevronRight,
  MessageSquare,
  Menu
} from 'lucide-react';
import { CustomerProfile } from '../types';
import { MOCK_CUSTOMERS } from '../constants';
import { cn } from '../lib/utils';

interface CRMViewProps {
  onToggleSidebar: () => void;
}

export const CRMView: React.FC<CRMViewProps> = ({ onToggleSidebar }) => {
  const [customers, setCustomers] = useState<CustomerProfile[]>(MOCK_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full w-full flex flex-col lg:flex-row bg-[#0f172a] overflow-hidden">
      {/* Left Sidebar: Customer List */}
      <div className={cn(
        "w-full lg:w-96 border-r border-slate-800 flex flex-col transition-all duration-300",
        selectedCustomer && "hidden lg:flex"
      )}>
        <div className="p-6 md:p-8 border-b border-slate-800">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={onToggleSidebar}
                className="p-2 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-xl transition-all"
              >
                <Menu size={20} />
              </button>
              <h1 className="text-2xl font-bold text-white">Customers</h1>
            </div>
            <button className="p-2 bg-orange-500 rounded-xl text-white hover:bg-orange-600 transition-colors">
              <Plus size={20} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredCustomers.map(customer => (
            <button
              key={customer.id}
              onClick={() => setSelectedCustomer(customer)}
              className={cn(
                "w-full p-6 flex items-center gap-4 border-b border-slate-800/50 transition-all text-left",
                selectedCustomer?.id === customer.id ? "bg-orange-500/10 border-l-4 border-l-orange-500" : "hover:bg-slate-800/30"
              )}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 font-bold text-lg">
                {customer.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold truncate">{customer.name}</p>
                <p className="text-slate-500 text-xs truncate">{customer.email}</p>
              </div>
              <div className="text-right">
                <p className="text-orange-400 font-bold text-sm">{customer.points}</p>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Points</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content: Customer Details */}
      <div className={cn(
        "flex-1 flex flex-col overflow-y-auto",
        !selectedCustomer && "hidden lg:flex"
      )}>
        {selectedCustomer ? (
          <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center">
                <button 
                  onClick={() => setSelectedCustomer(null)}
                  className="lg:hidden p-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all mb-2"
                >
                  <ChevronRight size={20} className="rotate-180" />
                </button>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[32px] bg-slate-800 flex items-center justify-center text-slate-400 font-bold text-3xl sm:text-4xl border-4 border-slate-700 shadow-xl shrink-0">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-3xl sm:text-4xl font-black text-white">{selectedCustomer.name}</h2>
                    <div className="px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-orange-500/20">
                      VIP Member
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-slate-400">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-slate-500" />
                      <span className="text-sm">{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-slate-500" />
                      <span className="text-sm">{selectedCustomer.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none p-4 bg-slate-800 text-white rounded-2xl hover:bg-slate-700 transition-all flex justify-center">
                  <MessageSquare size={20} />
                </button>
                <button className="flex-[2] sm:flex-none px-6 py-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
                  Edit Profile
                </button>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Loyalty Points</p>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-400">
                    <Star size={24} />
                  </div>
                  <h3 className="text-3xl font-black text-white">{selectedCustomer.points}</h3>
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Total Spent</p>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-2xl text-green-400">
                    <DollarSign size={24} />
                  </div>
                  <h3 className="text-3xl font-black text-white">${selectedCustomer.totalSpent.toLocaleString()}</h3>
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Last Visit</p>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400">
                    <Calendar size={24} />
                  </div>
                  <h3 className="text-xl font-black text-white">{selectedCustomer.lastVisit.toLocaleDateString()}</h3>
                </div>
              </div>
            </div>

            {/* Preferences & History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Heart className="text-red-400" size={24} />
                  Preferences
                </h4>
                <div className="flex flex-wrap gap-3">
                  {selectedCustomer.preferences?.map(pref => (
                    <span key={pref} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-sm border border-slate-700">
                      {pref}
                    </span>
                  ))}
                  <button className="px-4 py-2 border border-dashed border-slate-700 text-slate-500 rounded-xl text-sm hover:text-white hover:border-white transition-all">
                    + Add preference
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <History className="text-blue-400" size={24} />
                  Recent Activity
                </h4>
                <div className="space-y-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500">
                          <History size={18} />
                        </div>
                        <div>
                          <p className="text-white font-bold text-sm">Dinner at Table 04</p>
                          <p className="text-slate-500 text-xs">March {20 + i}, 2026</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold text-sm">$145.00</p>
                        <ChevronRight size={16} className="text-slate-600 group-hover:text-white transition-colors ml-auto" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
            <Heart size={80} className="mb-6 opacity-10" />
            <h3 className="text-2xl font-bold text-slate-400">Select a customer</h3>
            <p className="text-slate-600">Choose a profile from the list to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};
