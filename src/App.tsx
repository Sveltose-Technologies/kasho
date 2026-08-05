import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  ArrowRightLeft,
  Sparkles,
  ShieldCheck,
  Menu,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Database,
  ArrowUpRight,
  Home,
  ShoppingCart,
  TrendingUp,
  Landmark,
  BarChart2,
  Grid,
  Wrench,
  Settings,
  CreditCard,
  Plus,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useBusinessData } from './hooks/useBusinessData';
import DashboardView from './components/DashboardView';
import PartiesView from './components/PartiesView';
import ItemsView from './components/ItemsView';
import SalesView from './components/SalesView';
import TransactionsView from './components/TransactionsView';
import EditProfileView from './components/EditProfileView';
import SettingsView from './components/SettingsView';
import CashInHandView from './components/CashInHandView';
import BankAccountsView from './components/BankAccountsView';
import LoanAccountsView from './components/LoanAccountsView';
import ChequesView from './components/ChequesView';
import ReportsView from './components/ReportsView';
import GenericSalesView from './components/GenericSalesView';
import SaleOrderView from './components/SaleOrderView';
import DeliveryChallanView from './components/DeliveryChallanView';
import CreditNoteView from './components/CreditNoteView';
import PurchaseBillsView from './components/PurchaseBillsView';
import PaymentInView from './components/PaymentInView';
import PaymentOutView from './components/PaymentOutView';
import ExpensesView from './components/ExpensesView';
import PurchaseOrderView from './components/PurchaseOrderView';
import PurchaseReturnView from './components/PurchaseReturnView';
import GodownsView from './components/GodownsView';
import LoyaltyPointsView from './components/LoyaltyPointsView';
import AddDebitNoteTabsContainer from './components/AddDebitNoteTabsContainer';
import StockTransferView from './components/StockTransferView';
import { SalesInvoice, Godown, StockTransfer } from './types';

