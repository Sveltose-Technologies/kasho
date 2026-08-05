import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  Plus,
  Trash2,
  IndianRupee,
  Calendar,
  User,
  CheckCircle,
  AlertTriangle,
  Printer,
  ArrowLeft,
  XCircle,
  FileSpreadsheet,
  Percent,
  ChevronDown,
  Settings,
  BarChart2
} from 'lucide-react';
import { SalesInvoice, Party, Item, SalesInvoiceItem } from '../types';
import AddSaleTabsContainer from './AddSaleTabsContainer';

interface SalesViewProps {
  invoices: SalesInvoice[];
  parties: Party[];
  items: Item[];
  onCreateInvoice: (invoiceData: {
    partyId: string;
    items: { itemId: string; name: string; quantity: number; unitPrice: number; discount: number; total: number }[];
    discount: number;
    tax: number;
    paidAmount: number;
    notes?: string;
  }) => Promise<boolean>;
  selectedInvoice: SalesInvoice | null;
  onSelectInvoice: (invoice: SalesInvoice | null) => void;
  onAddParty: (party: Omit<Party, 'id' | 'createdAt' | 'balance'>) => Promise<boolean>;
}

export default function SalesView({
  invoices,
  parties,
  items,
  onCreateInvoice,
  selectedInvoice,
  onSelectInvoice,
  onAddParty
}: SalesViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'unpaid' | 'partial'>('all');
  
  const today = new Date();
  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const currentMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];
  
  const [startDate, setStartDate] = useState(currentMonthStart);
  const [endDate, setEndDate] = useState(currentMonthEnd);
  const [partyFilter, setPartyFilter] = useState('all');
  
  const [showCreator, setShowCreator] = useState(false);

  // Invoice Builder state
  const [partyId, setPartyId] = useState('');
  const [invoiceRows, setInvoiceRows] = useState<{
    itemId: string;
    quantity: number;
    unitPrice: number;
    discount: number; // item discount %
  }[]>([{ itemId: '', quantity: 1, unitPrice: 0, discount: 0 }]);

  const [discount, setDiscount] = useState('0'); // Flat discount
  const [tax, setTax] = useState('8.25'); // Tax percentage
  const [paidAmount, setPaidAmount] = useState('0');
  const [notes, setNotes] = useState('');

  // Filter parties to only show customers
  const customers = parties.filter(p => p.type === 'customer');

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.partyName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    const matchesParty = partyFilter === 'all' || inv.partyId === partyFilter;
    
    // Convert dates to timestamps for reliable comparison
    const invTime = new Date(inv.date).getTime();
    const startTime = new Date(startDate).getTime();
    
    // Add 1 day to end date to make it inclusive up to midnight
    const end = new Date(endDate);
    end.setDate(end.getDate() + 1);
    const endTime = end.getTime();
    
    const matchesDate = invTime >= startTime && invTime < endTime;
    
    return matchesSearch && matchesStatus && matchesParty && matchesDate;
  });

  const handleAddRow = () => {
    setInvoiceRows([...invoiceRows, { itemId: '', quantity: 1, unitPrice: 0, discount: 0 }]);
  };

  const handleRemoveRow = (index: number) => {
    if (invoiceRows.length === 1) return;
    const newRows = [...invoiceRows];
    newRows.splice(index, 1);
    setInvoiceRows(newRows);
  };

  const handleRowChange = (index: number, field: string, value: any) => {
    const newRows = [...invoiceRows];
    const row = newRows[index];

    if (field === 'itemId') {
      const selectedItem = items.find(i => i.id === value);
      row.itemId = value;
      row.unitPrice = selectedItem ? selectedItem.salePrice : 0;
    } else {
      (row as any)[field] = value;
    }

    setInvoiceRows(newRows);
  };

  // Calculations for POS builder
  const calculateInvoiceSubtotal = () => {
    return invoiceRows.reduce((sum, row) => {
      const item = items.find(i => i.id === row.itemId);
      if (!item) return sum;
      const basePrice = row.unitPrice * row.quantity;
      const rowDiscount = basePrice * (row.discount / 100);
      return sum + (basePrice - rowDiscount);
    }, 0);
  };

  const subtotal = calculateInvoiceSubtotal();
  const flatDiscount = Number(discount) || 0;
  const taxRate = Number(tax) || 0;
  const taxAmount = (subtotal - flatDiscount) * (taxRate / 100);
  const total = Math.max(0, subtotal - flatDiscount + taxAmount);
  const unpaidBalance = Math.max(0, total - (Number(paidAmount) || 0));

  const totalSalesAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalReceived = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
  const totalBalance = totalSalesAmount - totalReceived;

  const resetCreator = () => {
    setPartyId('');
    setInvoiceRows([{ itemId: '', quantity: 1, unitPrice: 0, discount: 0 }]);
    setDiscount('0');
    setTax('8.25');
    setPaidAmount('0');
    setNotes('');
  };

  const handleSaveInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partyId) {
      alert('Please select a customer for this transaction.');
      return;
    }

    const validRows = invoiceRows.filter(r => r.itemId !== '');
    if (validRows.length === 0) {
      alert('Please add at least one inventory item to build the invoice.');
      return;
    }

    const payloadItems = validRows.map(row => {
      const selectedItem = items.find(i => i.id === row.itemId)!;
      const baseTotal = row.unitPrice * row.quantity;
      const rowDiscount = baseTotal * (row.discount / 100);
      return {
        itemId: row.itemId,
        name: selectedItem.name,
        quantity: row.quantity,
        unitPrice: row.unitPrice,
        discount: row.discount,
        total: parseFloat((baseTotal - rowDiscount).toFixed(2))
      };
    });

    const success = await onCreateInvoice({
      partyId,
      items: payloadItems,
      discount: flatDiscount,
      tax: taxRate,
      paidAmount: Number(paidAmount) || 0,
      notes: notes.trim()
    });

    if (success) {
      resetCreator();
      setShowCreator(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="sales-billing-container">
      {!showCreator && !selectedInvoice ? (
        <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 overflow-hidden text-sm">
          {/* 1. Header Area */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
            <div className="flex items-center gap-2 cursor-pointer group">
              <h2 className="text-[17px] font-semibold text-slate-800">Sale Invoices</h2>
              <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-slate-800" />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCreator(true)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors"
                id="create-sales-invoice-btn"
              >
                + Add Sale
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
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-2 py-1 rounded-md border border-slate-200">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
              <div className="flex items-center gap-1 text-xs">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-transparent outline-none text-slate-700"
                />
                <span className="text-slate-400">To</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-transparent outline-none text-slate-700"
                />
              </div>
            </div>

            <select 
              value={partyFilter}
              onChange={(e) => setPartyFilter(e.target.value)}
              className="bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600 outline-none cursor-pointer"
            >
              <option value="all">All Users (Parties)</option>
              {customers.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            
            <button className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 text-xs text-slate-600">
              All Godown
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3. Summary Cards */}
          <div className="px-4 py-4 border-b border-slate-100">
            <div className="bg-purple-50/30 border border-purple-100 rounded-xl p-4 w-full md:w-80">
              <div className="text-xs text-slate-500 mb-2">Total Sales Amount</div>
              <div className="text-xl font-bold text-slate-800 mb-3">
                ₹{totalSalesAmount.toFixed(2)}
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-4">
                <span>Received: ₹{totalReceived.toFixed(2)}</span>
                <span>Balance: ₹{totalBalance.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* 4. Transactions List */}
          <div className="bg-white">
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
                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-50">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Invoice no</th>
                  <th className="py-3 px-4">Party Name</th>
                  <th className="py-3 px-4 text-center">Payment T...</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Balance</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInvoices.length > 0 ? (
                  filteredInvoices.map((inv) => {
                    const balance = inv.total - inv.paidAmount;
                    return (
                      <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {new Date(inv.date).toLocaleDateString('en-GB')}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold text-slate-800">{inv.invoiceNumber}</td>
                        <td className="py-3 px-4 text-xs font-medium text-slate-800">{inv.partyName}</td>
                        <td className="py-3 px-4 text-xs text-center text-slate-500">
                          {inv.status === 'paid' ? 'Cash' : '-'}
                        </td>
                        <td className="py-3 px-4 text-xs text-right font-medium text-slate-800">₹{inv.total.toFixed(2)}</td>
                        <td className="py-3 px-4 text-xs text-right text-slate-600">₹{balance.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => onSelectInvoice(inv)}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-700 px-2 py-1 rounded transition-colors"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <AlertTriangle className="w-8 h-8 text-red-400 mb-3 stroke-1" />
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
      ) : showCreator ? (
        <AddSaleTabsContainer
          onClose={() => setShowCreator(false)}
          parties={parties}
          items={items}
          onCreateInvoice={onCreateInvoice}
          onAddParty={onAddParty}
        />
      ) : (
        /* BILL INVOICE PREVIEW MODAL & PRINT VIEW */
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden max-w-2xl mx-auto print:border-none print:shadow-none" id="sales-invoice-viewer">
          {/* Controls Bar */}
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between print:hidden">
            <button
              onClick={() => onSelectInvoice(null)}
              className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Invoices
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-600 transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
              <button
                onClick={() => onSelectInvoice(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Formatted Bill Template */}
          {selectedInvoice && (
            <div className="p-8 space-y-6 print:p-0">
              {/* Top Banner */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-6">
                <div>
                  <h1 className="text-xl font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-6 h-6 text-teal-600" />
                    TAX INVOICE
                  </h1>
                  <span className="text-xs text-slate-400 mt-1 block">Live Business Ledger System</span>
                </div>
                <div className="text-right">
                  <h3 className="text-lg font-bold text-slate-800">{selectedInvoice.invoiceNumber}</h3>
                  <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1.5 ${selectedInvoice.status === 'paid' ? 'bg-emerald-100 text-emerald-800' :
                      selectedInvoice.status === 'partial' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                    {selectedInvoice.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Accounts Details */}
              <div className="grid grid-cols-2 gap-8 text-xs md:text-sm">
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wide text-[10px] mb-2">Billed From:</h4>
                  <p className="font-bold text-slate-800">Business Ledger Corporate Inc.</p>
                  <p className="text-slate-500 mt-1 leading-relaxed">
                    100 Commerce Boulevard<br />
                    San Francisco, CA, 94103<br />
                    Email: support@ledgercorp.com
                  </p>
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wide text-[10px] mb-2">Billed To:</h4>
                  <p className="font-bold text-slate-800">{selectedInvoice.partyName}</p>
                  <p className="text-slate-500 mt-1 leading-relaxed">
                    Date Billed: {new Date(selectedInvoice.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}<br />
                    Currency: INR (₹)<br />
                    Ledger: Accounts Customer
                  </p>
                </div>
              </div>

              {/* Items Summary Table */}
              <div className="border border-slate-100 rounded-xl overflow-hidden mt-6">
                <table className="w-full text-left text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      <th className="py-3 px-4">Product Goods</th>
                      <th className="py-3 px-4 text-center">Qty</th>
                      <th className="py-3 px-4 text-right">Unit Price</th>
                      <th className="py-3 px-4 text-right">Disc (%)</th>
                      <th className="py-3 px-4 text-right">Amount Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-slate-700">
                    {selectedInvoice.items.map((it, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{it.name}</td>
                        <td className="py-3.5 px-4 text-center">{it.quantity}</td>
                        <td className="py-3.5 px-4 text-right">₹{it.unitPrice.toFixed(2)}</td>
                        <td className="py-3.5 px-4 text-right">{it.discount > 0 ? `${it.discount}%` : '-'}</td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-800">₹{it.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financials details breakdown */}
              <div className="flex flex-col md:flex-row md:justify-between items-start gap-6 border-t border-slate-100 pt-6">
                <div className="text-xs text-slate-500 flex-1 leading-relaxed max-w-sm">
                  <h4 className="font-bold text-slate-400 uppercase text-[9px] mb-1">Invoice Notes / terms</h4>
                  <p>{selectedInvoice.notes || 'No standard comments or terms of payment listed on this invoice.'}</p>
                </div>

                <div className="w-full md:w-64 space-y-2.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-slate-800">₹{selectedInvoice.subtotal.toFixed(2)}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-rose-600">
                      <span>Discount deduction:</span>
                      <span>-₹{selectedInvoice.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Sales Tax ({selectedInvoice.tax}%):</span>
                    <span className="font-semibold text-slate-800">₹{selectedInvoice.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-2.5 text-sm">
                    <span className="font-bold text-slate-800">Grand Total:</span>
                    <span className="font-black text-teal-600">₹{selectedInvoice.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-100 mt-2 text-emerald-700">
                    <span className="font-semibold">Paid Amount:</span>
                    <span className="font-bold">₹{selectedInvoice.paidAmount.toFixed(2)}</span>
                  </div>
                  {selectedInvoice.total - selectedInvoice.paidAmount > 0 && (
                    <div className="flex justify-between bg-rose-50/50 p-2 rounded-lg border border-rose-100 text-rose-700">
                      <span className="font-semibold">Pending Balance:</span>
                      <span className="font-bold">₹{(selectedInvoice.total - selectedInvoice.paidAmount).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Thank you note */}
              <div className="text-center pt-8 border-t border-slate-100 text-xs text-slate-400 leading-tight">
                <p>Thank you for your business. For ledger enquiries, contact support@ledgercorp.com</p>
                <p className="mt-1">Generated electronically through a secured full-stack business ledger terminal.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
