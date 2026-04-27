import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserPlus, 
  Search, 
  MoreVertical, 
  Shield, 
  User as UserIcon, 
  Mail, 
  Calendar, 
  X, 
  Check,
  Edit2,
  Trash2,
  UserCheck,
  UserX,
  Menu
} from 'lucide-react';
import { User, UserRole, UserStatus } from '../types';
import { MOCK_USERS } from '../constants';
import { cn } from '../lib/utils';

interface UsersViewProps {
  onToggleSidebar: () => void;
}

export const UsersView: React.FC<UsersViewProps> = ({ onToggleSidebar }) => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'server',
    status: 'active'
  });

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        role: 'server',
        status: 'active'
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...formData } as User : u));
    } else {
      const newUser: User = {
        id: `u${Date.now()}`,
        name: formData.name || '',
        email: formData.email || '',
        role: formData.role as UserRole || 'server',
        status: formData.status as UserStatus || 'active',
        joinedDate: new Date().toISOString().split('T')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}&background=f97316&color=fff`
      };
      setUsers(prev => [...prev, newUser]);
    }
    
    setIsModalOpen(false);
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'admin': return <Shield size={14} className="text-red-400" />;
      case 'manager': return <Shield size={14} className="text-orange-400" />;
      default: return <UserIcon size={14} className="text-slate-400" />;
    }
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'manager': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'chef': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'server': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'host': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="h-full w-full flex flex-col p-6 md:p-8 bg-[#0f172a] overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">User Management</h1>
            <p className="text-slate-400 text-sm md:text-base">Manage your restaurant staff and permissions</p>
          </div>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all w-full md:w-auto shrink-0"
        >
          <UserPlus size={20} />
          Add New User
        </button>
      </header>

      {/* Stats & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Total Staff</p>
          <h3 className="text-3xl font-bold text-white">{users.length}</h3>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Active Now</p>
          <h3 className="text-3xl font-bold text-green-400">{users.filter(u => u.status === 'active').length}</h3>
        </div>
        <div className="md:col-span-2 bg-slate-800/40 border border-slate-700/50 rounded-3xl p-4 flex items-center">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, email or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="flex-1 bg-slate-800/20 border border-slate-700/30 rounded-[32px] overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">User</th>
                <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Role</th>
                <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest">Joined Date</th>
                <th className="px-8 py-5 text-slate-500 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user) => (
                  <motion.tr 
                    key={user.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-slate-700/20 transition-colors"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img 
                          src={user.avatar} 
                          alt={user.name} 
                          className="w-10 h-10 rounded-full object-cover border-2 border-slate-700"
                        />
                        <div>
                          <p className="text-white font-bold text-sm">{user.name}</p>
                          <p className="text-slate-500 text-xs">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider",
                        getRoleBadgeColor(user.role)
                      )}>
                        {getRoleIcon(user.role)}
                        {user.role}
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className={cn(
                        "inline-flex items-center gap-1.5",
                        user.status === 'active' ? "text-green-400" : "text-slate-500"
                      )}>
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          user.status === 'active' ? "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" : "bg-slate-500"
                        )} />
                        <span className="text-xs font-bold uppercase tracking-wider">{user.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <Calendar size={14} />
                        {user.joinedDate}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(user)}
                          className="p-2 text-slate-400 hover:text-orange-500 hover:bg-slate-700/50 rounded-xl transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 py-20">
            <UserX size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium">No users found</p>
            <p className="text-sm">Try adjusting your search query</p>
          </div>
        )}
      </div>

      {/* Add/Edit User Modal */}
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
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@restaurant.com"
                      className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-6 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Role</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none"
                    >
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="chef">Chef</option>
                      <option value="server">Server</option>
                      <option value="host">Host</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as UserStatus })}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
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
                    {editingUser ? <Check size={20} /> : <UserPlus size={20} />}
                    {editingUser ? 'Update User' : 'Create User'}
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
