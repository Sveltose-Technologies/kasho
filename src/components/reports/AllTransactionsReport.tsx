import React from 'react';
import { Search, Printer, FileSpreadsheet, FileText } from 'lucide-react';

export default function AllTransactionsReport() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Filters Area */}
      <div className="p-4 border-b border-slate-200 bg-slate-50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              <span className="font-semibold text-slate-800 text-lg mr-2">This Month</span>
              <span className="text-xs text-slate-500">▼</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-200/50 rounded px-3 py-1.5 text-sm border border-slate-300">
              <span className="bg-white px-2 py-0.5 rounded shadow-sm text-xs font-medium">Between</span>
              <input type="date" defaultValue="2026-06-01" className="bg-transparent outline-none cursor-pointer text-slate-700 font-medium" />
              <span className="text-slate-500 font-medium mx-1">To</span>
              <input type="date" defaultValue="2026-06-30" className="bg-transparent outline-none cursor-pointer text-slate-700 font-medium" />
            </div>
            
            <select className="bg-white border border-slate-300 rounded px-3 py-1.5 outline-none text-sm min-w-[120px] font-medium">
              <option>ALL FIRMS</option>
            </select>
            
            <select className="bg-white border border-slate-300 rounded px-3 py-1.5 outline-none text-sm min-w-[120px] font-medium">
              <option>ALL USERS</option>
            </select>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-slate-600 font-medium">
             <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-slate-800">
                <FileSpreadsheet className="w-5 h-5" /> 
                <span className="text-[10px]">Excel Report</span>
             </div>
             <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-slate-800">
                <Printer className="w-5 h-5" /> 
                <span className="text-[10px]">Print</span>
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 mt-4">
          <select className="bg-white border border-slate-300 rounded px-3 py-1.5 outline-none text-sm min-w-[160px]">
            <option>All Transaction</option>
          </select>
          <select className="bg-white border border-slate-300 rounded px-3 py-1.5 outline-none text-sm min-w-[160px]">
            <option>All Godown</option>
          </select>
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-10 gap-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500 bg-white px-4 uppercase">
        <div className="flex items-center gap-1"><Search className="w-3 h-3"/></div>
        <div className="flex items-center gap-1">#</div>
        <div className="flex items-center gap-1">Date <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Ref No. <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Party Name</div>
        <div className="flex items-center gap-1">Category N... <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Type</div>
        <div className="flex items-center gap-1">Total <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Received/... <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Balance <span className="text-[10px]">▼</span></div>
        <div className="flex items-center gap-1">Print / S...</div>
      </div>

      {/* Empty State Area */}
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/50">
        <div className="flex flex-col items-center justify-center opacity-60">
          <div className="relative mb-4">
            <FileText className="w-20 h-20 text-slate-300 transform -rotate-12 absolute -left-10" />
            <FileText className="w-20 h-20 text-slate-400 relative z-10" />
          </div>
          <p className="text-slate-600 font-semibold mb-1">No data is available for All Transaction.</p>
          <p className="text-slate-500 text-sm">Please try again after making relevant changes.</p>
        </div>
      </div>
    </div>
  );
}
