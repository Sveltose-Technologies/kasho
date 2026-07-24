import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  ArrowRightLeft, 
  Calendar,
  FileText,
  IndianRupee
} from 'lucide-react';
import { Transaction } from '../types';

interface TransactionsViewProps {
  transactions: Transaction[];
}

export default function TransactionsView({ transactions }: TransactionsViewProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'sale' | 'payment'>('all');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.partyName.toLowerCase().includes(search.toLowerCase()) || 
                          t.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6" id="transactions-view-container">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between bg-white p-5 rounded-2xl shadow-2xs border border-slate-100">
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search transactions by ledger name or details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 rounded-xl text-sm transition-all outline-none"
            id="transaction-search-input"
          />
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          {(['all', 'sale', 'payment'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                typeFilter === t 
                  ? 'bg-white text-slate-800 shadow-3xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t === 'all' ? 'All Logs' : t === 'sale' ? 'Sales Issued 🧾' : 'Payments Logged 💰'}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-3xs overflow-hidden" id="transactions-table-container">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800 text-sm md:text-base">Financial Transaction Ledger</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Chronological audit ledger of all receivables and collections</p>
          </div>
          <span className="text-xs font-mono bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md">
            Count: {filteredTransactions.length}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredTransactions.length > 0 ? (
            filteredTransactions
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((tx) => {
                const isIncoming = tx.type === 'payment';
                return (
                  <div 
                    key={tx.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-slate-50/40 transition-colors gap-3"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className={`p-2.5 rounded-xl ${
                        isIncoming ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {isIncoming ? (
                          <ArrowDownLeft className="w-5 h-5" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5" />
                        )}
                      </div>

                      {/* Content details */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{tx.partyName}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{tx.description}</p>
                        <div className="flex items-center gap-2 mt-1.5 font-mono text-[10px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(tx.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Financial value */}
                    <div className="sm:text-right pl-12 sm:pl-0">
                      <p className={`text-sm md:text-base font-extrabold ${
                        isIncoming ? 'text-emerald-600' : 'text-slate-800'
                      }`}>
                        {isIncoming ? '+' : '-'}₹{tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full mt-1.5 uppercase ${
                        isIncoming ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {tx.type}
                      </span>
                    </div>
                  </div>
                );
              })
          ) : (
            <div className="py-16 text-center text-slate-400">
              <ArrowRightLeft className="w-12 h-12 stroke-1 mx-auto text-slate-300 mb-2 animate-pulse" />
              <h3 className="font-semibold text-slate-700">No transaction logs found</h3>
              <p className="text-xs text-slate-500 mt-1">Select a custom filter or register invoices/payments to generate history logs.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
