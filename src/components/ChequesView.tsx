import React from 'react';
import { Plus, MoreVertical } from 'lucide-react';

export default function ChequesView() {
  return (
    <div className="bg-white min-h-[calc(100vh-100px)] rounded-md border border-slate-200">
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800">Cheque Details</h2>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 rounded-md">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-md">
            <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-md">
            <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-500 hover:bg-slate-50 rounded-md">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="p-8 flex flex-col items-center justify-center max-w-4xl mx-auto h-[60vh]">
        <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 10h18" />
            <path d="M7 15h.01" />
            <path d="M11 15h2" />
          </svg>
          {/* Decorative elements */}
          <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full"></div>
          <div className="absolute bottom-4 left-4 w-3 h-3 bg-blue-300 rounded-full"></div>
          <div className="absolute top-8 -left-2 w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 mb-1">No Cheques to Show</h3>
        <p className="text-slate-500 text-sm text-center">You haven't added any Cheque<br />transactions yet.</p>
      </div>
    </div>
  );
}
