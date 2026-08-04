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
  MoreVertical,
  Printer,
  ChevronRight,
  ChevronDown,
  ArrowDown,
  ArrowUp,
  Store,
  PlusCircle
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

  // Empty data for the "This Month" chart to match the image where it's at 0
  const emptyChartData = [
    { date: '1 Aug', amount: 0 },
    { date: '4 Aug', amount: 0 },
    { date: '7 Aug', amount: 0 },
    { date: '10 Aug', amount: 0 },
    { date: '13 Aug', amount: 0 },
    { date: '16 Aug', amount: 0 },
    { date: '19 Aug', amount: 0 },
    { date: '22 Aug', amount: 0 },
    { date: '25 Aug', amount: 0 },
    { date: '28 Aug', amount: 0 },
    { date: '31 Aug', amount: 0 },
  ];

  const chartDataToUse = stats.salesTrend.length > 0 ? stats.salesTrend : emptyChartData;

  return (
    <div className="space-y-4 font-sans max-w-full" id="dashboard-view-container">
      {/* Top Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
        <div className="flex items-center flex-1">
           <Search className="w-4 h-4 text-slate-400 mr-3" />
           <input 
             type="text" 
             placeholder="Search Transactions" 
             className="border-none outline-none text-sm w-full max-w-md text-slate-700 placeholder-slate-400 bg-transparent" 
           />
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => onSelectTab('sales')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-full text-sm font-semibold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button 
            onClick={() => onSelectTab('purchase-bills')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-500 hover:bg-blue-100 rounded-full text-sm font-semibold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-500 hover:bg-blue-100 rounded-full transition-all cursor-pointer">
             <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-600 hover:bg-slate-100 rounded-full transition-all cursor-pointer">
             <Printer className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-600 hover:bg-slate-100 rounded-full transition-all cursor-pointer">
             <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>



      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Main Section */}
        <div className="flex-1 space-y-4">
          
          {/* Receivables & Payables row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Total Receivable */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between h-28">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-medium text-slate-500">Total Receivable</h3>
                  <div className="text-xl font-bold text-slate-800 mt-1">₹ {stats.receivableTotal.toLocaleString() || '80'}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
                  <ArrowDown className="w-5 h-5" />
                </div>
              </div>
              <div className="text-xs text-slate-500">
                From <span className="font-bold text-slate-700">1 Party</span>
              </div>
            </div>

            {/* Total Payable */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between h-28">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-medium text-slate-500">Total Payable</h3>
                  <div className="text-xl font-bold text-slate-800 mt-1">₹ {stats.payableTotal.toLocaleString()}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                  <ArrowUp className="w-5 h-5" />
                </div>
              </div>
              <div className="text-xs text-slate-500">
                You don't have any payables as of now.
              </div>
            </div>

          </div>

          {/* Total Sale Chart */}
          <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm min-h-[300px] flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-medium text-slate-500">Total Sale</h3>
                <div className="text-xl font-bold text-slate-800 mt-1">₹ {stats.salesTotal.toLocaleString()}</div>
              </div>
              <button className="flex items-center gap-2 bg-blue-50 text-slate-700 px-3 py-1.5 rounded-lg text-sm border border-blue-100 hover:bg-blue-100 transition-colors">
                This Month <ChevronDown className="w-4 h-4 text-blue-500" />
              </button>
            </div>
            
            <div className="flex-1 w-full h-48 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartDataToUse} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => val === 0 ? '0' : val} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <Area type="linear" dataKey="amount" stroke="#3b82f6" strokeWidth={2} fillOpacity={0.1} fill="#3b82f6" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Most Used Reports */}
          <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-600">Most Used Reports</h3>
              <button 
                onClick={() => onSelectTab('reports-list')}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer transition-all"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <button 
                onClick={() => onSelectTab('reports-list')} 
                className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all text-sm font-medium text-slate-700"
              >
                Sale Report <ChevronRight className="w-4 h-4 text-blue-500" />
              </button>
              <button 
                onClick={() => onSelectTab('transactions')} 
                className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all text-sm font-medium text-slate-700"
              >
                All Transactions <ChevronRight className="w-4 h-4 text-blue-500" />
              </button>
              <button 
                onClick={() => onSelectTab('reports-list')} 
                className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all text-sm font-medium text-slate-700"
              >
                Daybook Report <ChevronRight className="w-4 h-4 text-blue-500" />
              </button>
              <button 
                onClick={() => onSelectTab('reports-list')} 
                className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all text-sm font-medium text-slate-700"
              >
                Party Statement <ChevronRight className="w-4 h-4 text-blue-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Widget Section */}
        <div className="lg:w-[320px] bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between p-5 min-h-[400px]">
          <div className="flex flex-col items-center justify-center flex-1 text-center pb-8 mt-10">
            {/* Store Icon Widget Illustration */}
            <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-100 rounded-full overflow-hidden flex flex-col justify-end items-center pb-6">
                 {/* Decorative background clouds / elements inside circle */}
                 <div className="absolute top-4 left-6 w-1 h-1 bg-blue-300 rounded-full"></div>
                 <div className="absolute top-8 right-10 w-2 h-2 bg-blue-400 rounded-full"></div>
                 <div className="absolute top-12 left-10 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-70"></div>
                 <Store className="w-20 h-20 text-blue-500 stroke-[1.5]" />
              </div>
            </div>
            
            <h3 className="text-base font-bold text-slate-700 mb-2">It Looks So Empty in Here!</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-[220px] mx-auto">
              Add one of our widgets to get started and view your business operations
            </p>
          </div>
          
          <button className="w-full flex items-center justify-between p-4 bg-blue-50/60 border border-slate-200 hover:border-blue-300 rounded-lg text-slate-600 text-sm transition-all font-medium cursor-pointer">
            Add Widget of Your Choice
            <Plus className="w-5 h-5 text-blue-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

