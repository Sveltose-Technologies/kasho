import React from 'react';
import { ShoppingCart } from 'lucide-react';

export default function PurchaseReport() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="bg-blue-50 text-blue-500 p-8 rounded-full mb-6">
          <ShoppingCart className="w-24 h-24" />
        </div>
        <p className="text-slate-600 font-medium mb-6 text-center max-w-md">
          Make Purchase Invoices & Print or share with your customers directly via WhatsApp or Email.
        </p>
        <button className="bg-orange-400 hover:bg-orange-500 text-white font-bold py-3 px-6 rounded shadow-sm transition-colors">
          Add Your First Purchase Invoice
        </button>
      </div>
    </div>
  );
}
