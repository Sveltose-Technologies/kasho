import React, { useState } from 'react';
import { Search, Plus, MoreVertical, FileText, Store } from 'lucide-react';
import AddSaleOrderComponent from './AddSaleOrderComponent';

interface SaleOrderViewProps {
  onOpenItemSettings?: () => void;
}

export default function SaleOrderView({ onOpenItemSettings }: SaleOrderViewProps = {}) {
  const [activeSubTab, setActiveSubTab] = useState<'sale-orders' | 'online-orders'>('sale-orders');
  const [showCreator, setShowCreator] = useState(false);

  if (showCreator) {
    return <AddSaleOrderComponent onClose={() => setShowCreator(false)} onMoreSettings={onOpenItemSettings} />;
  }

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col text-sm relative">
      {/* 1. Header Area with Search and Action Buttons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-3 border-b border-slate-200 gap-4">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search Transactions"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border-none rounded-md outline-none text-sm text-slate-600 placeholder-slate-400"
          />
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 md:pb-0">
          <button onClick={() => setShowCreator(true)} className="flex items-center gap-1.5 bg-red-50 text-red-500 hover:bg-red-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Sale Order
          </button>
          <button className="flex items-center gap-1.5 bg-blue-50 text-blue-500 hover:bg-blue-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Purchase
          </button>
          <button onClick={() => setShowCreator(true)} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-blue-500 font-semibold transition-colors">
            <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:bg-slate-50 transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Tabs */}
      <div className="flex items-center border-b border-slate-200">
        <button
          onClick={() => setActiveSubTab('sale-orders')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeSubTab === 'sale-orders'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Sale Orders
        </button>
        <button
          onClick={() => setActiveSubTab('online-orders')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeSubTab === 'online-orders'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Online Orders
        </button>
      </div>

      {/* 3. Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        {activeSubTab === 'sale-orders' ? (
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <div className="w-32 h-32 mb-6 relative flex items-center justify-center">
              {/* Abstract document illustration */}
              <div className="absolute inset-0 bg-blue-50 rounded-full scale-[1.3] -z-10"></div>
              <div className="w-20 h-24 bg-white border-2 border-slate-800 rounded-lg shadow-sm flex flex-col items-center pt-3 relative">
                <div className="w-10 h-10 border-2 border-slate-800 rounded-full flex items-center justify-center mb-2">
                  <div className="w-4 h-4 bg-slate-800 rounded-full transform -translate-x-1 translate-y-1"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full absolute top-1 right-1"></div>
                </div>
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-1.5"></div>
                <div className="w-8 h-1.5 bg-slate-200 rounded-full"></div>
                {/* Yellow overlay badge */}
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-yellow-400 border-2 border-slate-800 rounded-full flex items-center justify-center text-slate-800 font-black shadow-sm">
                  %
                </div>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-6 px-4">
              Make & share sale orders & convert them to sale invoice instantly.
            </p>
            <button onClick={() => setShowCreator(true)} className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-colors">
              Add Your First Sale Order
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <div className="w-32 h-32 mb-6 relative flex items-center justify-center">
               <div className="absolute inset-0 bg-teal-50 rounded-full scale-[1.3] -z-10"></div>
               <div className="flex flex-col gap-2">
                 <div className="w-24 h-8 bg-amber-100 rounded-lg shadow-sm flex items-center px-2">
                   <Store className="w-4 h-4 text-amber-500" />
                 </div>
                 <div className="w-28 h-10 bg-teal-100 rounded-lg shadow-sm flex items-center px-2">
                   <div className="w-5 h-5 bg-yellow-400 rounded-sm"></div>
                 </div>
               </div>
            </div>
            <h3 className="text-slate-800 font-bold text-lg mb-1">No Online Orders</h3>
            <p className="text-slate-500 text-sm mb-6 px-4">
              Create your online store to get orders online
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
              <Store className="w-4 h-4" /> Create Store
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
