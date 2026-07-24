import React, { useState } from 'react';
import { Plus, Printer, CreditCard, QrCode, Search, MoreVertical, Filter, ChevronDown, Calendar } from 'lucide-react';

interface BankAccount {
  id: string;
  displayName: string;
  bankName: string;
  accountNumber: string;
  openingBalance: number;
  asOfDate: string;
}

export default function BankAccountsView() {
  const [viewState, setViewState] = useState<'onboarding' | 'add' | 'list'>('onboarding');
  const [banks, setBanks] = useState<BankAccount[]>([]);
  
  // Add form state
  const [displayName, setDisplayName] = useState('');
  const [openingBalance, setOpeningBalance] = useState('');
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().split('T')[0]);
  
  // More fields state
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [upiId, setUpiId] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');

  const handleSaveBank = () => {
    if (!displayName) return;
    const newBank: BankAccount = {
      id: Date.now().toString(),
      displayName,
      bankName: bankName || 'SBI', 
      accountNumber: accountNumber || '2049503820', 
      openingBalance: Number(openingBalance) || 0,
      asOfDate
    };
    setBanks([...banks, newBank]);
    setViewState('list');
    setDisplayName('');
    setOpeningBalance('');
    setAccountNumber('');
    setIfscCode('');
    setUpiId('');
    setBankName('');
    setAccountHolderName('');
    setShowMoreFields(false);
  };

  const handleCancelAdd = () => {
    setViewState(banks.length > 0 ? 'list' : 'onboarding');
    setDisplayName('');
    setOpeningBalance('');
    setAccountNumber('');
    setIfscCode('');
    setUpiId('');
    setBankName('');
    setAccountHolderName('');
    setShowMoreFields(false);
  };

  const renderOnboarding = () => (
    <div className="p-8 flex flex-col items-center justify-center max-w-4xl mx-auto mt-10">
      <h3 className="text-xl font-bold text-slate-800 mb-2">Manage Multiple Bank Accounts</h3>
      <p className="text-slate-500 text-sm mb-12">With Vyapar you can manage multiple banks and payment types like UPI, Net Banking and Credit Card</p>
      
      <div className="w-64 h-64 mb-12 flex items-center justify-center relative">
          <div className="text-slate-300 relative z-10 bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18"/>
              <path d="M3 10h18"/>
              <path d="M5 6l7-3 7 3"/>
              <path d="M4 10v11"/>
              <path d="M20 10v11"/>
              <path d="M8 14v3"/>
              <path d="M12 14v3"/>
              <path d="M16 14v3"/>
              <rect x="10" y="14" width="4" height="7" fill="#334155" />
              <path d="M12 6v2" stroke="#ef4444" strokeWidth="2" />
              <path d="M11 7h2" stroke="#ef4444" strokeWidth="2" />
            </svg>
          </div>
          {/* Coins floating */}
          <div className="absolute top-4 left-4 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs text-yellow-700 font-bold shadow-md transform -rotate-12">₹</div>
          <div className="absolute top-10 right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm text-yellow-700 font-bold shadow-md transform rotate-12">₹</div>
          <div className="absolute bottom-10 -left-2 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-[10px] text-yellow-700 font-bold shadow-md transform rotate-45">₹</div>
          <div className="absolute bottom-16 right-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs text-yellow-700 font-bold shadow-md transform -rotate-45">₹</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
        <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
          <div className="bg-blue-50 p-2 rounded-full h-fit">
            <Printer className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Print Bank Details on Invoices</h4>
            <p className="text-xs text-slate-500 mt-1">Print account details on Invoices and get payments via NEFT/RTGS/IMPS.</p>
          </div>
        </div>
        <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
          <div className="bg-blue-50 p-2 rounded-full h-fit">
            <CreditCard className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Unlimited Payment Types</h4>
            <p className="text-xs text-slate-500 mt-1">Record transactions by methods like Banks, UPI, Net Banking and Cards.</p>
          </div>
        </div>
        <div className="border border-slate-200 rounded-xl p-4 flex gap-4 bg-white shadow-sm">
          <div className="bg-blue-50 p-2 rounded-full h-fit">
            <QrCode className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Print UPI QR Code on Invoices</h4>
            <p className="text-xs text-slate-500 mt-1">Print QR code on your Invoices or send payment links to your customers.</p>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setViewState('add')}
        className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full flex items-center gap-2 shadow-md"
      >
        <Plus className="w-4 h-4" /> Add Bank Account
      </button>
    </div>
  );

  const renderAddForm = () => (
    <div className="p-6 h-full flex flex-col bg-white">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Add Bank Account</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div>
          <label className="text-[13px] font-medium text-slate-600 mb-1 block">Account Display Name <span className="text-red-500">*</span></label>
          <input 
            type="text" 
            placeholder="Enter Account Display Name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <div>
          <label className="text-[13px] font-medium text-slate-600 mb-1 block">Opening Balance</label>
          <input 
            type="number" 
            placeholder="Enter Opening Balance"
            value={openingBalance}
            onChange={(e) => setOpeningBalance(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <div>
          <label className="text-[13px] font-medium text-slate-600 mb-1 block">As of Date</label>
          <div className="relative">
            <input 
              type="date" 
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {showMoreFields && (
          <>
            <div>
              <label className="text-[13px] font-medium text-slate-600 mb-1 block">Account Number</label>
              <input 
                type="text" 
                placeholder="Enter Account Number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="text-[13px] font-medium text-slate-600 mb-1 block">IFSC Code</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Enter IFSC"
                  value={ifscCode}
                  onChange={(e) => setIfscCode(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm uppercase"
                />
                <Search className="w-4 h-4 text-blue-500 absolute right-3 top-2.5 cursor-pointer" />
              </div>
            </div>
            <div>
              <label className="text-[13px] font-medium text-slate-600 mb-1 block">UPI ID for QR Code</label>
              <input 
                type="text" 
                placeholder="Enter UPI ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="text-[13px] font-medium text-slate-600 mb-1 block">Bank Name</label>
              <input 
                type="text" 
                placeholder="Enter Bank Name"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="text-[13px] font-medium text-slate-600 mb-1 block">Account Holder Name</label>
              <input 
                type="text" 
                placeholder="Enter Account Holder Name"
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm"
              />
            </div>
          </>
        )}
      </div>

      {!showMoreFields && (
        <button 
          onClick={() => setShowMoreFields(true)}
          className="text-blue-500 font-medium text-sm flex items-center gap-1 mb-6 hover:underline w-fit"
        >
          <Plus className="w-4 h-4" /> Add more fields
        </button>
      )}

      <div className="space-y-4 mb-8">
        <label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" className="mt-1 w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300 rounded" />
          <span className="text-sm text-slate-700">Print offline UPI QR on Invoices (Only UPI, No automatic reconciliation)</span>
        </label>
        <label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" className="mt-1 w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300 rounded" />
          <span className="text-sm text-slate-700">Print Bank Details on Invoices</span>
        </label>
      </div>

      <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 mb-auto">
        <label className="flex items-center gap-2 cursor-pointer mb-2">
          <input type="checkbox" className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300 rounded" />
          <span className="text-sm font-medium text-slate-800">Accept Payments Online</span>
          <span className="px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-sm ml-2">NEW</span>
        </label>
        <div className="flex items-start gap-2 text-slate-500 mt-3">
          <div className="mt-0.5 border border-slate-400 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[10px] font-bold shrink-0">i</div>
          <span className="text-sm">Accept UPI, debit cards, credit cards, and net banking to boost revenue and reconcile incoming payments with invoices directly</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-200 mt-8">
        <button 
          onClick={handleCancelAdd}
          className="px-6 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={handleSaveBank}
          className="px-6 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-full transition-colors shadow-sm"
        >
          Save Details
        </button>
      </div>
    </div>
  );

  const renderList = () => {
    const activeBank = banks[0]; // Just showing the first one for simplicity
    
    return (
      <div className="flex h-full min-h-[500px]">
        {/* Sidebar */}
        <div className="w-64 border-r border-slate-200 flex flex-col bg-slate-50/30">
          <div className="p-3 border-b border-slate-200 bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by Account/Amount" 
                className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-md text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex text-xs font-medium text-slate-500 p-3 border-b border-slate-200 bg-white">
            <div className="flex-1 flex items-center cursor-pointer hover:text-slate-700">Account Name <ChevronDown className="w-3 h-3 ml-1" /></div>
            <div className="w-24 text-right cursor-pointer hover:text-slate-700">Amount</div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {banks.map(bank => (
              <div key={bank.id} className="flex p-3 bg-cyan-50/40 border-l-4 border-blue-500 cursor-pointer">
                <div className="flex-1 text-sm font-medium text-slate-800">{bank.displayName}</div>
                <div className="w-24 text-right text-sm font-medium text-emerald-500">{bank.openingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Content */}
        {activeBank && (
          <div className="flex-1 flex flex-col bg-white">
            {/* Top Detail */}
            <div className="p-6 border-b border-slate-200 flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">{activeBank.displayName}</h3>
                <div className="flex gap-12 text-sm">
                  <div>
                    <span className="text-slate-500 mb-1 block text-xs font-medium">Bank Name</span>
                    <span className="text-slate-800 font-medium">{activeBank.bankName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 mb-1 block text-xs font-medium">Account Number</span>
                    <span className="text-slate-800 font-medium">{activeBank.accountNumber}</span>
                  </div>
                </div>
              </div>
              <button className="px-4 py-1.5 border border-red-500 text-red-500 text-sm font-medium rounded-full hover:bg-red-50 transition-colors flex items-center gap-2">
                Deposit / Withdraw <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            
            {/* Transactions Header */}
            <div className="p-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Transactions</span>
              <Search className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
            </div>
            
            {/* Transactions Table */}
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 font-medium">Type <Filter className="inline w-3 h-3 ml-1 text-slate-400" /></th>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Date <ChevronDown className="inline w-3 h-3 ml-1 text-slate-400" /></th>
                    <th className="px-4 py-3 font-medium text-right">Amount <Filter className="inline w-3 h-3 ml-1 text-slate-400" /></th>
                    <th className="px-4 py-3 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-4 py-3 font-medium text-slate-700 bg-cyan-50/40 group-hover:bg-slate-50">Opening Balance</td>
                    <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50">Opening Balance</td>
                    <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50">{activeBank.asOfDate.split('-').reverse().join('/')}</td>
                    <td className="px-4 py-3 text-right font-medium text-emerald-500 bg-cyan-50/40 group-hover:bg-slate-50">₹ {activeBank.openingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td className="px-4 py-3 bg-cyan-50/40 group-hover:bg-slate-50 text-right"><MoreVertical className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600 inline-block" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white min-h-[calc(100vh-100px)] rounded-md border border-slate-200 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 shrink-0">
        <h2 className="text-lg font-semibold text-slate-800">
          {viewState === 'add' ? 'Add Bank Account' : 'Banks'}
        </h2>
        <div className="flex items-center gap-2">
          {viewState === 'list' && (
            <button 
              onClick={() => setViewState('add')}
              className="flex items-center gap-1 px-4 py-1.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-full shadow-sm mr-2 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Bank
            </button>
          )}
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 rounded-md transition-colors">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
            <Plus className="w-4 h-4" /> Add Purchase
          </button>
        </div>
      </div>
      
      {/* Dynamic Content */}
      <div className="flex-1 overflow-hidden">
        {viewState === 'onboarding' && renderOnboarding()}
        {viewState === 'add' && renderAddForm()}
        {viewState === 'list' && renderList()}
      </div>
    </div>
  );
}
