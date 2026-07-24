import React from 'react';
import { Search, FileSpreadsheet, Printer, Plus, AlertTriangle } from 'lucide-react';

export default function SaleReport() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Sale Invoices</h2>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-2 rounded-full font-semibold text-sm hover:bg-rose-100 transition-colors">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-4 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <span>Filter by :</span>
          <select className="bg-white border border-slate-300 rounded px-2 py-1 outline-none">
            <option>Custom</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-300 rounded px-3 py-1">
          <input type="date" defaultValue="2026-06-01" className="bg-transparent outline-none cursor-pointer text-slate-700" />
          <span className="text-slate-400 mx-1">To</span>
          <input type="date" defaultValue="2026-06-30" className="bg-transparent outline-none cursor-pointer text-slate-700" />
        </div>
        <select className="bg-white border border-slate-300 rounded px-2 py-1 outline-none">
          <option>All Firms</option>
        </select>
        <select className="bg-white border border-slate-300 rounded px-2 py-1 outline-none">
          <option>All Users</option>
        </select>
        <select className="bg-white border border-slate-300 rounded px-2 py-1 outline-none">
          <option>All Godown</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="p-4">
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 w-fit pr-16">
          <p className="text-slate-500 text-sm mb-1">Total Sales Amount</p>
          <h3 className="text-xl font-bold text-slate-800 mb-2">₹ 0</h3>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <span>Received: <span className="text-slate-800">₹ 0</span></span>
            <span>Balance: <span className="text-slate-800">₹ 0</span></span>
          </div>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="flex-1 flex flex-col p-4 border-t border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Transactions</h3>
          <div className="flex items-center gap-3 text-slate-400">
            <Search className="w-5 h-5 cursor-pointer hover:text-slate-600" />
            <FileSpreadsheet className="w-5 h-5 cursor-pointer hover:text-emerald-600" />
            <Printer className="w-5 h-5 cursor-pointer hover:text-slate-600" />
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-7 gap-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500 bg-slate-50 px-2 rounded-t">
          <div className="flex items-center gap-1">Date <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Invoice no <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Party Name <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Transaction <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Payment Type <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Amount <span className="text-[10px]">▼</span></div>
          <div className="flex items-center gap-1">Balance <span className="text-[10px]">▼</span></div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400 min-h-[300px]">
          <AlertTriangle className="w-8 h-8 text-rose-400 mb-3" />
          <p className="text-slate-600 font-medium">No Transaction Found</p>
          <p className="text-sm">We could not find any transactions.</p>
        </div>
      </div>
    </div>
  );
}
