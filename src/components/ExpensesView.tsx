import React, { useState } from 'react';
import { Wallet, IndianRupee } from 'lucide-react';
import AddExpenseComponent from './AddExpenseComponent';

export default function ExpensesView() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  return (
    <>
      <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col items-center justify-center p-8">
        <div className="bg-slate-50 border border-slate-100 w-32 h-32 rounded-full flex items-center justify-center mb-6 relative">
          <Wallet className="w-16 h-16 text-slate-300 stroke-1" />
          <div className="absolute top-2 right-2 bg-white border border-slate-200 rounded-full w-10 h-10 flex items-center justify-center shadow-sm">
            <IndianRupee className="w-5 h-5 text-slate-400 stroke-2" />
          </div>
        </div>
        <h3 className="text-slate-700 text-[15px] font-semibold mb-2">Add your 1st Expense</h3>
        <p className="text-slate-400 text-[11px] font-medium mb-8 text-center max-w-md">
          Record your business expenses & know your real profits.
        </p>
        <button 
          onClick={() => setIsAddExpenseOpen(true)}
          className="bg-red-500 hover:bg-red-600 text-white px-10 py-2.5 rounded-full font-semibold text-xs transition-colors shadow-sm flex items-center gap-1.5"
        >
          <span className="text-lg leading-none">+</span> Add Expenses
        </button>
      </div>
      
      {isAddExpenseOpen && (
        <AddExpenseComponent onClose={() => setIsAddExpenseOpen(false)} />
      )}
    </>
  );
}
