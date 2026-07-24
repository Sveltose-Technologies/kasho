import React, { useState } from 'react';
import { Search, Plus, MoreVertical, ChevronDown, Printer, FileSpreadsheet, FileText } from 'lucide-react';

const transactionTypes = [
  'All Transaction', 'Sale', 'Purchase', 'Payment-In', 'Payment-Out',
  'Credit Note', 'Debit Note', 'Sale Order', 'Purchase Order', 'Estimate',
  'Proforma Invoice', 'Delivery Challan', 'Expense', 'Party to Party [Received]',
  'Party to Party [Paid]', 'Manufacture', 'Sale FA', 'Purchase FA',
  'Sale[Cancelled]', 'Journal Entry', 'Purchase (Job work)'
];

export default function CreditNoteView() {
  const [showGodownDropdown, setShowGodownDropdown] = useState(false);
  const [selectedGodown, setSelectedGodown] = useState('All Godown');

  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [startDate, setStartDate] = useState('2026-07-01');
  const [endDate, setEndDate] = useState('2026-07-31');

  const [showTransactionDropdown, setShowTransactionDropdown] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState('Credit Note');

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

      {/* 2. Top Filter Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
            This Month <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowDateDropdown(!showDateDropdown)}
              className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span className="text-slate-400">Between</span>
              <span className="font-medium">{new Date(startDate).toLocaleDateString('en-GB')}</span>
              <span className="text-slate-400">To</span>
              <span className="font-medium">{new Date(endDate).toLocaleDateString('en-GB')}</span>
            </button>

            {showDateDropdown && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowDateDropdown(false)}
                />
                <div className="absolute top-full mt-1 left-0 bg-white border border-slate-200 shadow-xl rounded-lg p-4 z-50 flex flex-col gap-4 w-64">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Start Date</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">End Date</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                    />
                  </div>
                  <button
                    onClick={() => setShowDateDropdown(false)}
                    className="w-full bg-blue-500 text-white px-3 py-2 rounded-md text-xs font-bold hover:bg-blue-600 transition-colors mt-1"
                  >
                    Apply Dates
                  </button>
                </div>
              </>
            )}
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 font-medium">
            ALL FIRMS <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 font-medium">
            ALL USERS <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowGodownDropdown(!showGodownDropdown)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {selectedGodown} <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showGodownDropdown && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowGodownDropdown(false)}
                />
                <div className="absolute top-full mt-1 left-0 bg-white border border-slate-200 shadow-xl rounded-md w-40 z-50 overflow-hidden">
                  <button
                    onClick={() => { setSelectedGodown('All Godown'); setShowGodownDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ₹{
                      selectedGodown === 'All Godown' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    All Godown
                  </button>
                  <button
                    onClick={() => { setSelectedGodown('Main Godown'); setShowGodownDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ₹{
                      selectedGodown === 'Main Godown' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Main Godown
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <button className="flex flex-col items-center gap-1 hover:text-green-600 transition-colors">
            <FileSpreadsheet className="w-4 h-4" /> Excel Report
          </button>
          <button className="flex flex-col items-center gap-1 hover:text-blue-600 transition-colors">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      {/* 3. Secondary Filter Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <button
              onClick={() => setShowTransactionDropdown(!showTransactionDropdown)}
              className="flex items-center justify-between w-48 bg-white px-3 py-1.5 rounded border border-slate-300 text-xs text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="truncate pr-2">{selectedTransaction}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {showTransactionDropdown && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowTransactionDropdown(false)}
                />
                <div className="absolute top-full mt-1 left-0 bg-white border border-slate-200 shadow-xl rounded-md w-56 z-50 max-h-[300px] overflow-y-auto">
                  {transactionTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => { setSelectedTransaction(type); setShowTransactionDropdown(false); }}
                      className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ₹{
                        selectedTransaction === type ? 'bg-blue-500 text-white font-semibold' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="relative flex-1 md:w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded outline-none text-xs text-slate-600"
            />
          </div>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 shrink-0 mt-3 md:mt-0">
          <Plus className="w-3.5 h-3.5" /> Add Credit Note
        </button>
      </div>

      {/* 4. Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-b border-slate-200">
          <thead>
            <tr className="bg-white text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-2.5 px-4 font-normal flex items-center gap-1 border-r border-slate-100">
                DATE <ChevronDown className="w-3 h-3 text-slate-300" />
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">REF NO. <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">PARTY NAME <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">CATEGORY NAME <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">TYPE <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">TOTAL <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                <div className="flex items-center gap-1">RECEIVED/PAID <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
              <th className="py-2.5 px-4 font-normal border-r border-slate-100">
                BALANCE
              </th>
              <th className="py-2.5 px-4 font-normal">
                <div className="flex items-center gap-1">PRINT / SHA... <ChevronDown className="w-3 h-3 text-slate-300" /></div>
              </th>
            </tr>
          </thead>
        </table>
      </div>

      {/* 5. Empty State */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white min-h-[300px]">
        <div className="relative mb-4">
          <FileText className="w-12 h-12 text-slate-200 absolute -left-4 -top-2 transform -rotate-12" strokeWidth={1} />
          <FileText className="w-12 h-12 text-slate-300 relative z-10" strokeWidth={1.5} />
          <div className="absolute bottom-2 right-1 w-4 h-1 bg-blue-400 z-20 rounded-full"></div>
        </div>
        <p className="text-slate-500 text-sm font-medium mb-1">No data is available for Credit Note.</p>
        <p className="text-slate-400 text-xs">Please try again after making relevant changes.</p>
      </div>

      {/* 6. Footer Totals */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-white text-xs">
        <div className="text-slate-600">
          Total Amount: <span className="text-blue-500">₹ 0.00</span>
        </div>
        <div className="text-slate-600">
          Balance: <span className="text-slate-800 font-medium">₹ 0.00</span>
        </div>
      </div>
    </div>
  );
}
