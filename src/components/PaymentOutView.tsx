import React, { useState } from 'react';
import { ChevronDown, Calendar, Receipt, TrendingUp } from 'lucide-react';
import AddPaymentOutModal from './AddPaymentOutModal';

export default function PaymentOutView() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 overflow-hidden text-sm flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
        <div className="flex items-center gap-2 cursor-pointer group">
          <h2 className="text-[17px] font-semibold text-slate-800">Payment-Out</h2>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </div>
      </div>
      
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 bg-white flex-wrap">
        <div className="flex items-center gap-2 text-slate-600 text-xs">
          <span>Filter by :</span>
          <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-slate-700">
            This Month <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
        <button className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-700 font-medium">
          <Calendar className="w-3.5 h-3.5 text-blue-500" />
          01/07/2026 To 31/07/2026
        </button>
        <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-700">
          All Firms <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-700">
          All Users <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
      
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs max-w-xs">
           <div className="flex justify-between items-start">
             <div>
               <p className="text-xs text-slate-500 font-semibold mb-1">Total Amount</p>
               <h3 className="text-xl font-bold text-slate-800">₹ 0</h3>
             </div>
             <div className="text-right">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                  0% <TrendingUp className="w-3 h-3" />
                </span>
                <p className="text-[9px] text-slate-400 mt-1">vs last month</p>
             </div>
           </div>
           <div className="mt-3 text-xs font-semibold text-slate-500">
             Paid: ₹ 0
           </div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mb-4 relative shadow-sm border border-blue-200">
          <Receipt className="w-10 h-10 text-blue-500" />
        </div>
        <h3 className="text-slate-800 font-bold mb-1">No Transactions to show</h3>
        <p className="text-slate-400 text-xs mb-6 text-center max-w-sm">
          You haven't added any transactions yet
        </p>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-full font-semibold text-xs transition-colors shadow-sm flex items-center gap-1.5"
        >
          <span className="text-lg leading-none">+</span> Add Payment-Out
        </button>
      </div>

      <AddPaymentOutModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
}
