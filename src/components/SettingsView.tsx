import React from 'react';
import { motion } from 'motion/react';
import { Settings, Smartphone, Check, X, Menu, ShoppingBag, Calendar, Bell, Globe } from 'lucide-react';
import { CustomerSettings } from '../types';
import { cn } from '../lib/utils';

interface SettingsViewProps {
  settings: CustomerSettings;
  onUpdateSettings: (settings: CustomerSettings) => void;
  onToggleSidebar: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdateSettings, onToggleSidebar }) => {
  const [language, setLanguage] = React.useState<'en' | 'es' | 'it'>('en');

  const toggleSetting = (key: keyof CustomerSettings) => {
    onUpdateSettings({ ...settings, [key]: !settings[key] });
  };

  const languages = [
    { id: 'en', label: 'English', flag: '🇺🇸' },
    { id: 'es', label: 'Español', flag: '🇪🇸' },
    { id: 'it', label: 'Italiano', flag: '🇮🇹' },
  ];

  const options = [
    { key: 'allowMenu', label: 'View Menu', icon: Menu, description: 'Allow customers to browse the digital menu' },
    { key: 'allowOrdering', label: 'Place Order', icon: ShoppingBag, description: 'Enable self-ordering from the table' },
    { key: 'allowReservations', label: 'Reserve Table', icon: Calendar, description: 'Allow customers to book tables online' },
    { key: 'allowCallWaiter', label: 'Call Waiter', icon: Bell, description: 'Digital button to request assistance' },
  ];

  return (
    <div className="h-full w-full p-6 md:p-8 bg-[#0f172a] flex flex-col overflow-y-auto no-scrollbar">
      <header className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleSidebar}
            className="p-3 bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
          >
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">System Settings</h1>
            <p className="text-slate-400 text-sm md:text-base">Configure your restaurant's digital experience</p>
          </div>
        </div>
      </header>

      <div className="max-w-3xl space-y-8 pb-8">
        {/* Customer Mode Main Toggle */}
        <section className="bg-slate-800/30 border border-slate-700/50 rounded-[32px] md:rounded-[40px] p-6 md:p-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4 md:gap-6">
              <div className={cn(
                "w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl flex items-center justify-center transition-all duration-500 shrink-0",
                settings.enabled ? "bg-orange-500 shadow-lg shadow-orange-500/20" : "bg-slate-700/50"
              )}>
                <Smartphone className={cn("transition-colors", settings.enabled ? "text-white" : "text-slate-500")} size={24} />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Customer Mode</h2>
                <p className="text-slate-400 text-sm">Enable QR-code based ordering and services</p>
              </div>
            </div>
            
            <button 
              onClick={() => toggleSetting('enabled')}
              className={cn(
                "w-16 h-8 md:w-20 md:h-10 rounded-full relative transition-all duration-500 p-1 shrink-0",
                settings.enabled ? "bg-orange-500" : "bg-slate-700"
              )}
            >
              <motion.div 
                animate={{ x: settings.enabled ? (window.innerWidth < 768 ? 32 : 40) : 0 }}
                className="w-6 h-6 md:w-8 md:h-8 bg-white rounded-full shadow-lg"
              />
            </button>
          </div>

          {/* Sub-options */}
          <AnimatePresence>
            {settings.enabled && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t border-slate-700/30 overflow-hidden"
              >
                {options.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => toggleSetting(opt.key as keyof CustomerSettings)}
                    className={cn(
                      "flex items-center gap-4 p-6 rounded-3xl border transition-all text-left group",
                      settings[opt.key as keyof CustomerSettings]
                        ? "bg-orange-500/5 border-orange-500/20"
                        : "bg-slate-900/30 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                      settings[opt.key as keyof CustomerSettings]
                        ? "bg-orange-500 text-white"
                        : "bg-slate-800 text-slate-500 group-hover:text-slate-300"
                    )}>
                      <opt.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <p className={cn(
                        "font-bold transition-colors",
                        settings[opt.key as keyof CustomerSettings] ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                      )}>{opt.label}</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">{opt.description}</p>
                    </div>
                    <div className={cn(
                      "w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                      settings[opt.key as keyof CustomerSettings]
                        ? "bg-orange-500 border-orange-500 text-white"
                        : "border-slate-700 text-transparent"
                    )}>
                      <Check size={12} />
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Language Selection */}
        <section className="bg-slate-800/30 border border-slate-700/50 rounded-[40px] p-10">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-16 rounded-3xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Globe size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Language & Region</h2>
              <p className="text-slate-400">Select your preferred system language</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setLanguage(lang.id as any)}
                className={cn(
                  "flex items-center justify-between p-6 rounded-3xl border transition-all",
                  language === lang.id
                    ? "bg-blue-500/5 border-blue-500/20 text-white"
                    : "bg-slate-900/30 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <span className="font-bold">{lang.label}</span>
                </div>
                {language === lang.id && (
                  <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Check size={12} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* QR Code Preview (Mock) */}
        <section className="bg-slate-800/30 border border-slate-700/50 rounded-[40px] p-10 flex items-center gap-10">
          <div className="w-32 h-32 bg-white p-2 rounded-2xl">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://example.com" alt="QR Code" className="w-full h-full" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Your Restaurant QR</h3>
            <p className="text-slate-400 text-sm mb-4">Print this code and place it on your tables to allow customers to access the digital services.</p>
            <button className="text-orange-500 font-bold text-sm hover:underline">Download High-Res PDF</button>
          </div>
        </section>
      </div>
    </div>
  );
};

import { AnimatePresence } from 'motion/react';
