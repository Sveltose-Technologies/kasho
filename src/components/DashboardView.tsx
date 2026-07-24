import React, { useEffect } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Package, 
  FileText, 
  Sparkles, 
  RefreshCw, 
  ArrowUpRight, 
  ArrowDownLeft,
  IndianRupee,
  TrendingDown,
  Search,
  Plus,
  MoreVertical
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { DashboardStats, SalesInvoice } from '../types';

interface DashboardViewProps {
  stats: DashboardStats;
  loading: boolean;
  aiAnalysis: string | null;
  aiLoading: boolean;
  onRefresh: () => void;
  onGenerateAi: () => void;
  onSelectTab: (tab: string) => void;
  onSelectInvoice: (invoice: SalesInvoice) => void;
}

export default function DashboardView({
  stats,
  loading,
  aiAnalysis,
  aiLoading,
  onRefresh,
  onGenerateAi,
  onSelectTab,
  onSelectInvoice
}: DashboardViewProps) {

  useEffect(() => {
    // Automatically trigger AI consultation if not generated yet to showcase functionality
    if (!aiAnalysis && !aiLoading) {
      onGenerateAi();
    }
  }, []);

  const COLORS = ['#14b8a6', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6" id="dashboard-view-container">
      {/* Top Action Bar (Matched to requested UI) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-3 rounded-2xl shadow-xs border border-slate-100">
        <div className="flex items-center flex-1 ml-2">
           <Search className="w-4 h-4 text-slate-400 mr-3" />
           <input 
             type="text" 
             placeholder="Search Transactions" 
             className="border-none outline-none text-sm w-full max-w-md text-slate-700 placeholder-slate-400 bg-transparent" 
           />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button 
            onClick={() => onSelectTab('sales')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-full text-[13px] font-bold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button 
            onClick={() => onSelectTab('purchase')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full text-[13px] font-bold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full transition-all cursor-pointer">
             <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
             <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-grid">
        {/* Total Sales */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-xs transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Sales</span>
            <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-800">₹{stats.salesTotal.toLocaleString()}</h3>
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> Cumulative revenue
            </span>
          </div>
        </motion.div>

        {/* Total Receivable */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-xs transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Accounts Receivable</span>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-800">₹{stats.receivableTotal.toLocaleString()}</h3>
            <span className="text-xs text-amber-600 font-medium flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> Pending customer collection
            </span>
          </div>
        </motion.div>

        {/* Accounts Payable */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-xs transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Accounts Payable</span>
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-800">₹{stats.payableTotal.toLocaleString()}</h3>
            <span className="text-xs text-rose-600 font-medium flex items-center gap-1 mt-1">
              <ArrowDownLeft className="w-3.5 h-3.5" /> Due to supplier vendors
            </span>
          </div>
        </motion.div>

        {/* Low Stock Alerts */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className={`bg-white p-5 rounded-2xl border shadow-2xs hover:shadow-xs transition-all ${
            stats.lowStockCount > 0 ? 'border-rose-100 bg-rose-50/10' : 'border-slate-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Low Stock Alerts</span>
            <div className={`p-2.5 rounded-xl ${
              stats.lowStockCount > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-600'
            }`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className={`text-2xl font-bold ${stats.lowStockCount > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
              {stats.lowStockCount}
            </h3>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-1">
              <Package className="w-3.5 h-3.5" /> {stats.itemsCount} distinct items tracked
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main Charts & Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-analytics-row">
        {/* Sales Trend Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-3xs lg:col-span-2 flex flex-col min-h-[350px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-800">Sales revenue trend</h3>
              <p className="text-xs text-slate-400">Total invoice billing values by date</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 rounded-full">
              Live Feed
            </span>
          </div>
          
          <div className="flex-1 h-64 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.salesTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                  formatter={(value) => [`₹${value}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="amount" stroke="#0d9488" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory Category Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-3xs flex flex-col min-h-[350px]">
          <div>
            <h3 className="text-base font-semibold text-slate-800">Stock distribution</h3>
            <p className="text-xs text-slate-400">Inventory quantity grouped by category</p>
          </div>

          <div className="flex-1 h-60 min-h-[200px] mt-4">
            {stats.categoryBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.categoryBreakdown} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                    formatter={(value) => [value, 'Units In Stock']}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={35}>
                    {stats.categoryBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <Package className="w-10 h-10 stroke-1 mb-2" />
                <p className="text-xs">No categorised items yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Recent Transactions */}
      <div className="grid grid-cols-1 gap-6" id="recent-row">
        {/* Recent Billing Invoices */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-3xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-800">Recent Sales Invoices</h3>
                <p className="text-xs text-slate-400">Instantly view or manage billing</p>
              </div>
              <button 
                onClick={() => onSelectTab('sales')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700 transition-all"
                id="view-all-sales-btn"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {stats.recentInvoices.length > 0 ? (
                stats.recentInvoices.map((inv) => (
                  <div 
                    key={inv.id}
                    onClick={() => onSelectInvoice(inv)}
                    className="group flex items-center justify-between p-3 bg-slate-50 hover:bg-teal-50/40 rounded-xl border border-slate-100 hover:border-teal-100 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white text-slate-600 rounded-lg group-hover:text-teal-600 shadow-3xs">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{inv.invoiceNumber}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{inv.partyName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-800">₹{inv.total.toLocaleString()}</p>
                      <span className={`inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full mt-1 ${
                        inv.status === 'paid' ? 'bg-emerald-50 text-emerald-700' :
                        inv.status === 'partial' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {inv.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400">
                  <FileText className="w-8 h-8 mx-auto stroke-1 mb-2 text-slate-300" />
                  <p className="text-xs">No invoices found. Generate one to see data here!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
