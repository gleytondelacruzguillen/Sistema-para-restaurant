import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ShoppingBag, DollarSign, Users, ArrowUpRight, ArrowDownRight, Bell, MessageSquare, CheckCircle2, AlertCircle, Calendar, Menu } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: '10am', sales: 400 },
  { name: '11am', sales: 700 },
  { name: '12pm', sales: 1200 },
  { name: '1pm', sales: 1500 },
  { name: '2pm', sales: 1100 },
  { name: '3pm', sales: 800 },
  { name: '4pm', sales: 950 },
  { name: '5pm', sales: 1300 },
  { name: '6pm', sales: 1800 },
  { name: '7pm', sales: 2200 },
  { name: '8pm', sales: 2100 },
];

const topProducts = [
  { name: 'Truffle Burger', sales: 145 },
  { name: 'Lobster Roll', sales: 120 },
  { name: 'Wagyu Steak', sales: 98 },
  { name: 'Aperol Spritz', sales: 85 },
  { name: 'Tiramisu', sales: 72 },
];

const notifications = [
  { id: 1, type: 'order', message: 'New order from Table 04', time: '2 min ago', icon: ShoppingBag, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 2, type: 'call', message: 'Table 02 is calling a waiter', time: '5 min ago', icon: Bell, color: 'text-red-500', bg: 'bg-red-500/10' },
  { id: 3, type: 'kitchen', message: 'Order #ORD-001 is ready', time: '8 min ago', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 4, type: 'stock', message: 'Low stock alert: Wagyu Beef', time: '15 min ago', icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-500/10' },
];

interface DashboardViewProps {
  onToggleSidebar: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onToggleSidebar }) => {
  const stats = [
    { label: 'Daily Sales', value: '$4,285.00', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10', trend: '+12.5%', trendUp: true },
    { label: 'Total Orders', value: '156', icon: ShoppingBag, color: 'text-orange-500', bg: 'bg-orange-500/10', trend: '+8.2%', trendUp: true },
    { label: 'Avg. Check', value: '$27.45', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: '-2.4%', trendUp: false },
    { label: 'New Customers', value: '42', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10', trend: '+15.3%', trendUp: true },
  ];

  return (
    <div className="h-full w-full p-8 bg-[#0f172a] flex flex-col overflow-y-auto no-scrollbar">
      <header className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
            <p className="text-slate-400 text-sm md:text-base">Performance metrics and sales insights</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={stat.label}
            className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-[32px] shadow-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-2xl", stat.bg, stat.color)}>
                <stat.icon size={24} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg",
                stat.trendUp ? "text-emerald-500 bg-emerald-500/10" : "text-red-500 bg-red-500/10"
              )}>
                {stat.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
            <h3 className="text-white text-2xl font-bold">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-slate-800/40 border border-slate-700/50 p-8 rounded-[40px] shadow-xl">
          <h3 className="text-xl font-bold text-white mb-8">Sales Overview</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px', color: '#fff' }}
                  itemStyle={{ color: '#f97316' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#f97316" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Notifications */}
        <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-[40px] shadow-xl flex flex-col">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <Bell size={24} className="text-orange-500" />
            Live Activity
          </h3>
          <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar">
            {notifications.map((notif, idx) => (
              <motion.div 
                key={notif.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4 group cursor-pointer"
              >
                <div className={cn("p-3 rounded-2xl h-fit", notif.bg, notif.color)}>
                  <notif.icon size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium leading-tight group-hover:text-orange-400 transition-colors">{notif.message}</p>
                  <p className="text-slate-500 text-xs mt-1">{notif.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white rounded-2xl font-bold transition-all">
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Top Products */}
        <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-[40px] shadow-xl">
          <h3 className="text-xl font-bold text-white mb-8">Top Products</h3>
          <div className="space-y-6">
            {topProducts.map((product, idx) => (
              <div key={product.name} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium text-sm">{product.name}</h4>
                  <div className="w-full bg-slate-900 h-2 rounded-full mt-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(product.sales / 150) * 100}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="bg-orange-500 h-full rounded-full"
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-sm font-bold">{product.sales}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-[40px] shadow-xl">
          <h3 className="text-xl font-bold text-white mb-8">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-6 bg-slate-900/50 border border-slate-700/50 rounded-3xl hover:bg-orange-500 hover:border-orange-500 transition-all group text-left">
              <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:bg-white/20 group-hover:text-white w-fit mb-4">
                <Calendar size={24} />
              </div>
              <p className="text-white font-bold">New Reservation</p>
              <p className="text-slate-500 text-xs group-hover:text-white/80">Book a table manually</p>
            </button>
            <button className="p-6 bg-slate-900/50 border border-slate-700/50 rounded-3xl hover:bg-blue-500 hover:border-blue-500 transition-all group text-left">
              <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:bg-white/20 group-hover:text-white w-fit mb-4">
                <Users size={24} />
              </div>
              <p className="text-white font-bold">Add Staff</p>
              <p className="text-slate-500 text-xs group-hover:text-white/80">Register new employee</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
