import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Calendar, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  PieChart,
  Menu
} from 'lucide-react';
import { MOCK_SALES_DATA, MOCK_PRODUCT_RANKING } from '../constants';
import { cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Cell,
  PieChart as RePieChart,
  Pie
} from 'recharts';

interface ReportsViewProps {
  onToggleSidebar: () => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ onToggleSidebar }) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  const totalRevenue = MOCK_SALES_DATA.reduce((acc, curr) => acc + curr.total, 0);
  const totalOrders = MOCK_SALES_DATA.reduce((acc, curr) => acc + curr.orders, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  const COLORS = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

  return (
    <div className="h-full w-full flex flex-col p-6 md:p-8 bg-[#0f172a] overflow-y-auto no-scrollbar">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Analytics & Reports</h1>
            <p className="text-slate-400 text-sm md:text-base">Deep dive into your restaurant's performance</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="bg-slate-800/50 p-1 rounded-2xl flex shrink-0">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button 
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "flex-1 sm:flex-none px-4 py-2 rounded-xl font-bold text-xs transition-all uppercase tracking-widest",
                  timeRange === range ? "bg-orange-500 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all border border-slate-700 w-full sm:w-auto">
            <Download size={20} />
            Export PDF
          </button>
        </div>
      </header>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={80} />
          </div>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-4">Total Revenue</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-4xl font-black text-white">${totalRevenue.toLocaleString()}</h3>
            <div className="flex items-center text-green-400 text-sm font-bold mb-1">
              <ArrowUpRight size={16} />
              12.5%
            </div>
          </div>
          <p className="text-slate-500 text-xs font-medium">Compared to last period</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShoppingBag size={80} />
          </div>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-4">Total Orders</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-4xl font-black text-white">{totalOrders}</h3>
            <div className="flex items-center text-green-400 text-sm font-bold mb-1">
              <ArrowUpRight size={16} />
              8.2%
            </div>
          </div>
          <p className="text-slate-500 text-xs font-medium">Compared to last period</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/40 border border-slate-700/50 rounded-[32px] p-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp size={80} />
          </div>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-4">Avg. Order Value</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-4xl font-black text-white">${avgOrderValue.toFixed(2)}</h3>
            <div className="flex items-center text-red-400 text-sm font-bold mb-1">
              <ArrowDownRight size={16} />
              2.4%
            </div>
          </div>
          <p className="text-slate-500 text-xs font-medium">Compared to last period</p>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold text-white flex items-center gap-3">
              <BarChart3 className="text-orange-500" size={24} />
              Revenue Over Time
            </h4>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_SALES_DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => val.split('-').slice(1).join('/')}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                  itemStyle={{ color: '#f97316', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#f97316" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Distribution */}
        <div className="bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
          <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <PieChart className="text-blue-500" size={24} />
            Sales by Category
          </h4>
          <div className="h-[250px] w-full mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={[
                    { name: 'Main', value: 45 },
                    { name: 'Starters', value: 25 },
                    { name: 'Drinks', value: 20 },
                    { name: 'Dessert', value: 10 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {[0, 1, 2, 3].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            {['Main', 'Starters', 'Drinks', 'Dessert'].map((cat, i) => (
              <div key={cat} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-slate-400 text-sm font-medium">{cat}</span>
                </div>
                <span className="text-white font-bold text-sm">{[45, 25, 20, 10][i]}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        {/* Top Products */}
        <div className="bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
          <h4 className="text-xl font-bold text-white mb-8">Top Selling Products</h4>
          <div className="space-y-6">
            {MOCK_PRODUCT_RANKING.map((product, i) => (
              <div key={product.productId} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 font-bold group-hover:bg-orange-500 group-hover:text-white transition-all">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-white font-bold">{product.name}</p>
                    <p className="text-slate-500 text-xs">{product.quantity} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold font-mono">${product.revenue.toLocaleString()}</p>
                  <div className="flex items-center justify-end gap-1 text-green-400 text-[10px] font-bold uppercase tracking-wider">
                    <ArrowUpRight size={12} />
                    Trending
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity / Insights */}
        <div className="bg-slate-800/20 border border-slate-700/30 rounded-[40px] p-8">
          <h4 className="text-xl font-bold text-white mb-8">Smart Insights</h4>
          <div className="space-y-6">
            <div className="p-6 bg-orange-500/10 border border-orange-500/20 rounded-3xl">
              <div className="flex gap-4">
                <div className="p-3 bg-orange-500 rounded-2xl text-white h-fit">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h5 className="text-white font-bold mb-1">Peak Hour Alert</h5>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Orders typically spike between <span className="text-orange-400 font-bold">19:00 - 21:00</span>. Consider increasing floor staff during this window.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-3xl">
              <div className="flex gap-4">
                <div className="p-3 bg-blue-500 rounded-2xl text-white h-fit">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h5 className="text-white font-bold mb-1">Inventory Optimization</h5>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    <span className="text-blue-400 font-bold">Wagyu Steak</span> sales are up 15%. Ensure your supplier order for next week accounts for this growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
