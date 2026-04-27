import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Users, MessageSquare, Plus, Search, ChevronRight, Menu } from 'lucide-react';
import { Reservation, Table } from '../types';
import { cn } from '../lib/utils';

interface ReservationsViewProps {
  reservations: Reservation[];
  tables: Table[];
  onToggleSidebar: () => void;
}

export const ReservationsView: React.FC<ReservationsViewProps> = ({ reservations, tables, onToggleSidebar }) => {
  const getTableNumber = (tableId: string) => {
    return tables.find(t => t.id === tableId)?.number || '??';
  };

  const getStatusColor = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'pending': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'seated': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <div className="h-full w-full p-8 bg-[#0f172a] flex flex-col overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Reservations Agenda</h1>
            <p className="text-slate-400 flex items-center gap-2 text-sm md:text-base">
              <Calendar size={16} />
              Today, April 1st, 2026
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search customer..." 
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl pl-12 pr-6 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 w-full transition-all"
            />
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/20 shrink-0">
            <Plus size={20} />
            New Reservation
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pr-2">
        <div className="space-y-4">
          {reservations.sort((a, b) => a.time.localeCompare(b.time)).map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-slate-800/30 border border-slate-700/50 rounded-[32px] p-6 hover:bg-slate-800/50 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 md:gap-8">
                  {/* Time & Table */}
                  <div className="flex flex-col items-center justify-center bg-slate-900/50 rounded-2xl p-4 min-w-[100px] border border-slate-700/30">
                    <div className="flex items-center gap-2 text-orange-500 font-black text-xl">
                      <Clock size={18} />
                      {res.time}
                    </div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                      Table {getTableNumber(res.tableId)}
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors">
                      {res.customerName}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Phone size={14} className="text-slate-500" />
                        {res.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={14} className="text-slate-500" />
                        {res.guests} Guests
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {res.notes && (
                    <div className="flex items-center gap-2 text-slate-500 bg-slate-900/30 px-4 py-2 rounded-xl text-sm italic max-w-xs truncate">
                      <MessageSquare size={14} />
                      {res.notes}
                    </div>
                  )}
                  
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border",
                    getStatusColor(res.status)
                  )}>
                    {res.status}
                  </div>

                  <button className="p-3 bg-slate-900/50 rounded-xl text-slate-500 hover:text-white hover:bg-slate-800 transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {reservations.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-4">
              <Calendar size={64} className="opacity-20" />
              <p className="text-xl font-medium">No reservations for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats Footer */}
      <footer className="mt-8 pt-8 border-t border-slate-800 flex flex-wrap gap-8 md:gap-12">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Bookings</span>
          <span className="text-xl md:text-2xl font-bold text-white">{reservations.length}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Guests</span>
          <span className="text-xl md:text-2xl font-bold text-white">
            {reservations.reduce((sum, r) => sum + r.guests, 0)}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Confirmed</span>
          <span className="text-xl md:text-2xl font-bold text-emerald-500">
            {reservations.filter(r => r.status === 'confirmed').length}
          </span>
        </div>
      </footer>
    </div>
  );
};
