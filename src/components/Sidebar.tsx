import React from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  ChefHat, 
  Grid2X2, 
  Settings, 
  LogOut, 
  Calendar, 
  Smartphone, 
  Users, 
  Package, 
  BarChart3, 
  Briefcase, 
  Heart,
  Menu,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isCollapsed, onToggle }) => {
  const navItems = [
    { id: 'pos', icon: Utensils, label: 'POS' },
    { id: 'tables', icon: Grid2X2, label: 'Tables' },
    { id: 'reservations', icon: Calendar, label: 'Reservations' },
    { id: 'kitchen', icon: ChefHat, label: 'Kitchen' },
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'menu-editor', icon: Menu, label: 'Menu Editor' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'hr', icon: Briefcase, label: 'HR' },
    { id: 'crm', icon: Heart, label: 'CRM' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'customer-home', icon: Smartphone, label: 'Customer App' },
  ];

  return (
    <aside className={cn(
      "bg-[#0f172a] border-r border-slate-800 flex flex-col items-center py-8 gap-8 transition-all duration-300 relative z-[60]",
      isCollapsed ? "w-20" : "w-64 px-4"
    )}>
      <div className={cn(
        "bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20 mb-4 transition-all duration-300",
        isCollapsed ? "w-12 h-12" : "w-full h-16"
      )}>
        {isCollapsed ? (
          <span className="text-white font-bold text-xl">L</span>
        ) : (
          <span className="text-white font-black text-2xl tracking-tighter">LUMINA</span>
        )}
      </div>

      <button 
        onClick={onToggle}
        className="absolute -right-4 top-10 w-8 h-8 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-all shadow-xl"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
      
      <nav className="flex-1 flex flex-col gap-2 w-full overflow-y-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "p-4 rounded-2xl transition-all duration-300 group relative flex items-center gap-4",
              (currentView === item.id || (item.id === 'customer-home' && currentView.startsWith('customer-')))
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200",
              isCollapsed ? "justify-center" : "justify-start px-6"
            )}
          >
            <item.icon size={24} className="shrink-0" />
            {!isCollapsed && (
              <span className="font-bold text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                {item.label}
              </span>
            )}
            {isCollapsed && (
              <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                {item.label}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-2 mt-auto w-full">
        <button 
          onClick={() => onViewChange('settings')}
          className={cn(
            "p-4 rounded-2xl transition-all duration-300 group relative flex items-center gap-4",
            currentView === 'settings' 
              ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
              : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200",
            isCollapsed ? "justify-center" : "justify-start px-6"
          )}
        >
          <Settings size={24} className="shrink-0" />
          {!isCollapsed && <span className="font-bold text-sm">Settings</span>}
          {isCollapsed && (
            <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
              Settings
            </span>
          )}
        </button>
        <button className={cn(
          "p-4 rounded-2xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all flex items-center gap-4",
          isCollapsed ? "justify-center" : "justify-start px-6"
        )}>
          <LogOut size={24} className="shrink-0" />
          {!isCollapsed && <span className="font-bold text-sm">Logout</span>}
        </button>
      </div>
    </aside>
  );
};
