import React, { useState } from 'react';
import { Plus, ArrowRightLeft, Store, Edit3, X, ChevronDown } from 'lucide-react';

export default function GodownsView() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.2))] -mx-4 -mt-4 md:-mx-8 md:-mt-8 bg-slate-50 relative">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
        <h2 className="text-[18px] font-bold text-slate-800">Manage Godowns</h2>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-4 py-2 bg-white text-red-500 border border-red-200 hover:bg-red-50 rounded-full text-[13px] font-bold transition-all cursor-pointer">
            <ArrowRightLeft className="w-4 h-4" /> Transfer Stock
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-[13px] font-bold transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Godown
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-slate-50 flex flex-col items-center">
        
        {/* Godowns List */}
        <div className="w-full bg-white border-b border-slate-200">
          <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-[15px] font-bold text-slate-800">Main Godown</span>
              <span className="text-[9px] font-bold bg-orange-100 text-orange-500 px-1.5 py-0.5 rounded uppercase tracking-wider">
                Main Godown
              </span>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-blue-500 hover:bg-blue-50 border border-blue-200 rounded text-[12px] font-bold transition-all cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit
            </button>
          </div>
        </div>

        {/* Empty State Graphic */}
        <div className="flex flex-col items-center justify-center mt-20 max-w-sm text-center">
          <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
             <Store className="w-16 h-16 text-blue-400" />
             <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                <Store className="w-4 h-4 text-blue-400" />
             </div>
          </div>
          <h3 className="text-[15px] font-bold text-slate-800 mb-2">Your godown list will appear here!</h3>
          <p className="text-[13px] text-slate-500 mb-6">Add your godowns and start transferring stock from one godown to another.</p>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-[13px] font-bold shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add your first Godown
          </button>
        </div>
      </div>

      {/* Edit/Add Godown Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <h2 className="text-lg font-bold text-slate-800">Edit Godown</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Type <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none appearance-none bg-transparent focus:border-blue-500">
                      <option>Main Godown</option>
                      <option>Other Godown</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Name <span className="text-red-500">*</span></label>
                  <input type="text" defaultValue="Main Godown" className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Phone No <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Email ID</label>
                  <input type="email" className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 mt-2">More Information</h3>
                <div className="grid grid-cols-2 gap-6 items-start">
                  <div className="space-y-6">
                    <div className="relative">
                      <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">GSTIN</label>
                      <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                    </div>
                    <div className="relative">
                      <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Pincode</label>
                      <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  
                  <div className="relative h-full min-h-[96px]">
                    <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Address</label>
                    <textarea className="w-full h-full min-h-[110px] border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500 resize-none"></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 px-6 py-4 bg-white flex justify-end gap-4 shrink-0">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-8 py-2 text-[13px] font-bold text-slate-500 hover:bg-slate-50 rounded-md transition-colors cursor-pointer border border-transparent hover:border-slate-200"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-8 py-2 bg-red-500 hover:bg-red-600 text-white text-[13px] font-bold rounded-md shadow-sm transition-colors cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
