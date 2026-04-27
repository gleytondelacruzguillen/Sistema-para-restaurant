import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Clock, 
  DollarSign, 
  Calendar, 
  UserPlus, 
  Search, 
  CheckCircle2, 
  XCircle, 
  MoreVertical,
  Edit2,
  Trash2,
  X,
  Check,
  Briefcase,
  TrendingUp,
  Award,
  Menu
} from 'lucide-react';
import { User, UserRole, AttendanceRecord, TipRecord } from '../types';
import { MOCK_USERS } from '../constants';
import { cn } from '../lib/utils';

interface HRViewProps {
  onToggleSidebar: () => void;
}

export const HRView: React.FC<HRViewProps> = ({ onToggleSidebar }) => {
  const [activeTab, setActiveTab] = useState<'staff' | 'attendance' | 'tips'>('staff');
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'server',
    status: 'active'
  });

  // Mock Attendance
  const [attendance] = useState<AttendanceRecord[]>([
    { id: 'a1', userId: 'u1', clockIn: new Date('2026-04-01T08:00:00'), totalHours: 8 },
    { id: 'a2', userId: 'u2', clockIn: new Date('2026-04-01T09:00:00'), totalHours: 7.5 },
    { id: 'a3', userId: 'u3', clockIn: new Date('2026-04-01T10:00:00'), totalHours: 6 },
    { id: 'a4', userId: 'u4', clockIn: new Date('2026-04-01T11:00:00'), totalHours: 5 },
  ]);

  // Mock Tips
  const [tips] = useState<TipRecord[]>([
    { id: 't1', userId: 'u4', amount: 45.50, date: new Date(), orderId: 'ORD-001' },
    { id: 't2', userId: 'u4', amount: 12.00, date: new Date(), orderId: 'ORD-002' },
    { id: 't3', userId: 'u4', amount: 25.00, date: new Date(), orderId: 'ORD-003' },
  ]);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', role: 'server', status: 'active' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...formData } as User : u));
    } else {
      const newUser: User = {
        id: `u${Date.now()}`,
        name: formData.name || '',
        email: formData.email || '',
        role: formData.role as UserRole || 'server',
        status: formData.status as any || 'active',
        joinedDate: new Date().toISOString().split('T')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}&background=f97316&color=fff`
      };
      setUsers(prev => [...prev, newUser]);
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
            <h1 className="text-3xl font-bold text-white mb-2">Human Resources</h1>
            <p className="text-slate-400 text-sm md:text-base">Manage your team, attendance, and performance</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="bg-slate-800/50 p-1 rounded-2xl flex shrink-0">
            {(['staff', 'attendance', 'tips'] as const).map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2 rounded-xl font-bold text-sm transition-all capitalize",
                  activeTab === tab ? "bg-orange-500 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all shrink-0"
          >
            <UserPlus size={20} />
            Add Staff
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <Users size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Team Size</p>
          </div>
          <h3 className="text-3xl font-bold text-white">{users.length}</h3>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
              <Clock size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Active Now</p>
          </div>
          <h3 className="text-3xl font-bold text-green-400">{users.filter(u => u.status === 'active').length}</h3>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
              <DollarSign size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Tips Today</p>
          </div>
          <h3 className="text-3xl font-bold text-orange-400">${tips.reduce((a, b) => a + b.amount, 0).toFixed(2)}</h3>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
              <Award size={20} />
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Top Performer</p>
          </div>
          <h3 className="text-xl font-bold text-white">Elena Ricci</h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-slate-800/20 border border-slate-700/30 rounded-[32px] overflow-hidden flex flex-col">
        {activeTab === 'staff' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Employee</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Role</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Performance</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="group hover:bg-slate-700/20 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-slate-700" alt="" />
                        <div>
                          <p className="text-white font-bold text-sm">{user.name}</p>
                          <p className="text-slate-500 text-xs">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-[10px] font-bold uppercase tracking-wider border border-slate-600/50">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className={cn(
                        "inline-flex items-center gap-1.5",
                        user.status === 'active' ? "text-green-400" : "text-slate-500"
                      )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", user.status === 'active' ? "bg-green-400" : "bg-slate-500")} />
                        <span className="text-xs font-bold uppercase tracking-wider">{user.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-1 text-orange-400">
                        <Award size={14} />
                        <span className="text-xs font-bold">4.8/5.0</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleOpenModal(user)} className="p-2 text-slate-400 hover:text-orange-500 hover:bg-slate-700/50 rounded-xl transition-all">
                          <Edit2 size={18} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-xl transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Employee</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Clock In</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Clock Out</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Total Hours</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {attendance.map((record) => {
                  const user = users.find(u => u.id === record.userId);
                  return (
                    <tr key={record.id} className="group hover:bg-slate-700/20 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <img src={user?.avatar} className="w-8 h-8 rounded-full border border-slate-700" alt="" />
                          <p className="text-white font-bold text-sm">{user?.name}</p>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-sm font-mono">{record.clockIn.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td className="px-8 py-5 text-slate-400 text-sm font-mono">{record.clockOut ? record.clockOut.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</td>
                      <td className="px-8 py-5 text-white font-bold text-sm">{record.totalHours}h</td>
                      <td className="px-8 py-5 text-right">
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-500/20">
                          Verified
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Employee</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Order ID</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Date</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Amount</th>
                  <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {tips.map((tip) => {
                  const user = users.find(u => u.id === tip.userId);
                  return (
                    <tr key={tip.id} className="group hover:bg-slate-700/20 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <img src={user?.avatar} className="w-8 h-8 rounded-full border border-slate-700" alt="" />
                          <p className="text-white font-bold text-sm">{user?.name}</p>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-sm font-mono">{tip.orderId}</td>
                      <td className="px-8 py-5 text-slate-400 text-sm">{tip.date.toLocaleDateString()}</td>
                      <td className="px-8 py-5 text-orange-400 font-bold text-sm">${tip.amount.toFixed(2)}</td>
                      <td className="px-8 py-5 text-right">
                        <button className="p-2 text-slate-400 hover:text-white transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[40px] p-10 shadow-2xl overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white">{editingUser ? 'Edit Staff' : 'Add New Staff'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white"><X size={24} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                  <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Email</label>
                  <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Role</label>
                    <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value as any })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none">
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="chef">Chef</option>
                      <option value="server">Server</option>
                      <option value="host">Host</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Status</label>
                    <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none">
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all">Cancel</button>
                  <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"><Check size={20} />Save Staff</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
