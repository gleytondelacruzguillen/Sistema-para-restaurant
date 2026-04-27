import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Clock, Plus, X, Printer, ArrowRightLeft, User, Calendar, Phone, MessageSquare, Menu } from 'lucide-react';
import { cn } from '../lib/utils';
import { Table, TableStatus, TableShape, Reservation } from '../types';
import { MOCK_ORDERS } from '../constants';
import { useSound } from '../hooks/useSound';

interface TablesViewProps {
  onTableSelect: (tableId: string) => void;
  selectedTableId: string | null;
  tables: Table[];
  onAddTable: (table: Table) => void;
  onAddReservation: (res: Reservation) => void;
  reservations: Reservation[];
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export const TablesView: React.FC<TablesViewProps> = ({ 
  onTableSelect, 
  selectedTableId, 
  tables, 
  onAddTable,
  onAddReservation,
  reservations,
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isReserving, setIsReserving] = useState(false);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSound();

  const selectedTable = tables.find(t => t.id === selectedTableId);
  const activeOrder = MOCK_ORDERS.find(o => o.tableId === selectedTableId);
  const tableReservation = reservations.find(r => r.tableId === selectedTableId && r.status === 'confirmed');

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const height = containerRef.current.offsetHeight;
        // Base dimensions for the map (desktop size)
        const baseWidth = 1000;
        const baseHeight = 600;
        
        const scaleX = width / baseWidth;
        const scaleY = height / baseHeight;
        
        // Use the smaller scale to ensure everything fits
        setScale(Math.min(scaleX, scaleY, 1.2)); // Cap at 1.2x
      }
    };

    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);
    updateScale();

    return () => observer.disconnect();
  }, []);

  const handleTableSelect = (tableId: string) => {
    playSound('click');
    onTableSelect(tableId);
  };

  const activeTablesCount = tables.filter(t => t.status === 'active' || t.status === 'occupied').length;
  const totalGuests = tables.reduce((sum, t) => sum + (t.guests || 0), 0);

  const getTableStyles = (table: Table) => {
    const base = "absolute cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-1 shadow-2xl";
    const statusStyles = {
      free: "border-2 border-slate-700/50 text-slate-500 hover:border-slate-500",
      active: "bg-orange-500 text-white shadow-orange-500/30",
      occupied: "bg-orange-500 text-white shadow-orange-500/30",
      reserved: "border-2 border-dashed border-orange-500/50 text-orange-500/80",
    };

    const shapeStyles = {
      round: "rounded-full w-20 h-20 md:w-24 md:h-24",
      square: "rounded-2xl w-20 h-20 md:w-24 md:h-24",
      rectangle: "rounded-2xl w-28 h-20 md:w-32 md:h-24",
      'long-rectangle': "rounded-[32px] w-64 h-20 md:w-80 md:h-24",
      'dotted-round': "rounded-full w-20 h-20 md:w-24 md:h-24",
    };

    return cn(
      base,
      statusStyles[table.status],
      shapeStyles[table.shape],
      selectedTableId === table.id && "ring-4 ring-white ring-offset-4 ring-offset-[#0f172a] z-10"
    );
  };

  return (
    <div className="h-full w-full bg-[#020617] flex overflow-hidden relative">
      {/* Main Map Area */}
      <div className="flex-1 flex flex-col p-8 overflow-hidden">
        <header className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 mb-8 md:mb-12">
          <div className="flex items-center gap-6">
            <button 
              onClick={onToggleSidebar}
              className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
            >
              <Menu size={24} />
            </button>
            <div className="flex gap-8 md:gap-12">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Active Tables</p>
                <h2 className="text-2xl font-bold text-white">
                  {activeTablesCount} <span className="text-slate-600">/ {tables.length}</span>
                </h2>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Total Guests</p>
                <h2 className="text-2xl font-bold text-white">{totalGuests}</h2>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 relative overflow-hidden" ref={containerRef}>
          <div 
            className="absolute inset-0 origin-top-left transition-transform duration-300"
            style={{ 
              transform: `scale(${scale})`,
              width: '1000px', // Fixed base width for scaling
              height: '600px'  // Fixed base height for scaling
            }}
          >
            {tables.map((table) => (
              <motion.div
                key={table.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => handleTableSelect(table.id)}
                style={{ left: `${table.x}%`, top: `${table.y}%` }}
                className={getTableStyles(table)}
              >
                <span className="text-lg font-bold">{table.number}</span>
                
                {/* Reservation Info Overlay */}
                {table.status === 'reserved' && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-black whitespace-nowrap shadow-lg shadow-orange-500/20 flex items-center gap-1.5 animate-pulse">
                    <Clock size={10} />
                    {reservations.find(r => r.tableId === table.id)?.time} - {reservations.find(r => r.tableId === table.id)?.customerName.split(' ')[0]}
                  </div>
                )}

                {table.guests && (
                  <div className="flex items-center gap-1 opacity-80">
                    <Users size={10} />
                    <span className="text-[10px] font-bold">{table.guests}/{table.capacity} Guests</span>
                  </div>
                )}
                {!table.guests && table.status === 'free' && (
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Available</span>
                )}
                {table.timer && (
                  <span className="text-[10px] font-bold text-orange-300 mt-1">{table.timer}</span>
                )}
              </motion.div>
            ))}

            {/* Bottom Labels */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-12 text-[10px] font-black text-slate-700 uppercase tracking-[0.3em]">
              <span>Patio Entrance</span>
              <span>•</span>
              <span>Kitchen Access</span>
              <span>•</span>
              <span>Bar Area</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Table Details */}
      <AnimatePresence>
        {selectedTable && (
          <motion.aside
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="w-96 bg-[#0f172a]/80 backdrop-blur-xl border-l border-slate-800/50 p-8 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-xl font-bold text-white">Table {selectedTable.number} Details</h3>
              <button onClick={() => onTableSelect('')} className="text-slate-500 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8 flex-1 overflow-y-auto no-scrollbar">
              {/* Server Info */}
              <section>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Server</p>
                <div className="flex items-center gap-4 bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-white font-bold">{selectedTable.server || 'No server assigned'}</p>
                    <p className="text-slate-500 text-xs">Main Hall</p>
                  </div>
                </div>
              </section>

              {/* Orders */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Orders ({activeOrder?.items.length || 0})</p>
                </div>
                <div className="space-y-3">
                  {activeOrder?.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 font-bold text-sm">{item.quantity}x</span>
                        <span className="text-white text-sm font-medium">{item.product.name}</span>
                      </div>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-wider",
                        idx === 0 ? "text-orange-500" : idx === 1 ? "text-yellow-500" : "text-slate-500"
                      )}>
                        {idx === 0 ? "Ready" : idx === 1 ? "Cooking" : "Served"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Reservation Section */}
              {tableReservation ? (
                <section className="bg-orange-500/5 border border-orange-500/20 p-6 rounded-[32px] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Calendar size={48} className="text-orange-500" />
                  </div>
                  <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Calendar size={12} />
                    Confirmed Reservation
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500">
                        <Clock size={16} />
                      </div>
                      <span className="text-white font-bold">{tableReservation.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500">
                        <User size={16} />
                      </div>
                      <span className="text-white font-bold">{tableReservation.customerName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500">
                        <Users size={16} />
                      </div>
                      <span className="text-white font-bold">{tableReservation.guests} Guests</span>
                    </div>
                  </div>
                </section>
              ) : (
                <section>
                  <button 
                    onClick={() => setIsReserving(true)}
                    className="w-full bg-slate-800/50 hover:bg-slate-800 text-slate-300 py-4 rounded-2xl font-bold transition-all border border-slate-700/30 flex items-center justify-center gap-2"
                  >
                    <Calendar size={18} />
                    Reserve Table
                  </button>
                </section>
              )}

              {/* Total */}
              <section className="mt-auto pt-8 border-t border-slate-800/50">
                <div className="flex justify-between items-end mb-8">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Bill</p>
                  <h2 className="text-4xl font-bold text-white">${activeOrder?.total.toFixed(2) || '0.00'}</h2>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-orange-500/20">
                    Print Receipt
                  </button>
                  <button 
                    onClick={() => {
                      const targetTable = prompt('Enter table number to transfer to:');
                      if (targetTable) {
                        alert(`Transferring order from Table ${selectedTable.number} to Table ${targetTable}...`);
                        onTableSelect('');
                      }
                    }}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all border border-slate-700/50 flex items-center justify-center gap-2"
                  >
                    <ArrowRightLeft size={18} />
                    Transfer Table
                  </button>
                  <button 
                    onClick={() => {
                      const targetTable = prompt('Enter table number to join with:');
                      if (targetTable) {
                        alert(`Joining Table ${selectedTable.number} with Table ${targetTable}...`);
                        onTableSelect('');
                      }
                    }}
                    className="w-full bg-slate-800/30 hover:bg-slate-800 text-slate-400 py-4 rounded-2xl font-bold transition-all border border-dashed border-slate-700/50 flex items-center justify-center gap-2"
                  >
                    <Plus size={18} />
                    Join Tables
                  </button>
                </div>
              </section>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* FAB - Add Table */}
      <button 
        onClick={() => setIsAdding(true)}
        className="absolute bottom-8 right-8 w-16 h-16 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/40 transition-all hover:scale-110 active:scale-95 z-20"
      >
        <Plus size={32} />
      </button>

      {/* Reservation Modal */}
      <AnimatePresence>
        {isReserving && selectedTable && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReserving(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-lg rounded-[40px] p-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white">Reserve Table {selectedTable.number}</h3>
                <button onClick={() => setIsReserving(false)} className="text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const newRes: Reservation = {
                  id: `res-${Date.now()}`,
                  tableId: selectedTable.id,
                  customerName: formData.get('name') as string,
                  phone: formData.get('phone') as string,
                  guests: Number(formData.get('guests')),
                  date: formData.get('date') as string,
                  time: formData.get('time') as string,
                  notes: formData.get('notes') as string,
                  status: 'confirmed',
                };
                onAddReservation(newRes);
                playSound('success');
                setIsReserving(false);
                alert(`Reservation confirmed for ${newRes.customerName}! A reminder will be sent 30 min before.`);
              }} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Customer Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                      <input name="name" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="John Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                      <input name="phone" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="+34 600..." />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                      <input name="guests" type="number" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue={selectedTable.capacity} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Date</label>
                    <input name="date" type="date" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Time</label>
                    <input name="time" type="time" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" defaultValue="19:30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Special Notes</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 text-slate-600" size={18} />
                    <textarea name="notes" className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 h-24 resize-none" placeholder="Allergies, window seat, etc..." />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsReserving(false)} className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-bold">Cancel</button>
                  <button type="submit" className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20">Confirm Reservation</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Table Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[40px] p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-white mb-8">Create New Table</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const newTable: Table = {
                  id: `t${Date.now()}`,
                  number: formData.get('number') as string,
                  capacity: Number(formData.get('capacity')),
                  shape: formData.get('shape') as TableShape,
                  status: 'free',
                  x: Math.random() * 70 + 10,
                  y: Math.random() * 60 + 10,
                };
                onAddTable(newTable);
                playSound('success');
                setIsAdding(false);
              }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Table Number</label>
                  <input name="number" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="e.g. 10" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Capacity</label>
                  <input name="capacity" type="number" required className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="e.g. 4" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Shape</label>
                  <select name="shape" className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 appearance-none">
                    <option value="round">Round</option>
                    <option value="square">Square</option>
                    <option value="rectangle">Rectangle</option>
                    <option value="long-rectangle">Long Rectangle</option>
                    <option value="dotted-round">Dotted Round</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsAdding(false)} className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-bold">Cancel</button>
                  <button type="submit" className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20">Create Table</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
