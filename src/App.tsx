/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { POSView } from './components/POSView';
import { TablesView } from './components/TablesView';
import { KitchenView } from './components/KitchenView';
import { DashboardView } from './components/DashboardView';
import { ReservationsView } from './components/ReservationsView';
import { SettingsView } from './components/SettingsView';
import { UsersView } from './components/UsersView';
import { InventoryView } from './components/InventoryView';
import { MenuEditorView } from './components/MenuEditorView';
import { ReportsView } from './components/ReportsView';
import { HRView } from './components/HRView';
import { CRMView } from './components/CRMView';
import { CustomerApp } from './components/CustomerApp';
import { View, Table, Reservation, CustomerSettings, OrderItem } from './types';
import { TABLES as INITIAL_TABLES, MOCK_RESERVATIONS } from './constants';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('pos');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [reservations, setReservations] = useState<Reservation[]>(MOCK_RESERVATIONS);
  const [customerSettings, setCustomerSettings] = useState<CustomerSettings>({
    enabled: true,
    allowMenu: true,
    allowOrdering: true,
    allowReservations: true,
    allowCallWaiter: true,
  });

  const handleTableSelect = (tableId: string) => {
    setSelectedTableId(tableId);
  };

  const handleAddTable = (newTable: Table) => {
    setTables(prev => [...prev, newTable]);
  };

  const handleAddReservation = (newRes: Reservation) => {
    setReservations(prev => [...prev, newRes]);
    // Update table status if it's for today
    setTables(prev => prev.map(t => 
      t.id === newRes.tableId ? { ...t, status: 'reserved', timer: newRes.time } : t
    ));
  };

  const handlePlaceOrder = (items: OrderItem[]) => {
    console.log('Order placed from customer app:', items);
    // In a real app, this would create a new order in the system
  };

  const renderView = () => {
    switch (currentView) {
      case 'pos':
        return (
          <POSView 
            selectedTableId={selectedTableId} 
            onClearTable={() => setSelectedTableId(null)} 
            tables={tables} 
            isSidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        );
      case 'tables':
        return (
          <TablesView 
            onTableSelect={handleTableSelect} 
            selectedTableId={selectedTableId} 
            tables={tables}
            onAddTable={handleAddTable}
            onAddReservation={handleAddReservation}
            reservations={reservations}
            isSidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        );
      case 'kitchen':
        return <KitchenView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'dashboard':
        return <DashboardView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'reservations':
        return (
          <ReservationsView 
            reservations={reservations} 
            tables={tables} 
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        );
      case 'settings':
        return (
          <SettingsView 
            settings={customerSettings} 
            onUpdateSettings={setCustomerSettings} 
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        );
      case 'users':
        return <UsersView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'inventory':
        return <InventoryView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'menu-editor':
        return <MenuEditorView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'reports':
        return <ReportsView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'hr':
        return <HRView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'crm':
        return <CRMView onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />;
      case 'customer-home':
      case 'customer-menu':
      case 'customer-cart':
      case 'customer-reserve':
        return (
          <div className="h-full w-full flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md aspect-[9/19.5] max-h-[90vh] rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative">
              <CustomerApp 
                settings={customerSettings} 
                onAddReservation={handleAddReservation}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>
            <div className="ml-8 text-slate-400 max-w-xs hidden lg:block">
              <h3 className="text-white font-bold mb-2">Customer Preview</h3>
              <p className="text-sm">This is how your customers see the restaurant on their mobile devices after scanning the QR code.</p>
            </div>
          </div>
        );
      default:
        return <POSView selectedTableId={selectedTableId} onClearTable={() => setSelectedTableId(null)} tables={tables} />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#0f172a] text-slate-200 font-sans overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="h-full w-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
