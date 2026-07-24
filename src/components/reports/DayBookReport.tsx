import React from 'react';
import { Search, Printer, FileSpreadsheet } from 'lucide-react';

export default function DayBookReport() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header & Filters */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded px-3 py-1">
            <span className="font-medium">Date</span>
            <input type="date" defaultValue="2026-06-30" className="bg-transparent outline-none cursor-pointer text-slate-700 font-medium" />
          </div>
          <select className="bg-white border border-slate-300 rounded px-3 py-1 outline-none min-w-[150px]">
            <option>ALL FIRMS</option>
          </select>
          <select className="bg-white border border-slate-300 rounded px-3 py-1 outline-none min-w-[150px]">
            <option>All Godown</option>
          </select>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-600">
           <div className="flex items-center gap-1 cursor-pointer hover:text-slate-800">
              <FileSpreadsheet className="w-4 h-4" /> Excel Report
           </div>
           <div className="flex items-center gap-1 cursor-pointer hover:text-slate-800">
              <Printer className="w-4 h-4" /> Print
           </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2 border-b border-slate-200 bg-slate-50">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            className="w-full bg-white border border-slate-300 rounded pl-9 pr-3 py-1.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-7 gap-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500 bg-white px-4 uppercase">
        <div className="flex items-center gap-1">Name <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Ref No. <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Type</div>
        <div className="flex items-center gap-1">Payment Type</div>
        <div className="flex items-center gap-1">Total</div>
        <div className="flex items-center gap-1 text-teal-600">Money In</div>
        <div className="flex items-center gap-1 text-rose-600">Money Out</div>
        <div className="flex items-center gap-1">Print / Share</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        <div className="flex-1 flex items-center justify-center text-slate-400">
          <p className="text-sm font-medium">No transactions to show</p>
        </div>
        
        {/* Footer Totals */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 bg-slate-50 p-4 flex justify-between items-center text-sm font-bold">
          <div className="text-teal-600">Total Money-In: ₹ 0.00</div>
          <div className="text-rose-600">Total Money-Out: ₹ 0.00</div>
          <div className="text-slate-800">Total Money In - Total Money Out: ₹ 0.00</div>
        </div>
      </div>
    </div>
  );
}
