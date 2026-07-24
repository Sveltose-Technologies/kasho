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
  AlertTriangle
} from 'lucide-react';

interface GenericSalesViewProps {
  title: string;
  itemType: string;
  isSaleInvoice?: boolean; // To differentiate Sale Invoices layout if needed
}

export default function GenericSalesView({ title, itemType, isSaleInvoice = false }: GenericSalesViewProps) {
  // Empty state based on the type
  const isEstimate = title.includes('Estimate');
  const isProforma = title.includes('Proforma');
  const isPaymentIn = title.includes('Payment-In');

  // Summary card text
  let summaryTitle = 'Total Amount';
  let summaryMainVal = '₹ 0';
  let summaryBottomText = 'Received: ₹ 0';
  let hasVsLastMonth = false;

  if (isEstimate || isProforma) {
    summaryTitle = 'Total Quotations';
    summaryMainVal = '₹ 0.00';
    summaryBottomText = 'Converted: ₹ 0.00   Open: ₹ 0.00';
    hasVsLastMonth = true;
  } else if (isSaleInvoice) {
    summaryTitle = 'Total Sales Amount';
    summaryMainVal = '₹ 0';
    summaryBottomText = 'Received: ₹ 0   Balance: ₹ 0';
  }

  const addButtonText = `+ Add ${itemType}`;

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 overflow-hidden text-sm">
      {/* 1. Header Area */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
        <div className="flex items-center gap-2 cursor-pointer group">
          <h2 className="text-[17px] font-semibold text-slate-800">{title}</h2>
          <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-slate-800" />
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors">
            {addButtonText}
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
            {isSaleInvoice ? 'Custom' : 'This Month'}
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        <button className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-blue-500" />
          {isSaleInvoice ? '01/06/2026 To 30/06/2026' : '01/07/2026 To 31/07/2026'}
        </button>

        <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
          All Firms
          <ChevronDown className="w-3.5 h-3.5" />
        </button>

        <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
          All Users
          <ChevronDown className="w-3.5 h-3.5" />
        </button>

        {!isPaymentIn && (
          <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
            All Godown
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 3. Summary Cards */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="bg-purple-50/30 border border-purple-100 rounded-xl p-4 w-full md:w-80">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs text-slate-500">{summaryTitle}</span>
            {hasVsLastMonth && (
              <span className="text-[10px] text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-100 flex items-center gap-1">
                0% ↗
                <span className="text-slate-300 ml-1">vs last month</span>
              </span>
            )}
          </div>
          <div className="text-xl font-bold text-slate-800 mb-3">
            {summaryMainVal}
          </div>
          <div className="text-xs text-slate-500">
            {summaryBottomText}
          </div>
        </div>
      </div>

      {/* 4. Transactions List / Empty State */}
      <div className="bg-white">
        {isSaleInvoice ? (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-800">Transactions</h3>
              <div className="flex items-center gap-3 text-slate-400">
                <Search className="w-4 h-4 hover:text-slate-600 cursor-pointer" />
                <BarChart2 className="w-4 h-4 hover:text-slate-600 cursor-pointer" />
                <FileSpreadsheet className="w-4 h-4 hover:text-green-600 cursor-pointer text-green-500" />
                <Printer className="w-4 h-4 hover:text-slate-600 cursor-pointer" />
              </div>
            </div>
            
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Date <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Invoice no <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Party Name <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Transaction <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Payment T... <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Amount <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Balance <span className="text-slate-300">Y</span></th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
            </table>

            <div className="flex flex-col items-center justify-center py-20">
              <AlertTriangle className="w-8 h-8 text-red-400 mb-3 stroke-1" />
              <h4 className="text-sm font-semibold text-slate-800">No Transaction Found</h4>
              <p className="text-xs text-slate-400 mt-1">We could not find any transactions.</p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="w-24 h-24 mb-4 relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full opacity-50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-blue-400 text-white p-3 rounded-lg shadow-sm">
                  <div className="w-8 h-2 bg-white/40 rounded-full mb-1"></div>
                  <div className="w-12 h-2 bg-white/80 rounded-full mb-2"></div>
                  <div className="w-6 h-2 bg-white/40 rounded-full mb-1"></div>
                  <div className="w-10 h-2 bg-white/80 rounded-full"></div>
                </div>
              </div>
            </div>
            <h4 className="text-[15px] font-semibold text-slate-800">No Transactions to show</h4>
            <p className="text-xs text-slate-400 mt-1 mb-6">You haven't added any transactions yet</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-sm transition-colors">
              {addButtonText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
