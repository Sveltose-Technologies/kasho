import React, { useState } from 'react';
import { 
  ChevronDown, 
  Settings, 
  Plus, 
  Calendar,
  Search,
  BarChart2,
  FileSpreadsheet,
  Printer,
  AlertTriangle,
  X,
  Trash2,
  Camera,
  Share2,
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';
import { Party, Transaction } from '../types';
import AddPartyModal from './AddPartyModal';

interface PaymentInViewProps {
  parties: Party[];
  transactions: Transaction[];
  onRecordPayment: (paymentData: any) => Promise<boolean>;
  onAddParty: (party: Omit<Party, 'id' | 'createdAt'>) => Promise<boolean>;
}

export default function PaymentInView({ parties, transactions, onRecordPayment, onAddParty }: PaymentInViewProps) {
  const [showModal, setShowModal] = useState(false);
  
  // Modal states
  const [selectedPartyId, setSelectedPartyId] = useState('');
  const [receiptNo, setReceiptNo] = useState('1');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentTypes, setPaymentTypes] = useState([{ id: 1, type: 'Cash', amount: '', referenceNo: '' }]);
  const [description, setDescription] = useState('');
  
  const [showAddPartyModal, setShowAddPartyModal] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  // Filter payments
  const payments = transactions.filter(t => t.type === 'payment');
  const totalAmount = payments.reduce((sum, t) => sum + t.amount, 0);

  const selectedParty = parties.find(p => p.id === selectedPartyId);
  const totalPaymentTypeAmount = paymentTypes.reduce((sum, pt) => sum + (Number(pt.amount) || 0), 0);

  const handleAddPaymentType = () => {
    setPaymentTypes([...paymentTypes, { id: Date.now(), type: 'Cash', amount: '', referenceNo: '' }]);
  };

  const handleRemovePaymentType = (id: number) => {
    setPaymentTypes(paymentTypes.filter(pt => pt.id !== id));
  };

  const handlePaymentTypeChange = (id: number, field: string, value: string) => {
    setPaymentTypes(paymentTypes.map(pt => pt.id === id ? { ...pt, [field]: value } : pt));
  };

  const resetForm = () => {
    setSelectedPartyId('');
    setReceiptNo('1'); // or increment from current if desired, but user says "empty all details i filled", so we can reset to '1' or let it be '1' initially. 
    setDate(new Date().toISOString().split('T')[0]);
    setPaymentTypes([{ id: Date.now(), type: 'Cash', amount: '', referenceNo: '' }]);
    setDescription('');
    setImagePreview(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSave = async () => {
    if (!selectedPartyId || totalPaymentTypeAmount <= 0) return;
    
    const success = await onRecordPayment({
      partyId: selectedPartyId,
      amount: totalPaymentTypeAmount,
      description: description || 'Payment In',
      date,
      receiptNo,
      paymentTypes: paymentTypes.map(pt => ({ type: pt.type, amount: Number(pt.amount), referenceNo: pt.referenceNo }))
    });

    if (success) {
      setShowModal(false);
      resetForm();
    }
  };

  const handlePartySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === 'ADD_PARTY') {
      setShowAddPartyModal(true);
      // keep current selection or clear
      // setSelectedPartyId(''); // optionally clear
    } else {
      setSelectedPartyId(e.target.value);
    }
  };

  const handleSaveParty = async (partyData: Omit<Party, 'id' | 'createdAt'>) => {
    const success = await onAddParty(partyData);
    if (success) {
      setShowAddPartyModal(false);
    }
    return success;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 overflow-hidden text-sm">
      {/* 1. Header Area */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
        <div className="flex items-center gap-2 cursor-pointer group">
          <h2 className="text-[17px] font-semibold text-slate-800">Payment-In</h2>
          <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-slate-800" />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowModal(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Payment-In
          </button>
          <button className="text-slate-500 hover:text-slate-800 p-1">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. Filter Bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 bg-white flex-wrap">
        <div className="flex items-center gap-2 text-slate-600 text-xs">
          <span>Filter by:</span>
          <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
            This Month
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        <button className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-blue-500" />
          01/07/2026 To 31/07/2026
        </button>

        <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
          All Firms
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. Summary Cards */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="bg-purple-50/30 border border-purple-100 rounded-xl p-4 w-full md:w-80 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-600">Total Amount</span>
            <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded border border-green-100 flex items-center gap-1">
              100% <ArrowUpRight className="w-3 h-3" />
              <span className="text-slate-400 font-normal ml-1">vs last month</span>
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-800 mb-1">
            ₹ {totalAmount.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Received: ₹ {totalAmount.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* 4. Transactions List */}
      <div className="bg-white">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">Transactions</h3>
          <div className="flex items-center gap-3 text-slate-400">
            <Search className="w-4 h-4 hover:text-slate-600 cursor-pointer" />
            <FileSpreadsheet className="w-4 h-4 hover:text-green-600 cursor-pointer text-green-500" />
            <Printer className="w-4 h-4 hover:text-slate-600 cursor-pointer" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-50/50">
                <th className="py-3 px-4 flex items-center gap-1">Date <FilterIcon /></th>
                <th className="py-3 px-4">Ref. no. <FilterIcon /></th>
                <th className="py-3 px-4">Party Name <FilterIcon /></th>
                <th className="py-3 px-4 text-right">Total Amount <FilterIcon /></th>
                <th className="py-3 px-4 text-right">Received <FilterIcon /></th>
                <th className="py-3 px-4">Payment Type <FilterIcon /></th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? payments.map(tx => {
                const pTypesStr = tx.paymentTypes?.map(pt => pt.type).join(', ') || 'Cash';
                return (
                  <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50 text-xs text-slate-700">
                    <td className="py-3 px-4">{new Date(tx.date).toLocaleDateString('en-GB')}</td>
                    <td className="py-3 px-4">{tx.receiptNo || '-'}</td>
                    <td className="py-3 px-4">{tx.partyName}</td>
                    <td className="py-3 px-4 text-right font-medium">₹ {tx.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4 text-right">₹ {tx.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4">{pTypesStr}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3 text-slate-400">
                        <Printer className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                        <Share2 className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                        <MoreVertical className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                      </div>
                    </td>
                  </tr>
                )
              }) : (
                <tr>
                  <td colSpan={7}>
                    <div className="flex flex-col items-center justify-center py-20">
                      <h4 className="text-sm font-semibold text-slate-800">No Transaction Found</h4>
                      <p className="text-xs text-slate-400 mt-1">We could not find any transactions.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Payment-In Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Payment-In</h2>
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-slate-400 cursor-pointer" />
                <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <div className="flex gap-6 mb-6">
                <div className="flex-1">
                  <div className="flex gap-4">
                    <div className="flex-1 border border-blue-500 rounded-md p-2 relative">
                      <label className="absolute -top-2 left-2 bg-white px-1 text-[10px] font-semibold text-blue-500">Party *</label>
                      <select 
                        className="w-full text-sm outline-none bg-transparent"
                        value={selectedPartyId}
                        onChange={handlePartySelect}
                      >
                        <option value="">Select Party</option>
                        {parties.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                        <option value="ADD_PARTY" className="text-blue-500 font-medium">+ Add Party</option>
                      </select>
                      <div className="mt-2 text-xs flex justify-end items-center font-medium">
                        {selectedParty && <span className="text-slate-500 font-normal">Party Balance <span className="text-teal-500 font-bold ml-1">{selectedParty.balance} ↙</span></span>}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-64 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Receipt No</span>
                    <input type="text" value={receiptNo} onChange={e => setReceiptNo(e.target.value)} className="w-32 border-b border-slate-200 outline-none px-2 py-1 text-right" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Date</span>
                    <div className="flex items-center gap-2">
                      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-32 outline-none text-right" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50/50 rounded-xl p-5 border border-slate-100 mb-6 relative">
                {paymentTypes.map((pt, index) => (
                  <div key={pt.id} className="flex gap-4 mb-4">
                    <div className="border border-slate-300 rounded-md p-2 relative flex-1">
                      <label className="absolute -top-2 left-2 bg-slate-50 px-1 text-[10px] text-slate-500">Payment Type</label>
                      <select 
                        value={pt.type} 
                        onChange={e => handlePaymentTypeChange(pt.id, 'type', e.target.value)}
                        className="w-full text-sm outline-none bg-transparent"
                      >
                        <option value="Cash">Cash</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Bank">Bank</option>
                      </select>
                    </div>
                    <div className="border border-slate-300 rounded-md p-2 relative flex-1">
                      <label className="absolute -top-2 left-2 bg-slate-50 px-1 text-[10px] text-slate-500">Amount</label>
                      <input 
                        type="number" 
                        value={pt.amount}
                        onChange={e => handlePaymentTypeChange(pt.id, 'amount', e.target.value)}
                        className="w-full text-sm outline-none bg-transparent"
                        placeholder="Amount"
                      />
                    </div>
                    {paymentTypes.length > 1 && (
                      <button onClick={() => handleRemovePaymentType(pt.id)} className="text-slate-400 hover:text-rose-500 mt-2">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    {pt.type !== 'Cash' && (
                      <div className="border border-blue-500 rounded-md p-2 relative flex-1 mt-4 sm:mt-0 absolute top-14 left-0 w-64">
                         <label className="absolute -top-2 left-2 bg-slate-50 px-1 text-[10px] text-blue-500">Reference No.</label>
                         <input 
                           type="text" 
                           value={pt.referenceNo}
                           onChange={e => handlePaymentTypeChange(pt.id, 'referenceNo', e.target.value)}
                           className="w-full text-sm outline-none bg-transparent"
                         />
                      </div>
                    )}
                  </div>
                ))}
                <div className="flex items-center justify-between mt-6">
                   <button onClick={handleAddPaymentType} className="text-blue-500 text-sm font-semibold flex items-center gap-1">
                     <Plus className="w-4 h-4" /> Add Payment type
                   </button>
                   <div className="text-sm font-bold text-slate-700">
                     Total payment: {totalPaymentTypeAmount || 0}
                   </div>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="flex-1">
                  <div className="border border-slate-200 rounded-md p-2 relative h-32 mb-4">
                    <label className="absolute -top-2 left-2 bg-white px-1 text-[10px] text-slate-500">Description</label>
                    <textarea 
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      className="w-full h-full text-sm outline-none bg-transparent resize-none p-1"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center justify-center w-12 h-12 border-2 border-dashed border-slate-300 rounded-lg text-slate-400 hover:bg-slate-50 transition-colors overflow-hidden"
                    >
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Camera className="w-5 h-5" />
                      )}
                    </button>
                    {imagePreview && (
                      <button onClick={() => setImagePreview(null)} className="text-xs text-rose-500 hover:underline">Remove</button>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={fileInputRef} 
                      className="hidden" 
                      onChange={handleImageChange} 
                    />
                  </div>
                </div>
                <div className="w-64 pt-6">
                   <div className="flex items-center justify-between text-sm mb-4">
                     <span className="text-slate-500">Received</span>
                     <input type="text" value={totalPaymentTypeAmount || ''} readOnly className="w-32 border border-slate-200 rounded px-2 py-1 text-right outline-none bg-slate-50" />
                   </div>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-white">
              <button className="px-4 py-2 text-sm font-semibold text-blue-500 border border-blue-200 hover:bg-blue-50 rounded flex items-center gap-1">
                Share <ChevronDown className="w-4 h-4" />
              </button>
              <button 
                onClick={handleSave}
                disabled={!selectedPartyId || totalPaymentTypeAmount <= 0}
                className="px-8 py-2 text-sm font-bold text-white bg-blue-500 hover:bg-blue-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Party Modal */}
      {showAddPartyModal && (
        <AddPartyModal
          isOpen={showAddPartyModal}
          onClose={() => setShowAddPartyModal(false)}
          onSave={handleSaveParty}
        />
      )}
    </div>
  );
}

function FilterIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300 ml-1">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </svg>
  )
}
