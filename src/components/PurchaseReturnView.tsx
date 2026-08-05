import React, { useState } from 'react';
import { ChevronDown, Calendar, Search, FileText, Printer, FileSpreadsheet, Share2 } from 'lucide-react';

const today = new Date();
const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
const currentMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

export default function PurchaseReturnView({ onAddDebitNote, debitNotes = [] }: { onAddDebitNote?: () => void, debitNotes?: any[] }) {
  const [startDate, setStartDate] = useState(currentMonthStart);
  const [endDate, setEndDate] = useState(currentMonthEnd);

  const filteredNotes = debitNotes.filter(note => {
    if (!note.date) return true;
    return note.date >= startDate && note.date <= endDate;
  });

  const totalAmount = filteredNotes.reduce((sum, n) => sum + (n.total || 0), 0);
  const totalBalance = filteredNotes.reduce((sum, n) => sum + (n.total || 0), 0);

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] overflow-hidden text-sm flex flex-col">
      {/* 1. Header Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 border-b border-slate-100 bg-white gap-3">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-[15px] text-slate-800 mr-2 cursor-pointer">
            This Month <ChevronDown className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1.5 bg-slate-200/50 px-2 py-1 rounded text-slate-600 font-medium border border-slate-200">
             Between 
             <input type="date" className="bg-transparent border-none text-blue-600 outline-none text-xs ml-1" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
             To
             <input type="date" className="bg-transparent border-none text-blue-600 outline-none text-xs" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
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
        <button onClick={onAddDebitNote} className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full text-[11px] font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto">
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
              {filteredNotes.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-0 border-none">
                    {/* Empty State */}
                    <div className="flex flex-col items-center justify-center p-8 bg-slate-50/30 h-64">
                      <div className="bg-white p-6 rounded-2xl flex flex-col items-center justify-center">
                        <FileText className="w-16 h-16 text-slate-200 mb-4 stroke-1" />
                        <p className="text-slate-500 text-[11px] font-semibold text-center mb-1">No data is available for Debit Note.</p>
                        <p className="text-slate-400 text-[10px] text-center">Please try again after making relevant changes.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredNotes.map((note, idx) => (
                  <tr key={note.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors text-xs text-slate-600">
                    <td className="px-4 py-3 text-center">{idx + 1}</td>
                    <td className="px-4 py-3 font-medium">{note.date}</td>
                    <td className="px-4 py-3 text-blue-600 font-medium">{note.returnNo || note.billNumber || '-'}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">{note.partyName}</td>
                    <td className="px-4 py-3 text-slate-500">None</td>
                    <td className="px-4 py-3 text-slate-500">{note.type === 'debit-note' ? 'Debit Note' : 'Return'}</td>
                    <td className="px-4 py-3 text-right font-medium text-slate-800">₹ {note.total?.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-emerald-600">₹ 0.00</td>
                    <td className="px-4 py-3 text-right text-rose-600 font-medium">₹ {note.total?.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2 text-slate-400">
                        <Printer className="w-3.5 h-3.5 cursor-pointer hover:text-blue-500" />
                        <Share2 className="w-3.5 h-3.5 cursor-pointer hover:text-blue-500" />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6. Footer Totals */}
      <div className="bg-white border-t border-slate-100 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-semibold gap-2 mt-auto">
         <span className="text-slate-600">Total Amount: <span className="text-emerald-500 font-bold ml-1">₹ {totalAmount.toFixed(2)}</span></span>
         <span className="text-slate-600">Balance: <span className="text-emerald-500 font-bold ml-1">₹ {totalBalance.toFixed(2)}</span></span>
      </div>
    </div>
  );
}