export default function App() {
  const {
    stats,
    parties,
    items,
    invoices,
    transactions,
    loading,
    error,
    aiAnalysis,
    aiLoading,
    refresh,
    addParty,
    updateParty,
    deleteParty,
    addItem,
    updateItem,
    deleteItem,
    createSaleInvoice,
    recordPayment,
    generateAiConsulting,
    profile,
    updateProfile
  } = useBusinessData();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedInvoice, setSelectedInvoice] = useState<SalesInvoice | null>(null);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>('parties');
  const [loyaltyEnabled, setLoyaltyEnabled] = useState(false);
  const [godownEnabled, setGodownEnabled] = useState(true);
  const [debitNotes, setDebitNotes] = useState<any[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  const [godowns, setGodowns] = useState<Godown[]>([
    { id: '1', name: 'Main Godown', type: 'Main Godown', phone: '', email: '', gstin: '', pincode: '', address: '' }
  ]);
  const [stockTransfers, setStockTransfers] = useState<StockTransfer[]>([]);

  const handleCreateDebitNote = async (data: any) => {
    const party = parties.find(p => p.id === data.partyId);
    const newDebitNote = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      partyName: party?.name || 'Unknown Party',
      createdAt: new Date().toISOString()
    };
    setDebitNotes([...debitNotes, newDebitNote]);
    setToastMessage("Saved successfully");
    setTimeout(() => setToastMessage(null), 3000);
    handleSelectTab('purchase-return');
    return true;
  };

  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    {
      id: 'parties', label: 'Parties', icon: Users, subItems: [
        { id: 'parties', label: 'Party Details', actionIcon: Plus },
        ...(loyaltyEnabled ? [{ id: 'loyalty-points', label: 'Loyalty Points' }] : [])
      ]
    },
    {
      id: 'items-menu', label: 'Items', icon: Package, subItems: [
        { id: 'items', label: 'Item Details', actionIcon: Plus },
        ...(godownEnabled ? [{ id: 'godowns', label: 'Godown Management' }] : [])
      ]
    },
    {
      id: 'sales-menu', label: 'Sale', icon: FileText, subItems: [
        { id: 'sales', label: 'Sale Invoices', actionIcon: Plus },
        { id: 'estimate-quotation', label: 'Estimate/Quotation', actionIcon: Plus },
        { id: 'proforma-invoice', label: 'Proforma Invoice', actionIcon: Plus },
        { id: 'payment-in', label: 'Payment-In', actionIcon: Plus },
        { id: 'sale-order', label: 'Sale Order', actionIcon: Plus },
        { id: 'delivery-challan', label: 'Delivery Challan', actionIcon: Plus },
        { id: 'sale-return', label: 'Sale Return/Credit Note', actionIcon: Plus },
        { id: 'vyapar-pos', label: 'Vyapar POS' }
      ]
    },
    {
      id: 'purchase-menu', label: 'Purchase & Expense', icon: ShoppingCart, subItems: [
        { id: 'purchase-bills', label: 'Purchase Bills', actionIcon: Plus },
        { id: 'payment-out', label: 'Payment-Out', actionIcon: Plus },
        { id: 'expenses', label: 'Expenses', actionIcon: Plus },
        { id: 'purchase-order', label: 'Purchase Order', actionIcon: Plus },
        { id: 'purchase-return', label: 'Purchase Return/ Dr. Note', actionIcon: Plus }
      ]
    },
    { id: 'grow', label: 'Grow Your Business', icon: TrendingUp, subItems: [{ id: 'grow-list', label: 'Grow List' }] },
    {
      id: 'cash', label: 'Cash & Bank', icon: Landmark, subItems: [
        { id: 'bank-accounts', label: 'Bank Accounts' },
        { id: 'cash-in-hand', label: 'Cash In Hand' },
        { id: 'cheques', label: 'Cheques' },
        { id: 'loan-accounts', label: 'Loan Accounts' }
      ]
    },
    { id: 'reports', label: 'Reports', icon: BarChart2, subItems: [{ id: 'reports-list', label: 'Reports List' }] },
    { id: 'sync', label: 'Sync, Share & Backup', icon: RefreshCw, subItems: [{ id: 'sync-list', label: 'Sync List' }] },
    { id: 'other', label: 'Other Products', icon: Grid, subItems: [{ id: 'other-list', label: 'Other List' }] },
    { id: 'utilities', label: 'Utilities', icon: Wrench, subItems: [{ id: 'utilities-list', label: 'Utilities List' }] },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'plans', label: 'Plans & Pricing', icon: CreditCard, subItems: [{ id: 'plans-list', label: 'Plans List' }] },
  ];

  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'parties', label: 'Parties Ledger', icon: Users },
    { id: 'items', label: 'Inventory Control', icon: Package },
    { id: 'sales', label: 'POS Billing & Invoices', icon: FileText },
    { id: 'transactions', label: 'Financial Audit Logs', icon: ArrowRightLeft },
  ];

  const toggleMenu = (menuId: string) => {
    if (openMenu === menuId) {
      setOpenMenu(null);
    } else {
      setOpenMenu(menuId);
      const menu = menuItems.find(m => m.id === menuId);
      if (menu && menu.subItems && menu.subItems.length > 0) {
        handleSelectTab(menu.subItems[0].id);
      }
    }
  };

  const handleSelectInvoiceFromDashboard = (invoice: SalesInvoice) => {
    setSelectedInvoice(invoice);
    setActiveTab('sales');
  };

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedInvoice(null);
    setShowMobileDropdown(false);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const mainContainer = document.querySelector('main');
    if (mainContainer) {
      mainContainer.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  const getActiveTabLabel = () => {
    return tabs.find(t => t.id === activeTab)?.label || 'Menu';
  };

  const getActiveTabIcon = () => {
    const Icon = tabs.find(t => t.id === activeTab)?.icon || LayoutDashboard;
    return <Icon className="w-5 h-5 text-teal-600" />;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800" id="applet-main-layout">

      {/* 1. TOP HEADER BRANDING & SYSTEM STATUS BAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-3xs px-4 md:px-8 py-3.5 flex items-center justify-between print:hidden">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center text-white font-black tracking-tight text-lg shadow-xs">
            K
          </div>
          <div>
            <span className="font-extrabold text-slate-900 tracking-tight text-base md:text-lg flex items-center gap-1.5">
              Kasho
              <span className="text-[9px] font-bold bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded border border-teal-200">
                PRO
              </span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium">Responsive Ledger & Invoicing pos</p>
          </div>
        </div>

        {/* Desktop Navigation Status Indicator */}
        <div className="hidden sm:flex items-center gap-5 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 font-mono text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            SECURE REST COMPLIANT
          </span>
          <span className="flex items-center gap-1.5 text-slate-600">
            <Database className="w-3.5 h-3.5 text-slate-400" />
            FileStore Online
          </span>
          <button
            onClick={refresh}
            className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-lg transition-all cursor-pointer"
            title="Sync Server Data"
            id="sync-header-btn"
          >
            <RefreshCw className={`w-3.5 h-3.5 ₹{loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Mobile menu triggers */}
        <div className="sm:hidden relative">
          <button
            onClick={() => setShowMobileDropdown(!showMobileDropdown)}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
            id="mobile-navigation-trigger"
          >
            {getActiveTabIcon()}
            <span className="truncate max-w-[120px]">{getActiveTabLabel()}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-150 ₹{showMobileDropdown ? 'rotate-180' : ''}`} />
          </button>

          {/* MOBILE VIEW DROP-DOWN SELECTOR */}
          <AnimatePresence>
            {showMobileDropdown && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setShowMobileDropdown(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute right-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl z-40 p-2 space-y-1 overflow-hidden"
                  id="mobile-navigation-dropdown"
                >
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3.5 py-2 border-b border-slate-50">
                    Switch Workspace
                  </p>
                  {tabs.map((tab) => {
                    const TabIcon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleSelectTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ₹{isActive
                          ? 'bg-teal-600 text-white'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                      >
                        <TabIcon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* 2. MAIN LAYOUT AND NAVIGATION GRID */}
      <div className="flex-1 flex" id="main-content-row">

        {/* DESKTOP SIDEBAR - COLLAPSIBLE NAVIGATION */}
        <aside className="hidden md:flex flex-col w-[300px] bg-[#171822] text-white border-r border-[#171822] pb-0 pt-3 justify-between select-none print:hidden h-full">

          {/* Search Bar matching image */}
          <div className="px-3 mb-2">
            <div className="flex items-center bg-[#212330] rounded-full px-3 py-2 border border-[#2a2c3d]">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Open Anything (Ctrl+F)"
                className="bg-transparent border-none outline-none text-xs w-full text-slate-300 placeholder-slate-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pb-4 mt-2">
            <nav className="space-y-0.5 px-2" id="desktop-sidebar-nav">
              {menuItems.map((menu) => {
                const MenuIcon = menu.icon;
                const isOpen = openMenu === menu.id;

                // If it has no sub-items, just clicking it sets active tab
                if (!menu.subItems) {
                  const isActive = activeTab === menu.id;
                  return (
                    <button
                      key={menu.id}
                      onClick={() => {
                        setOpenMenu(null);
                        handleSelectTab(menu.id);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer relative ${isActive
                        ? 'bg-[#212330] text-white font-medium'
                        : 'text-slate-300 hover:bg-[#212330] hover:text-white'
                        }`}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-red-500 rounded-r-md"></div>
                      )}
                      <div className="flex items-center gap-3 overflow-hidden">
                        <MenuIcon className={`w-4 h-4 shrink-0 ${isActive ? 'text-red-500' : 'text-slate-400'}`} />
                        <span className="whitespace-normal break-words text-left">{menu.label}</span>
                      </div>
                    </button>
                  );
                }

                // If it has sub-items, act as accordion
                // In this simplified setup, we check if any of its sub-items are active
                const isChildActive = menu.subItems.some(sub => activeTab === sub.id) || activeTab === menu.id;

                return (
                  <div key={menu.id} className="flex flex-col">
                    <button
                      onClick={() => toggleMenu(menu.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer relative ${isChildActive || isOpen
                        ? 'bg-[#212330] text-white font-medium'
                        : 'text-slate-300 hover:bg-[#212330] hover:text-white'
                        }`}
                    >
                      {(isChildActive && !isOpen) && (
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-red-500 rounded-r-md"></div>
                      )}
                      <div className="flex items-center gap-3 overflow-hidden">
                        <MenuIcon className={`w-4 h-4 shrink-0 ${(isChildActive || isOpen) ? 'text-red-500' : 'text-slate-400'}`} />
                        <span className="whitespace-normal break-words text-left">{menu.label}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 ${(isChildActive || isOpen) ? 'text-white' : 'text-slate-500'} transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col py-1 space-y-0.5">
                            {menu.subItems.map((sub) => {
                              const isActive = activeTab === sub.id;
                              const ActionIcon = sub.actionIcon;
                              return (
                                <button
                                  key={sub.id}
                                  onClick={() => handleSelectTab(sub.id)}
                                  className={`w-full flex items-center justify-between pl-10 pr-4 py-2 text-sm transition-all cursor-pointer relative ₹{isActive
                                    ? 'text-white font-medium bg-[#212330]/50'
                                    : 'text-slate-400 hover:bg-[#212330]/50 hover:text-white'
                                    }`}
                                >
                                  {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-red-500 rounded-r-md"></div>
                                  )}
                                  <span className="whitespace-normal flex-1 text-left mr-2 break-words">{sub.label}</span>
                                  {ActionIcon && <ActionIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="space-y-0 relative shrink-0">
            {/* The hero image banner (static for now to match UI) */}
            <div className="mx-2 mb-2 bg-gradient-to-r from-red-600 to-rose-500 rounded-lg p-3 text-white relative overflow-hidden">
              <div className="absolute -right-2 -top-2 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center font-black text-red-700 leading-none flex-col text-xs shadow-lg transform rotate-12">
                <span>Upto</span>
                <span className="text-sm">60%</span>
                <span>OFF</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-white rounded flex items-center justify-center text-red-600 font-bold text-[8px]">K</div>
                <div className="text-[10px] font-bold text-white/90">Kasho</div>
              </div>
              <div className="font-extrabold text-xl leading-tight mt-1">HERO SALE</div>
              <div className="text-[10px] mt-3 flex items-center justify-between z-10 relative">
                <div className="flex flex-col">
                  <span className="text-[12px] font-large text-white/90">10 August 2026</span>
                  <span className="text-[11px]">12:00 AM - 11:59 PM</span>
                </div>
                <button className="bg-yellow-400 text-black px-3 py-1 rounded-full font-bold text-xs shadow hover:bg-yellow-300">Buy Now</button>
              </div>
            </div>

            {/* Profile / Company Switcher at Bottom - NEVER HIDDEN */}
            {profile && (
              <button
                onClick={() => handleSelectTab('profile')}
                className={`w-full flex items-center justify-between p-3.5 border-t border-[#2a2c3d] transition-all cursor-pointer ₹{activeTab === 'profile' ? 'bg-[#212330] border-slate-600' : 'bg-[#171822] hover:bg-[#212330]'
                  }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                    {profile.businessName.charAt(0).toUpperCase() || 'J'}
                  </div>
                  <span className="font-semibold text-sm truncate text-slate-200">
                    {profile.businessName || 'Business Name'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
              </button>
            )}
          </div>
        </aside>

        {/* 3. WORKING AREA/STAGE FOR RENDERED COMPONENT */}
        <main className={`flex-1 overflow-y-auto max-w-7xl mx-auto w-full ${activeTab === 'purchase-return' ? 'p-0' : activeTab === 'dashboard' ? 'px-4 md:px-8 pb-4 md:pb-8 pt-0 md:pt-0' : 'p-4 md:p-8'}`}>

          {/* Error Banner Container */}
          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-sm text-rose-800">
              <span className="font-medium">⚠️ Connection Notice: {error}</span>
              <button
                onClick={refresh}
                className="px-3 py-1 bg-white border border-rose-200 hover:bg-rose-100 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Retry Syncer
              </button>
            </div>
          )}

          {/* Render Active View State with Loading Skeleton */}
          <div id="active-view-container">
            {loading && !stats ? (
              /* Sleek Shimmer Skeleton Placeholder for Desktop and Mobile */
              <div className="space-y-6 py-6" id="shimmer-placeholder">
                <div className="h-16 bg-white border border-slate-100 rounded-2xl animate-pulse flex items-center justify-between px-6">
                  <div className="w-1/3 h-5 bg-slate-200 rounded-lg"></div>
                  <div className="w-20 h-8 bg-slate-200 rounded-lg"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl space-y-3 animate-pulse">
                      <div className="h-4 bg-slate-200 rounded-md w-1/2"></div>
                      <div className="h-8 bg-slate-200 rounded-lg w-3/4"></div>
                    </div>
                  ))}
                </div>
                <div className="h-80 bg-white border border-slate-100 rounded-2xl animate-pulse"></div>
              </div>
            ) : (
              /* Component rendering with tab conditional */
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                >
                  {activeTab === 'dashboard' && stats && (
                    <DashboardView
                      stats={stats}
                      loading={loading}
                      aiAnalysis={aiAnalysis}
                      aiLoading={aiLoading}
                      onRefresh={refresh}
                      onGenerateAi={generateAiConsulting}
                      onSelectTab={handleSelectTab}
                      onSelectInvoice={handleSelectInvoiceFromDashboard}
                    />
                  )}

                  {activeTab === 'parties' && (
                    <PartiesView
                      parties={parties}
                      transactions={transactions}
                      invoices={invoices}
                      onAddParty={addParty}
                      onUpdateParty={updateParty}
                      onDeleteParty={deleteParty}
                      onRecordPayment={recordPayment}
                      onSelectTab={handleSelectTab}
                    />
                  )}

                  {activeTab === 'loyalty-points' && (
                    <LoyaltyPointsView />
                  )}
                  {activeTab === 'godowns' && (
                    <GodownsView 
                      godowns={godowns}
                      setGodowns={setGodowns}
                      onTransferStock={() => handleSelectTab('stock-transfer')}
                    />
                  )}
                  {activeTab === 'stock-transfer' && (
                    <StockTransferView 
                      godowns={godowns}
                      items={items}
                      onAddGodown={(g) => setGodowns([...godowns, g])}
                      onTransfer={(t) => {
                        setStockTransfers([...stockTransfers, t]);
                        handleSelectTab('godowns');
                        setToastMessage("Transfer completed successfully");
                        setTimeout(() => setToastMessage(null), 3000);
                      }}
                      onBack={() => handleSelectTab('godowns')}
                    />
                  )}

                  {activeTab === 'items' && (
                    <ItemsView
                      items={items}
                      invoices={invoices}
                      onAddItem={addItem}
                      onUpdateItem={updateItem}
                      onDeleteItem={deleteItem}
                    />
                  )}



                  {activeTab === 'sales' && (
                    <SalesView
                      invoices={invoices}
                      parties={parties}
                      items={items}
                      onCreateInvoice={createSaleInvoice}
                      selectedInvoice={selectedInvoice}
                      onSelectInvoice={setSelectedInvoice}
                      onAddParty={addParty}
                    />
                  )}

                  {activeTab === 'estimate-quotation' && (
                    <GenericSalesView title="Estimate/Quotation" itemType="Estimate" />
                  )}
                  {activeTab === 'proforma-invoice' && (
                    <GenericSalesView title="Proforma Invoice" itemType="Proforma Invoice" />
                  )}
                  {activeTab === 'payment-in' && (
                    <PaymentInView
                      parties={parties}
                      transactions={transactions}
                      onRecordPayment={recordPayment}
                      onAddParty={addParty}
                    />
                  )}
                  {activeTab === 'sale-order' && (
                    <SaleOrderView onOpenItemSettings={() => handleSelectTab('items')} />
                  )}
                  {activeTab === 'delivery-challan' && (
                    <DeliveryChallanView />
                  )}
                  {activeTab === 'sale-return' && (
                    <CreditNoteView />
                  )}
                  {activeTab === 'vyapar-pos' && (
                    <GenericSalesView title="Vyapar POS" itemType="POS Receipt" />
                  )}

                  {activeTab === 'purchase-bills' && (
                    <PurchaseBillsView />
                  )}
                  {activeTab === 'payment-out' && (
                    <PaymentOutView />
                  )}
                  {activeTab === 'expenses' && (
                    <ExpensesView />
                  )}
                  {activeTab === 'purchase-order' && (
                    <PurchaseOrderView />
                  )}
                  {activeTab === 'purchase-return' && (
                    <PurchaseReturnView 
                      onAddDebitNote={() => handleSelectTab('debit-note-form')} 
                      debitNotes={debitNotes}
                    />
                  )}
                  {activeTab === 'debit-note-form' && (
                    <AddDebitNoteTabsContainer 
                      onClose={() => handleSelectTab('purchase-return')}
                      parties={parties}
                      items={items}
                      onAddParty={addParty}
                      onCreateDebitNote={handleCreateDebitNote}
                    />
                  )}

                  {activeTab === 'transactions' && (
                    <TransactionsView
                      transactions={transactions}
                    />
                  )}

                  {activeTab === 'profile' && profile && (
                    <EditProfileView
                      profile={profile}
                      onUpdateProfile={updateProfile}
                      onBack={() => handleSelectTab('dashboard')}
                    />
                  )}

                  {activeTab === 'cash-in-hand' && (
                    <CashInHandView transactions={transactions} />
                  )}

                  {activeTab === 'bank-accounts' && (
                    <BankAccountsView />
                  )}

                  {activeTab === 'cheques' && (
                    <ChequesView />
                  )}

                  {activeTab === 'loan-accounts' && (
                    <LoanAccountsView />
                  )}

                  {activeTab === 'settings' && (
                    <SettingsView
                      loyaltyEnabled={loyaltyEnabled}
                      godownEnabled={godownEnabled}
                      onChangeLoyalty={(enabled) => {
                        setLoyaltyEnabled(enabled);
                        if (!enabled && activeTab === 'loyalty-points') {
                          handleSelectTab('dashboard');
                        }
                      }}
                      onChangeGodown={(enabled) => {
                        setGodownEnabled(enabled);
                        if (!enabled && activeTab === 'godowns') {
                          handleSelectTab('dashboard');
                        }
                      }}
                      onExploreLoyalty={() => handleSelectTab('loyalty-points')}
                      onClose={() => handleSelectTab('dashboard')}
                    />
                  )}

                  {activeTab === 'reports-list' && (
                    <ReportsView />
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </main>
      </div>

      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl z-[9999] font-medium transition-all animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* 4. BOTTOM MOBILE FIXED MENU BAR - VISUALLY FLOATING FOR ERGONOMIC TOUCH */}
      <footer className="md:hidden sticky bottom-0 z-40 bg-white border-t border-slate-100 px-3 py-2 flex items-center justify-around select-none print:hidden shadow-lg">
        {tabs.slice(0, 4).map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ₹{isActive
                ? 'text-teal-600'
                : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <TabIcon className="w-5 h-5" />
              <span className="text-[9px]">{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}
        <button
          onClick={() => handleSelectTab('transactions')}
          className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ₹{activeTab === 'transactions'
            ? 'text-teal-600'
            : 'text-slate-400 hover:text-slate-600'
            }`}
        >
          <ArrowRightLeft className="w-5 h-5" />
          <span className="text-[9px]">Audit</span>
        </button>
      </footer>
    </div>
  );
}
