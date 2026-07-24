import React, { useState } from 'react';
import SaleReport from './reports/SaleReport';
import PurchaseReport from './reports/PurchaseReport';
import DayBookReport from './reports/DayBookReport';
import AllTransactionsReport from './reports/AllTransactionsReport';

export default function ReportsView() {
  const [activeReport, setActiveReport] = useState<string>('sale');

  const reportCategories = [
    {
      title: 'Transaction report',
      reports: [
        { id: 'sale', label: 'Sale' },
        { id: 'purchase', label: 'Purchase' },
        { id: 'day-book', label: 'Day book' },
        { id: 'all-transactions', label: 'All Transactions' },
        { id: 'profit-and-loss', label: 'Profit And Loss' },
        { id: 'bill-wise-profit', label: 'Bill Wise Profit', hasPremiumIcon: true },
        { id: 'cash-flow', label: 'Cash flow' },
        { id: 'trial-balance', label: 'Trial Balance Report', hasPremiumIcon: true },
        { id: 'balance-sheet', label: 'Balance Sheet', hasPremiumIcon: true }
      ]
    },
    {
      title: 'Party report',
      reports: [
        { id: 'party-statement', label: 'Party Statement' },
        { id: 'party-wise-profit', label: 'Party wise Profit & Loss', hasPremiumIcon: true },
        { id: 'all-parties', label: 'All parties' },
        { id: 'party-report-by-item', label: 'Party Report By Item' },
        { id: 'sale-purchase-by-party', label: 'Sale Purchase By Party' },
        { id: 'sale-purchase-by-group', label: 'Sale Purchase By Party Group' }
      ]
    },
    {
      title: 'GST reports',
      reports: [
        { id: 'gstr-1', label: 'GSTR 1' },
        { id: 'gstr-2', label: 'GSTR 2' },
        { id: 'gstr-3b', label: 'GSTR 3 B' },
        { id: 'gstr-9', label: 'GSTR 9' },
        { id: 'sale-summary-hsn', label: 'Sale Summary By HSN' },
        { id: 'sac-report', label: 'SAC Report' }
      ]
    }
  ];

  return (
    <div className="flex h-full bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
      {/* Secondary Sidebar for Reports Navigation */}
      <div className="w-64 border-r border-slate-200 bg-white overflow-y-auto hidden md:block">
        {reportCategories.map((category, idx) => (
          <div key={idx} className="mb-2">
            <div className="px-4 py-2 text-xs font-semibold text-teal-600 bg-teal-50/50 uppercase tracking-wider">
              {category.title}
            </div>
            <ul className="flex flex-col py-1">
              {category.reports.map((report) => (
                <li key={report.id}>
                  <button
                    onClick={() => setActiveReport(report.id)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                      activeReport === report.id
                        ? 'bg-slate-100 text-slate-900 border-l-4 border-slate-400 font-medium'
                        : 'text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'
                    }`}
                  >
                    <span>{report.label}</span>
                    {report.hasPremiumIcon && (
                      <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center text-[8px] text-blue-600 font-bold border border-blue-200">
                        P
                      </div>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Main Report Area */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        {activeReport === 'sale' && <SaleReport />}
        {activeReport === 'purchase' && <PurchaseReport />}
        {activeReport === 'day-book' && <DayBookReport />}
        {activeReport === 'all-transactions' && <AllTransactionsReport />}
        
        {/* Placeholder for unimplemented reports */}
        {!['sale', 'purchase', 'day-book', 'all-transactions'].includes(activeReport) && (
          <div className="flex items-center justify-center h-full text-slate-400">
            <p>This report is not yet implemented.</p>
          </div>
        )}
      </div>
    </div>
  );
}
