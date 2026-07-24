import React from 'react';
import { Plus, MoreVertical, Search, Filter } from 'lucide-react';
import { Transaction } from '../types';
import AdjustCashModal from './AdjustCashModal';

interface CashInHandViewProps {
  transactions: Transaction[];
}

export default function CashInHandView({ transactions }: CashInHandViewProps) {
  const [isAdjustCashModalOpen, setIsAdjustCashModalOpen] = React.useState(false);

  // In a real app we'd filter for cash transactions, but here we calculate all for demonstration
  const totalCash = transactions.reduce((acc, tx) => acc + (tx.type === 'payment' ? tx.amount : -tx.amount), 0);

  return (
    <div className="bg-white min-h-[calc(100vh-100px)] rounded-md border border-slate-200">
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-slate-800">Cash In Hand</h2>
          <span className="text-emerald-500 font-semibold text-lg">₹ {totalCash >= 0 ? totalCash : 0}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 rounded-md transition-colors">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
            <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button 
            onClick={() => setIsAdjustCashModalOpen(true)}
            className="flex items-center gap-1 px-4 py-1.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-full shadow-sm ml-2 transition-colors"
          >
            Adjust Cash
          </button>
        </div>
      </div>
      
      <div className="p-3 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="font-medium text-sm text-slate-700">
          Transactions
        </div>
        <div className="flex items-center gap-2">
           <Search className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-600">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 font-medium cursor-pointer hover:bg-slate-100 transition-colors">Type <Filter className="inline w-3 h-3 ml-1 text-slate-400" /></th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium cursor-pointer hover:bg-slate-100 transition-colors">Date <Filter className="inline w-3 h-3 ml-1 text-slate-400" /></th>
              <th className="px-4 py-3 font-medium cursor-pointer hover:bg-slate-100 transition-colors">Amount <Filter className="inline w-3 h-3 ml-1 text-slate-400" /></th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.length > 0 ? transactions.map(tx => (
              <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50">{tx.type === 'payment' ? 'Payment' : 'Sale'}</td>
                <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50">{tx.partyName}</td>
                <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50">{new Date(tx.date).toLocaleDateString('en-GB')}</td>
                <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50 text-emerald-500 font-medium">₹ {tx.amount}</td>
                <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50 text-right"><MoreVertical className="w-4 h-4 text-emerald-500/50 hover:text-emerald-600 inline-block cursor-pointer" /></td>
              </tr>
            )) : (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center">
                    <p>No transactions found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AdjustCashModal 
        isOpen={isAdjustCashModalOpen} 
        onClose={() => setIsAdjustCashModalOpen(false)} 
        currentBalance={totalCash >= 0 ? totalCash : 0}
      />
    </div>
  );
}
