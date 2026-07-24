import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AddLoanAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddLoanAccountModal({ isOpen, onClose }: AddLoanAccountModalProps) {
  const [accountName, setAccountName] = useState('');
  const [lenderBank, setLenderBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [description, setDescription] = useState('');
  const [currentBalance, setCurrentBalance] = useState('');
  const [balanceAsOf, setBalanceAsOf] = useState(new Date().toISOString().split('T')[0]);
  
  const [loanReceivedIn, setLoanReceivedIn] = useState('Cash');
  const [isReceivedInDropdownOpen, setIsReceivedInDropdownOpen] = useState(false);
  
  const [interestRate, setInterestRate] = useState('');
  const [termDuration, setTermDuration] = useState('');
  const [processingFee, setProcessingFee] = useState('');
  const [processingFeePaidFrom, setProcessingFeePaidFrom] = useState('Cash');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white shrink-0">
          <h2 className="text-lg font-bold text-slate-800">Add Loan Account</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 rounded-full p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-2 space-y-4 flex-1 overflow-y-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Account Name */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Account Name <span className="text-red-500">*</span></legend>
                <input 
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                  placeholder="My Bank"
                />
              </fieldset>
            </div>

            {/* Lender Bank */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Lender Bank</legend>
                <input 
                  type="text"
                  value={lenderBank}
                  onChange={(e) => setLenderBank(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                  placeholder="Lender Bank"
                />
              </fieldset>
            </div>

            {/* Account Number */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Account Number</legend>
                <input 
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                  placeholder="9438285352"
                />
              </fieldset>
            </div>

            {/* Description */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Description</legend>
                <input 
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                  placeholder="Description"
                />
              </fieldset>
            </div>

            {/* Current Balance */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Current Balance <span className="text-red-500">*</span></legend>
                <input 
                  type="number"
                  value={currentBalance}
                  onChange={(e) => setCurrentBalance(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                  placeholder="50000"
                />
              </fieldset>
            </div>

            {/* Balance as of */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Balance as of</legend>
                <input 
                  type="date"
                  value={balanceAsOf}
                  onChange={(e) => setBalanceAsOf(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent"
                />
              </fieldset>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {/* Loan Received In */}
            <div className="relative pt-1.5">
              <fieldset className={`group border rounded-md px-3 pb-1.5 pt-1 ${isReceivedInDropdownOpen ? 'border-blue-500' : 'border-blue-500'} cursor-pointer`} onClick={() => setIsReceivedInDropdownOpen(!isReceivedInDropdownOpen)}>
                <legend className="text-[11px] text-blue-500 px-1">Loan received In</legend>
                <div className="w-full outline-none text-sm text-slate-700 bg-transparent flex justify-between items-center">
                  <span>{loanReceivedIn}</span>
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </fieldset>
              
              {isReceivedInDropdownOpen && (
                <div className="absolute top-full left-0 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg z-10">
                  <div className="p-2 hover:bg-slate-50 cursor-pointer text-sm bg-slate-100" onClick={() => { setLoanReceivedIn('Cash'); setIsReceivedInDropdownOpen(false); }}>Cash</div>
                  <div className="p-2 hover:bg-slate-50 cursor-pointer text-sm" onClick={() => { setLoanReceivedIn('My Bank'); setIsReceivedInDropdownOpen(false); }}>My Bank</div>
                  <div className="p-2 text-blue-500 font-medium text-sm cursor-pointer hover:bg-slate-50 border-t border-slate-100" onClick={() => { setIsReceivedInDropdownOpen(false); }}>ADD NEW BANK ACCOUNT?</div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {/* Interest Rate */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500 flex items-center">
                <input 
                  type="text"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent flex-1"
                  placeholder="Interest Rate"
                />
                <span className="text-sm text-slate-500 ml-2">% per annum</span>
              </fieldset>
            </div>

            {/* Term Duration */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <input 
                  type="text"
                  value={termDuration}
                  onChange={(e) => setTermDuration(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent mt-2"
                  placeholder="Term Duration(in Months)"
                />
              </fieldset>
            </div>

            {/* Processing Fee */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <input 
                  type="text"
                  value={processingFee}
                  onChange={(e) => setProcessingFee(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent mt-2"
                  placeholder="Processing Fee"
                />
              </fieldset>
            </div>

            {/* Processing Fee Paid from */}
            <div className="relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1">Processing Fee Paid from</legend>
                <select 
                  value={processingFeePaidFrom}
                  onChange={(e) => setProcessingFeePaidFrom(e.target.value)}
                  className="w-full outline-none text-sm text-slate-700 bg-transparent appearance-none"
                >
                  <option value="Cash">Cash</option>
                  <option value="My Bank">My Bank</option>
                </select>
                <svg className="w-4 h-4 text-slate-500 absolute right-3 top-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </fieldset>
            </div>
          </div>
          
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 bg-white shrink-0">
          <button 
            onClick={onClose}
            className="px-8 py-2 text-[14px] font-bold text-white bg-blue-500 hover:bg-blue-600 rounded-md transition-colors shadow-sm"
          >
            SAVE
          </button>
        </div>

      </div>
    </div>
  );
}
