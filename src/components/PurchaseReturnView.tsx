import React from 'react';
import { ChevronDown, Calendar, Search, FileText, Printer, FileSpreadsheet } from 'lucide-react';

export default function PurchaseReturnView() {
  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 overflow-hidden text-sm flex flex-col">
      {/* 1. Header Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 border-b border-slate-100 bg-white gap-3">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-[15px] text-slate-800 mr-2 cursor-pointer">
            This Month <ChevronDown className="w-4 h-4" />
          </div>
          <button className="flex items-center gap-1.5 bg-slate-200/50 hover:bg-slate-200 px-3 py-1.5 rounded text-slate-600 font-medium">
             Between 
             <span className="text-blue-600 flex items-center gap-1 ml-1">
               01/07/2026 To 31/07/2026
             </span>
          </button>
          <button className="flex items-center gap-1.5 bg-white hover:bg-slate-50 px-3 py-1.5 rounded border border-slate-200 font-bold uppercase tracking-wider text-[10px]">
             ALL FIRMS <ChevronDown className="w-3 h-3" />
          </button>
          <button className="flex items-center gap-1.5 bg-white hover:bg-slate-50 px-3 py-1.5 rounded border border-slate-200 font-bold uppercase tracking-wider text-[10px]">
             ALL USERS <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold text-blue-600 self-end sm:self-auto">
           <button className="flex flex-col items-center gap-1 hover:text-blue-700">
              <FileSpreadsheet className="w-4 h-4" />
              <span className="text-[9px]">Excel Report</span>
           </button>
           <button className="flex flex-col items-center gap-1 hover:text-blue-700">
              <Printer className="w-4 h-4" />
              <span className="text-[9px]">Print</span>
           </button>
        </div>
      </div>
      
      {/* 2. Secondary Filter Bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-100 bg-white">
         <button className="flex items-center justify-between w-40 bg-white hover:bg-slate-50 px-3 py-1.5 rounded border border-slate-200 text-[11px] font-semibold text-slate-700">
           Debit Note <ChevronDown className="w-3.5 h-3.5" />
         </button>
         <button className="flex items-center justify-between w-32 bg-white hover:bg-slate-50 px-3 py-1.5 rounded border border-slate-200 text-[11px] font-semibold text-slate-700">
           All Godown <ChevronDown className="w-3.5 h-3.5" />
         </button>
      </div>

      {/* 3. Search and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 border-b border-slate-100 bg-white gap-3">
        <div className="relative w-full sm:w-auto">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            className="pl-9 pr-4 py-1.5 w-full sm:w-64 text-xs border border-slate-200 rounded focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          />
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full text-[11px] font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto">
          <span className="text-lg leading-none">+</span> Add Debit Note
        </button>
      </div>

      {/* 4. Table Header */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th className="px-4 py-3 font-semibold w-12 text-center">#</th>
                <th className="px-4 py-3 font-semibold">DATE <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold">REF NO. <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold">PARTY NAME <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold">CATEGORY NAME <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold">TYPE <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold text-right">TOTAL <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold text-right">RECEIVED/PAID <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold text-right">BALANCE <ChevronDown className="w-3 h-3 inline ml-0.5" /></th>
                <th className="px-4 py-3 font-semibold text-center">PRINT / SHARE</th>
              </tr>
            </thead>
            <tbody>
              {/* Empty body */}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Empty State */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50/30">
        <div className="bg-white p-6 rounded-2xl flex flex-col items-center justify-center">
          <FileText className="w-16 h-16 text-slate-200 mb-4 stroke-1" />
          <p className="text-slate-500 text-[11px] font-semibold text-center mb-1">No data is available for Debit Note.</p>
          <p className="text-slate-400 text-[10px] text-center">Please try again after making relevant changes.</p>
        </div>
      </div>

      {/* 6. Footer Totals */}
      <div className="bg-white border-t border-slate-100 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-semibold gap-2">
         <span className="text-slate-600">Total Amount: <span className="text-emerald-500 font-bold ml-1">₹ 0.00</span></span>
         <span className="text-slate-600">Balance: <span className="text-emerald-500 font-bold ml-1">₹ 0.00</span></span>
      </div>
    </div>
  );
}
