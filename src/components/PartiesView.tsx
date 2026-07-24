import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  MapPin, 
  Trash2, 
  Edit3, 
  IndianRupee, 
  UserMinus,
  CheckCircle,
  XCircle,
  TrendingDown,
  TrendingUp,
  ArrowRightLeft,
  ChevronDown,
  Settings,
  Filter,
  MessageSquare,
  Info,
  Printer,
  FileSpreadsheet,
  MoreVertical
} from 'lucide-react';
import { Party, PartyType, Transaction, SalesInvoice } from '../types';
import AddPartyModal from './AddPartyModal';

interface PartiesViewProps {
  parties: Party[];
  transactions: Transaction[];
  invoices: SalesInvoice[];
  onAddParty: (party: Omit<Party, 'id' | 'createdAt'>) => Promise<boolean>;
  onUpdateParty: (id: string, party: Partial<Party>) => Promise<boolean>;
  onDeleteParty: (id: string) => Promise<boolean>;
  onRecordPayment: (paymentData: { partyId: string; amount: number; description: string }) => Promise<boolean>;
  onSelectTab: (tab: string) => void;
}

export default function PartiesView({
  parties,
  transactions,
  invoices,
  onAddParty,
  onUpdateParty,
  onDeleteParty,
  onRecordPayment,
  onSelectTab
}: PartiesViewProps) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'customer' | 'vendor'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedParty, setSelectedParty] = useState<Party | null>(null);

  // Modal states
  const [editingPartyId, setEditingPartyId] = useState<string | null>(null);
  const [editingPartyData, setEditingPartyData] = useState<Party | null>(null);

  // Payment states
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentDesc, setPaymentDesc] = useState('');

  const filteredParties = parties.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.phone.includes(search) || 
                          p.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterType === 'all' || p.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleAdd = () => {
    setEditingPartyId(null);
    setEditingPartyData(null);
    setShowAddModal(true);
  };

  const handleSaveParty = async (partyData: Omit<Party, 'id' | 'createdAt'>) => {
    let success = false;
    if (editingPartyId) {
      success = await onUpdateParty(editingPartyId, partyData);
    } else {
      success = await onAddParty(partyData);
    }
    return success;
  };

  const handleEdit = (party: Party) => {
    setEditingPartyId(party.id);
    setEditingPartyData(party);
    setShowAddModal(true);
  };

  const handlePayClick = (party: Party) => {
    setSelectedParty(party);
    setPaymentAmount('');
    setPaymentDesc(party.type === 'customer' ? 'Cash received from customer' : 'Payment made to supplier');
    setShowPayModal(true);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedParty || !paymentAmount) return;

    const success = await onRecordPayment({
      partyId: selectedParty.id,
      amount: Number(paymentAmount),
      description: paymentDesc || `Payment received/made`
    });

    if (success) {
      setShowPayModal(false);
      setSelectedParty(null);
    }
  };

  const partyTransactions = selectedParty 
    ? invoices.filter(i => i.partyId === selectedParty.id).map(i => ({
        id: i.id,
        type: 'Sale',
        number: i.invoiceNumber,
        date: new Date(i.date).toLocaleDateString('en-GB'),
        total: i.total,
        balance: i.total - i.paidAmount
      }))
    : [];

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.2))] -mx-4 -mt-4 md:-mx-8 md:-mt-8 bg-slate-50" id="parties-view-container">
      {/* Top Action Bar (Matched to requested UI) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-3 border-b border-slate-200 shrink-0">
        <div className="flex items-center flex-1 ml-2">
           <Search className="w-4 h-4 text-slate-400 mr-3" />
           <input 
             type="text" 
             placeholder="Search Transactions" 
             className="border-none outline-none text-sm w-full max-w-md text-slate-700 placeholder-slate-400 bg-transparent" 
           />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button 
            onClick={() => onSelectTab('sales')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-full text-[13px] font-bold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button 
            onClick={() => onSelectTab('purchase')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full text-[13px] font-bold transition-all cursor-pointer"
          >
             <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full transition-all cursor-pointer">
             <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
             <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Second Bar (Title & Add Party) */}
      <div className="flex items-center justify-between bg-white px-4 py-2 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-1 cursor-pointer">
          <h2 className="text-[15px] font-bold text-slate-800">Parties</h2>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-[13px] font-bold transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Party
          </button>
          <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-full cursor-pointer">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split Layout: List and Details */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Side: Party List */}
        <div className="w-1/3 min-w-[280px] max-w-[350px] bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
          <div className="p-3 border-b border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2 text-slate-400" />
              <input
                type="text"
                placeholder="Search Party Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-[13px] bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 tracking-wider">
            <div 
              className="flex items-center gap-1 cursor-pointer hover:text-slate-800 uppercase"
              onClick={() => setFilterType(filterType === 'all' ? 'customer' : filterType === 'customer' ? 'vendor' : 'all')}
            >
              Party Name <Filter className="w-3 h-3 text-red-500" />
            </div>
            <div className="flex items-center gap-1 cursor-pointer uppercase">
              Amount
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {filteredParties.map((party) => (
              <div 
                key={party.id}
                onClick={() => setSelectedParty(party)}
                className={`flex items-center justify-between px-4 py-3 cursor-pointer border-b border-slate-50 ${selectedParty?.id === party.id ? 'bg-blue-50/40' : 'hover:bg-slate-50'}`}
              >
                <div className="text-[13px] font-semibold text-slate-800">{party.name}</div>
                <div className={`text-[13px] font-bold ${party.balance > 0 ? 'text-teal-500' : party.balance < 0 ? 'text-rose-500' : 'text-slate-600'}`}>
                  {party.balance > 0 ? '₹' : party.balance < 0 ? '-₹' : '₹'}
                  {Math.abs(party.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Party Details & Transactions */}
        <div className="flex-1 flex flex-col bg-white h-full overflow-hidden">
          {selectedParty ? (
            <>
              {/* Header */}
              <div className="bg-white px-6 pt-5 pb-3 border-b border-slate-200 shrink-0">
                <div className="flex items-center gap-2 mb-6">
                  <h2 className="text-[13px] font-bold text-slate-800 uppercase tracking-wide">{selectedParty.name}</h2>
                  <button onClick={() => handleEdit(selectedParty)} className="text-blue-500 hover:bg-blue-50 p-1 rounded transition-colors cursor-pointer">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
                
                {/* Transactions Tab */}
                <div className="flex items-center gap-6">
                   <button className="text-[13px] font-semibold text-blue-600 border-b-2 border-blue-600 pb-2 relative top-[1px]">
                     Transactions
                   </button>
                </div>
              </div>

              {/* Transactions Table Area */}
              <div className="flex-1 overflow-auto bg-white mt-2">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-white border-b border-slate-100 text-[11px] text-slate-400 font-semibold sticky top-0 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Type <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold">Number <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold">Date <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold text-right">Total <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold text-right">Balance/ Unused <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold">Due Date <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 font-semibold">Status <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                      <th className="px-6 py-3 w-10"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {partyTransactions.length > 0 ? partyTransactions.map(tx => (
                      <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-700">{tx.type}</td>
                        <td className="px-6 py-4">{tx.number}</td>
                        <td className="px-6 py-4">{tx.date}</td>
                        <td className="px-6 py-4 text-right">₹ {tx.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                        <td className="px-6 py-4 text-right">₹ {tx.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                        <td className="px-6 py-4"></td>
                        <td className="px-6 py-4 font-semibold text-green-500">Paid</td>
                        <td className="px-6 py-4 text-right"><MoreVertical className="w-4 h-4 text-slate-400 inline cursor-pointer" /></td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="text-center py-16 text-slate-400 bg-slate-50/50">
                          <Users className="w-10 h-10 stroke-1 mx-auto mb-2 text-slate-300" />
                          <p>No transactions found for this party</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50/50">
              <Users className="w-12 h-12 stroke-1 mb-3 text-slate-300" />
              <p className="text-sm">Select a party to view their details</p>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Party Drawer Dialog */}
      {showAddModal && (
        <AddPartyModal 
          isOpen={showAddModal} 
          onClose={() => setShowAddModal(false)} 
          onSave={handleSaveParty} 
          initialData={editingPartyData} 
        />
      )}

      {/* Record Custom Payment Dialog */}
      {showPayModal && selectedParty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800 text-base">Record Account Transaction</h3>
                <p className="text-xs text-slate-500 mt-0.5">{selectedParty.name}</p>
              </div>
              <button 
                onClick={() => setShowPayModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="p-6 space-y-4">
              <div className="bg-teal-50/50 p-4 rounded-2xl border border-teal-100 flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-500">Current Balance Ledger:</span>
                  <span className="block text-sm font-bold text-slate-700 mt-0.5">
                    {selectedParty.balance > 0 ? `Receivable (Owed to Us): ₹${selectedParty.balance}` : 
                     selectedParty.balance < 0 ? `Payable (We Owe Supplier): ₹${Math.abs(selectedParty.balance)}` : 
                     'Fully Settled (₹0.00)'}
                  </span>
                </div>
                <ArrowRightLeft className="w-5 h-5 text-teal-600 opacity-60" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Payment Amount (₹) *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 text-sm font-semibold">₹</span>
                  <input
                    type="number"
                    required
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Transaction Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cash received or bank wire transfer"
                  value={paymentDesc}
                  onChange={(e) => setPaymentDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl outline-none text-sm transition-all"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1"
                >
                  <IndianRupee className="w-4 h-4" />
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
