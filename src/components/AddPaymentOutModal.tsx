import React, { useState } from 'react';
import { X, Calculator, Plus, Trash2, Camera, ChevronDown } from 'lucide-react';

interface PaymentTypeEntry {
  id: string;
  type: string;
  amount: string;
}

interface AddPaymentOutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: any) => void;
}

export default function AddPaymentOutModal({ isOpen, onClose, onSave }: AddPaymentOutModalProps) {
  const [party, setParty] = useState('');
  const [receiptNo, setReceiptNo] = useState('1');
  const [date, setDate] = useState('2026-07-14');
  
  const [paymentTypes, setPaymentTypes] = useState<PaymentTypeEntry[]>([
    { id: '1', type: 'Cash', amount: '' },
    { id: '2', type: 'Select Type', amount: '' }
  ]);
  
  const [referenceNo, setReferenceNo] = useState('');
  const [paidAmount, setPaidAmount] = useState('');
  const [descriptionVisible, setDescriptionVisible] = useState(false);
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const totalPayment = paymentTypes.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  const addPaymentType = () => {
    setPaymentTypes([...paymentTypes, { id: Math.random().toString(), type: 'Select Type', amount: '' }]);
  };

  const removePaymentType = (id: string) => {
    setPaymentTypes(paymentTypes.filter(pt => pt.id !== id));
  };

  const updatePaymentType = (id: string, field: 'type' | 'amount', value: string) => {
    setPaymentTypes(paymentTypes.map(pt => pt.id === id ? { ...pt, [field]: value } : pt));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[850px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
          <h2 className="text-[17px] font-bold text-slate-800">Payment-Out</h2>
          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Calculator className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 p-1 rounded-full">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto bg-white p-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-8">
            
            {/* Left Column */}
            <div className="space-y-6">
              
              {/* Party Select */}
              <div className="relative pt-1.5 w-64">
                <fieldset className="group border border-blue-500 rounded-md px-3 pb-2 pt-1 focus-within:border-blue-500">
                  <legend className="text-[11px] text-blue-500 px-1 font-medium">Party *</legend>
                  <select 
                    value={party}
                    onChange={(e) => setParty(e.target.value)}
                    className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                  >
                    <option value="" disabled hidden></option>
                    <option value="party1">Zometo</option>
                  </select>
                </fieldset>
                <div className="flex justify-between items-center mt-1 px-1">
                  <button className="text-blue-500 text-[11px] font-bold flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Add Party
                  </button>
                  <span className="text-slate-400 text-[11px] font-medium">Party Balance</span>
                </div>
              </div>

              {/* Payment Types Container */}
              <div className="border border-slate-100 bg-slate-50/30 rounded-lg p-4 space-y-4">
                {paymentTypes.map((pt) => (
                  <div key={pt.id} className="flex items-center gap-4">
                    <div className="relative pt-1.5 w-40">
                      <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500 bg-white">
                        <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">Payment Type</legend>
                        <select 
                          value={pt.type}
                          onChange={(e) => updatePaymentType(pt.id, 'type', e.target.value)}
                          className="w-full outline-none text-[13px] text-slate-700 bg-white"
                        >
                          <option value="Select Type">Select Type</option>
                          <option value="Cash">Cash</option>
                          <option value="Cheque">Cheque</option>
                          <option value="Bank">Bank</option>
                        </select>
                      </fieldset>
                    </div>
                    
                    <div className="relative w-48">
                      <input 
                        type="number"
                        placeholder="Amount"
                        value={pt.amount}
                        onChange={(e) => updatePaymentType(pt.id, 'amount', e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-md outline-none focus:border-blue-500 text-[13px] placeholder-slate-400 text-slate-700"
                      />
                    </div>
                    
                    <button 
                      onClick={() => removePaymentType(pt.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="w-48">
                    <input 
                      type="text"
                      placeholder="Reference No."
                      value={referenceNo}
                      onChange={(e) => setReferenceNo(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md outline-none focus:border-blue-500 text-[13px] placeholder-slate-400 text-slate-700 bg-white"
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <button 
                    onClick={addPaymentType}
                    className="text-blue-500 text-[13px] font-bold flex items-center gap-1 hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Payment type
                  </button>
                  
                  <div className="text-[13px] font-bold text-slate-700 pr-4">
                    Total payment: {totalPayment}
                  </div>
                </div>
              </div>

              {/* Description & Image */}
              <div className="space-y-4">
                {!descriptionVisible ? (
                  <button 
                    onClick={() => setDescriptionVisible(true)}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-700 border border-slate-200 rounded-md px-4 py-2 text-[12px] font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Description
                  </button>
                ) : (
                  <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-[13px] placeholder-slate-400 text-slate-700 resize-none h-20"
                  />
                )}
                
                <button className="text-slate-400 hover:text-slate-600 transition-colors border border-dashed border-slate-300 p-2 rounded-md inline-block">
                  <Camera className="w-5 h-5 relative" />
                  <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-white rounded-full">
                    <Plus className="w-3 h-3 text-slate-400" />
                  </div>
                </button>
              </div>

            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <label className="text-[13px] text-slate-500 font-medium">Receipt No</label>
                <input 
                  type="text"
                  value={receiptNo}
                  onChange={(e) => setReceiptNo(e.target.value)}
                  className="w-24 border-b border-slate-200 px-1 py-0.5 outline-none focus:border-blue-500 text-[13px] text-slate-700 text-right"
                />
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <label className="text-[13px] text-slate-500 font-medium">Date</label>
                <div className="flex items-center gap-2 border-b border-slate-200 pb-0.5 w-24 justify-end">
                  <input 
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full outline-none text-[13px] text-slate-700 bg-transparent text-right"
                  />
                  <div className="text-slate-400">📅</div>
                </div>
              </div>
              
              <div className="pt-[14.5rem]">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-[13px] text-slate-500 font-medium">Paid</label>
                  <input 
                    type="number"
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                    className="w-32 px-3 py-1.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-[13px] text-slate-700 bg-slate-50/50"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-white shrink-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-2 font-medium">
             
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold text-blue-500 border border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                Share <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                if (onSave) onSave({});
                onClose();
              }}
              className="px-8 py-2 text-[13px] font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
            >
              Save
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
