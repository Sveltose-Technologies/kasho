import React from 'react';
import { ShoppingCart } from 'lucide-react';

export default function PurchaseBillsView() {
  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col items-center justify-center p-8">
      <div className="bg-blue-50 w-32 h-32 rounded-full flex items-center justify-center mb-6 relative">
        <ShoppingCart className="w-16 h-16 text-blue-500" />
        <div className="absolute right-0 bottom-4 bg-white p-1 rounded-sm shadow-sm border border-slate-100">
          <div className="w-6 h-8 bg-slate-50 border border-slate-200 flex flex-col gap-1 p-1">
            <div className="w-full h-0.5 bg-slate-300"></div>
            <div className="w-3/4 h-0.5 bg-slate-300"></div>
            <div className="w-full h-0.5 bg-slate-300"></div>
          </div>
        </div>
      </div>
      <p className="text-slate-500 text-sm mb-6 text-center max-w-md">
        Make Purchase invoices & Print or share with your customers directly via WhatsApp or Email.
      </p>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-semibold text-sm transition-colors shadow-sm">
        Add Your First Purchase Invoice
      </button>
    </div>
  );
}
