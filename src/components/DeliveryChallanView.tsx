import React from 'react';
import { Search, Plus, MoreVertical, Truck, FileText, CheckCircle2 } from 'lucide-react';

export default function DeliveryChallanView() {
  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col text-sm">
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
          <button className="flex items-center gap-1.5 bg-red-50 text-red-500 hover:bg-red-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Sale
          </button>
          <button className="flex items-center gap-1.5 bg-blue-50 text-blue-500 hover:bg-blue-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-blue-500 font-semibold transition-colors">
            <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:bg-slate-50 transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* 2. Title Bar */}
      <div className="flex items-center justify-center py-2 border-b border-slate-200">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider">DELIVERY CHALLAN</h2>
      </div>

      {/* 3. Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="flex flex-col items-center max-w-md mx-auto">
          <div className="w-40 h-40 mb-6 relative flex items-center justify-center">
            {/* Abstract background */}
            <div className="absolute inset-0 bg-blue-50 rounded-full scale-[1.2] -z-10"></div>
            
            {/* Illustration */}
            <div className="relative flex items-center justify-center mt-4">
               {/* Document */}
               <div className="absolute -top-12 -left-6 w-16 h-20 bg-white border-2 border-slate-800 rounded-md shadow-sm flex flex-col items-center pt-2">
                 <div className="text-[8px] font-bold text-slate-800 mb-1">BILL</div>
                 <div className="w-10 h-0.5 bg-slate-200 mb-1"></div>
                 <div className="w-8 h-0.5 bg-slate-200 mb-1"></div>
                 <div className="w-10 h-0.5 bg-slate-200 mb-1"></div>
                 <div className="text-red-400 mt-1">
                   <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M2 6s3-4 6-2 3 6 8 2 4-4 4-4" />
                   </svg>
                 </div>
               </div>
               
               {/* Hand pointing */}
               <div className="absolute -left-10 bottom-2 z-10 text-orange-200 transform -rotate-12">
                 <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="1">
                   <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v2.5"/>
                   <path d="M10 10.5V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/>
                   <path d="M6 12v-1a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5.1"/>
                   <path d="M18 11a2 2 0 1 1 4 0v4.4a8 8 0 0 1-2.4 5.7l-2.6 2.6a2 2 0 0 1-2.8 0L9 18"/>
                 </svg>
               </div>
               
               {/* Truck */}
               <div className="relative z-0 flex items-end">
                 <div className="w-24 h-16 bg-green-400 border-2 border-slate-800 rounded-l-lg relative flex items-center justify-center">
                   <CheckCircle2 className="w-10 h-10 text-slate-800" />
                 </div>
                 <div className="w-8 h-12 bg-amber-400 border-2 border-slate-800 border-l-0 rounded-r-lg relative">
                   <div className="absolute top-2 right-1 w-4 h-4 bg-white border-2 border-slate-800 rounded-sm"></div>
                 </div>
                 <div className="absolute -bottom-3 left-3 w-6 h-6 bg-slate-300 border-2 border-slate-800 rounded-full flex items-center justify-center">
                   <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
                 </div>
                 <div className="absolute -bottom-3 right-3 w-6 h-6 bg-slate-300 border-2 border-slate-800 rounded-full flex items-center justify-center">
                   <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
                 </div>
               </div>
            </div>
          </div>
          <p className="text-slate-500 text-sm mb-6 px-4">
            Make & share delivery challan with your customers & convert it to sale whenever you want.
          </p>
          <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2.5 rounded-md text-sm font-semibold shadow-sm transition-colors">
            Add Your First Delivery Challan
          </button>
        </div>
      </div>
    </div>
  );
}
