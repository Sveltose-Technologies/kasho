import React, { useState } from 'react';
import { Plus, LayoutDashboard, Calculator, Edit3 } from 'lucide-react';
import AddLoanAccountModal from './AddLoanAccountModal';

export default function LoanAccountsView() {
  const [isAddLoanModalOpen, setIsAddLoanModalOpen] = useState(false);

  return (
    <div className="bg-white min-h-[calc(100vh-100px)] rounded-md border border-slate-200">
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800">Loan Accounts</h2>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 rounded-md">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-md">
            <Plus className="w-4 h-4" /> Add Purchase
          </button>
        </div>
      </div>
      
      <div className="p-8 flex flex-col items-center justify-center max-w-4xl mx-auto mt-10">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Manage Your Loan Accounts</h3>
        <p className="text-slate-500 text-sm mb-12">Add your loan accounts and check all loan transactions at one place</p>
        
        <div className="w-64 h-64 mb-12 flex items-center justify-center relative">
            <div className="text-slate-300 relative z-10 bg-white p-6 rounded-lg shadow-sm border border-slate-100">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18"/>
                <path d="M3 10h18"/>
                <path d="M5 6l7-3 7 3"/>
                <path d="M4 10v11"/>
                <path d="M20 10v11"/>
                <path d="M8 14v3"/>
                <path d="M12 14v3"/>
                <path d="M16 14v3"/>
                <rect x="10" y="14" width="4" height="7" fill="#334155" />
                <path d="M12 6v2" stroke="#ef4444" strokeWidth="2" />
                <path d="M11 7h2" stroke="#ef4444" strokeWidth="2" />
              </svg>
            </div>
            {/* Coins floating */}
            <div className="absolute top-4 left-4 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs text-yellow-700 font-bold shadow-md transform -rotate-12">¥</div>
            <div className="absolute top-10 right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm text-yellow-700 font-bold shadow-md transform rotate-12">¥</div>
            <div className="absolute bottom-10 -left-2 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-[10px] text-yellow-700 font-bold shadow-md transform rotate-45">¥</div>
            <div className="absolute bottom-16 right-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs text-yellow-700 font-bold shadow-md transform -rotate-45">¥</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
          <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
            <div className="bg-blue-50 p-2 rounded-full h-fit">
              <LayoutDashboard className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">All Loans, One Dashboard</h4>
              <p className="text-xs text-slate-500 mt-1">Easily track business loans kept separate from the daily transactions</p>
            </div>
          </div>
          <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
            <div className="bg-blue-50 p-2 rounded-full h-fit">
              <Calculator className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Auto EMI Calculation with Every Entry</h4>
              <p className="text-xs text-slate-500 mt-1">Add loan details and the system instantly breaks it down into EMIs</p>
            </div>
          </div>
          <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
            <div className="bg-blue-50 p-2 rounded-full h-fit">
              <Edit3 className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Manual Flexibility</h4>
              <p className="text-xs text-slate-500 mt-1">Add notes, Interest details etc. Keeps it flexible for varied use cases</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsAddLoanModalOpen(true)}
          className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Loan Account
        </button>
      </div>

      <AddLoanAccountModal 
        isOpen={isAddLoanModalOpen} 
        onClose={() => setIsAddLoanModalOpen(false)} 
      />
    </div>
  );
}
