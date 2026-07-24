import React, { useState } from 'react';
import { X, Calendar } from 'lucide-react';

interface AdjustCashModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBalance?: number;
}

export default function AdjustCashModal({ isOpen, onClose, currentBalance = 0 }: AdjustCashModalProps) {
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'reduce'>('add');
  const [amount, setAmount] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState<string>('');
  
  if (!isOpen) return null;

  const numAmount = Number(amount) || 0;
  const updatedCash = adjustmentType === 'add' ? currentBalance + numAmount : currentBalance - numAmount;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[450px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
          <h2 className="text-lg font-bold text-slate-800">Adjust Cash</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5 flex-1 overflow-y-auto">
          {/* Radio Buttons */}
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="adjustmentType"
                checked={adjustmentType === 'add'} 
                onChange={() => setAdjustmentType('add')}
                className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300"
              />
              <span className="text-[14px] font-medium text-slate-700">Add Cash</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="adjustmentType"
                checked={adjustmentType === 'reduce'} 
                onChange={() => setAdjustmentType('reduce')}
                className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300"
              />
              <span className="text-[14px] font-medium text-slate-700">Reduce Cash</span>
            </label>
          </div>

          {/* Amount Input */}
          <div className="space-y-1">
            <label className="text-[13px] font-medium text-slate-600">Enter Amount<span className="text-red-500">*</span></label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-500 font-medium">₹</span>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700"
                placeholder="0"
              />
            </div>
            <div className="text-[12px] font-medium text-slate-600 mt-1">
              Updated Cash: <span className="text-slate-800 font-bold">₹ {updatedCash}</span>
            </div>
          </div>

          {/* Adjustment Date */}
          <div className="space-y-1">
            <label className="text-[13px] font-medium text-slate-600">Adjustment Date</label>
            <div className="relative">
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-[13px] font-medium text-slate-600">Description</label>
            <input 
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700 placeholder-slate-400"
              placeholder="Enter Description"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-white shrink-0">
          <button 
            onClick={onClose}
            className="px-5 py-2 text-[14px] font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-2 text-[14px] font-medium text-white bg-red-500 hover:bg-red-600 rounded-full transition-colors shadow-sm"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
