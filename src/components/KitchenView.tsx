import React from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle2, Timer, Flame, Menu } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';
import { cn } from '../lib/utils';
import { OrderStatus } from '../types';

interface KitchenViewProps {
  onToggleSidebar: () => void;
}

export const KitchenView: React.FC<KitchenViewProps> = ({ onToggleSidebar }) => {
  const columns: { id: OrderStatus; label: string; color: string }[] = [
    { id: 'pending', label: 'Pending', color: 'text-slate-400' },
    { id: 'preparing', label: 'In Preparation', color: 'text-orange-500' },
    { id: 'ready', label: 'Ready to Serve', color: 'text-emerald-500' },
  ];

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
            <h1 className="text-3xl font-bold text-white mb-2">Kitchen Display</h1>
            <p className="text-slate-400 text-sm md:text-base">Live order tracking and management</p>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 no-scrollbar">
          <div className="bg-slate-800/50 px-6 py-3 rounded-2xl border border-slate-700/50 flex items-center gap-3 shrink-0">
            <Flame className="text-orange-500" size={20} />
            <span className="text-white font-medium">8 Active Orders</span>
          </div>
          <div className="bg-slate-800/50 px-6 py-3 rounded-2xl border border-slate-700/50 flex items-center gap-3 shrink-0">
            <Timer className="text-blue-400" size={20} />
            <span className="text-white font-medium">Avg. 12m Prep</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex gap-6 md:gap-8 overflow-x-auto no-scrollbar pb-4">
        {columns.map((col) => (
          <div key={col.id} className="flex-1 flex flex-col gap-6 min-w-[300px] md:min-w-[350px]">
            <div className="flex items-center justify-between px-2">
              <h2 className={cn("text-lg font-bold uppercase tracking-wider", col.color)}>
                {col.label}
              </h2>
              <span className="bg-slate-800 text-slate-400 px-3 py-1 rounded-full text-xs font-bold">
                {MOCK_ORDERS.filter(o => o.status === col.id).length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-6">
              {MOCK_ORDERS.filter(o => o.status === col.id).map((order) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={order.id}
                  className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 shadow-xl"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-white font-bold text-xl mb-1">Table {order.tableId?.replace('t', '')}</h3>
                      <p className="text-slate-500 text-sm font-mono">{order.id}</p>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 bg-slate-900/50 px-3 py-1.5 rounded-xl text-sm">
                      <Clock size={14} />
                      <span>12:45 PM</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                          {item.quantity}
                        </div>
                        <span className="text-slate-200 font-medium">{item.product.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {col.id === 'pending' && (
                      <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-orange-500/20">
                        Start Prep
                      </button>
                    )}
                    {col.id === 'preparing' && (
                      <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/20">
                        Mark Ready
                      </button>
                    )}
                    {col.id === 'ready' && (
                      <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20">
                        Complete
                      </button>
                    )}
                    <button className="px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl transition-all">
                      <CheckCircle2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
