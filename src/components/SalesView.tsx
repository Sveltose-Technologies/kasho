import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Trash2, 
  DollarSign, 
  Calendar, 
  User, 
  CheckCircle, 
  AlertTriangle, 
  Printer, 
  ArrowLeft,
  XCircle,
  FileSpreadsheet,
  Percent
} from 'lucide-react';
import { SalesInvoice, Party, Item, SalesInvoiceItem } from '../types';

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
}

export default function SalesView({
  invoices,
  parties,
  items,
  onCreateInvoice,
  selectedInvoice,
  onSelectInvoice
}: SalesViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'unpaid' | 'partial'>('all');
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
    return matchesSearch && matchesStatus;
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
        <>
          {/* Main List Filters Header */}
          <div className="flex flex-col md:flex-row gap-4 justify-between bg-white p-5 rounded-2xl shadow-2xs border border-slate-100">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Search invoice number or client name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 rounded-xl text-sm transition-all outline-none"
                id="invoice-search-input"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                {(['all', 'paid', 'unpaid', 'partial'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                      statusFilter === st 
                        ? 'bg-white text-slate-800 shadow-3xs' 
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowCreator(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-all cursor-pointer"
                id="create-sales-invoice-btn"
              >
                <Plus className="w-4 h-4" />
                POS Invoice Creator
              </button>
            </div>
          </div>

          {/* Invoices List */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-3xs overflow-hidden" id="invoices-list-table">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Invoice ID</th>
                    <th className="py-4 px-4">Date Issued</th>
                    <th className="py-4 px-4">Customer Name</th>
                    <th className="py-4 px-4 text-right">Invoice Amount</th>
                    <th className="py-4 px-4 text-right">Amount Paid</th>
                    <th className="py-4 px-4 text-center">Status</th>
                    <th className="py-4 px-6 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs md:text-sm text-slate-700">
                  {filteredInvoices.length > 0 ? (
                    filteredInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-slate-800">{inv.invoiceNumber}</td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-500">
                          {new Date(inv.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-800">{inv.partyName}</td>
                        <td className="py-4 px-4 text-right font-bold text-slate-800">${inv.total.toFixed(2)}</td>
                        <td className="py-4 px-4 text-right text-slate-600">${inv.paidAmount.toFixed(2)}</td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            inv.status === 'paid' ? 'bg-emerald-50 text-emerald-700' :
                            inv.status === 'partial' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {inv.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button
                            onClick={() => onSelectInvoice(inv)}
                            className="text-xs font-bold text-teal-600 hover:text-teal-700 px-3 py-1 bg-teal-50 hover:bg-teal-100 rounded-lg transition-all cursor-pointer"
                          >
                            View Invoice
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400">
                        <FileText className="w-12 h-12 stroke-1 mx-auto text-slate-300 mb-2" />
                        <h3 className="font-semibold text-slate-700">No invoices matching filters</h3>
                        <p className="text-xs text-slate-500 mt-1">Try tweaking your search parameters or start building a new POS bill.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : showCreator ? (
        /* POS INVOICE BILL CREATOR TERMINAL */
        <div className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden max-w-4xl mx-auto" id="pos-billing-terminal">
          <div className="px-6 py-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => { setShowCreator(false); resetCreator(); }}
                className="p-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="font-semibold text-slate-800 text-lg">POS Billing Invoice Terminal</h2>
                <p className="text-xs text-slate-400">Generate instantly, adjust taxes/discounts, update inventory stock</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-teal-500 text-white rounded-full uppercase tracking-wider"> POS LIVE </span>
            </div>
          </div>

          <form onSubmit={handleSaveInvoice} className="p-6 space-y-6">
            {/* Customer Details Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Select Account Customer *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <select
                    required
                    value={partyId}
                    onChange={(e) => setPartyId(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  >
                    <option value="">-- Choose registered customer --</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name} (Ledger bal: ${c.balance})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Billing Transaction Date</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    disabled
                    value={new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    className="w-full pl-9 pr-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Invoicing rows (Products add panel) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Purchase Items Grid</h3>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add item line
                </button>
              </div>

              {invoiceRows.map((row, index) => {
                const itemDetails = items.find(i => i.id === row.itemId);
                const itemTotal = itemDetails 
                  ? parseFloat(((row.unitPrice * row.quantity) * (1 - row.discount / 100)).toFixed(2))
                  : 0;
                
                return (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <div className="md:col-span-4">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Select Product *</label>
                      <select
                        required
                        value={row.itemId}
                        onChange={(e) => handleRowChange(index, 'itemId', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                      >
                        <option value="">-- Choose item --</option>
                        {items.map(i => (
                          <option key={i.id} value={i.id}>
                            {i.name} (Price: ${i.salePrice} | Stock: {i.stock} units)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Quantity *</label>
                      <input
                        type="number"
                        required
                        min="1"
                        max={itemDetails ? itemDetails.stock : undefined}
                        value={row.quantity}
                        onChange={(e) => handleRowChange(index, 'quantity', Math.max(1, Number(e.target.value)))}
                        className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Unit Sale Price ($)</label>
                      <input
                        type="number"
                        disabled
                        value={row.unitPrice}
                        className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Discount (%)</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 text-xs">
                          <Percent className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={row.discount}
                          onChange={(e) => handleRowChange(index, 'discount', Math.min(100, Math.max(0, Number(e.target.value))))}
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm pr-7 transition-all"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-bold text-slate-500 mb-1">Subtotal</span>
                        <span className="text-sm font-bold text-slate-800 inline-block py-2">${itemTotal.toLocaleString()}</span>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(index)}
                        disabled={invoiceRows.length === 1}
                        className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-all disabled:opacity-30 cursor-pointer"
                        title="Delete product line"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Calculations and Notes details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Invoice Notes / T&C</label>
                  <textarea
                    rows={4}
                    placeholder="Provide shipping methods, bank instructions or custom thank you note..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all resize-none"
                  />
                </div>
              </div>

              {/* Bill totals and math */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Gross Items Subtotal:</span>
                  <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b border-dashed border-slate-200 pb-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Overall Discount ($)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 focus:border-teal-500 rounded-lg outline-none text-xs transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Sales Tax GST/VAT (%)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={tax}
                      onChange={(e) => setTax(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 focus:border-teal-500 rounded-lg outline-none text-xs transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500 pt-1">
                  <span>Tax Amount calculated:</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center border-t border-slate-200 pt-3.5">
                  <span className="text-sm font-semibold text-slate-800">Grand Bill Total:</span>
                  <span className="text-lg font-black text-teal-600">${total.toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-3.5 items-center">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Received Payment ($)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 focus:border-teal-500 rounded-lg outline-none text-xs font-semibold text-teal-600 transition-all"
                    />
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">Unpaid Receivable</span>
                    <span className="text-sm font-bold text-rose-600 mt-1 inline-block">${unpaidBalance.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => { setShowCreator(false); resetCreator(); }}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              >
                Cancel POS
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Issue Tax Invoice & Save
              </button>
            </div>
          </form>
        </div>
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
                  <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1.5 ${
                    selectedInvoice.status === 'paid' ? 'bg-emerald-100 text-emerald-800' :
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
                    Currency: USD ($)<br />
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
                        <td className="py-3.5 px-4 text-right">${it.unitPrice.toFixed(2)}</td>
                        <td className="py-3.5 px-4 text-right">{it.discount > 0 ? `${it.discount}%` : '-'}</td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-800">${it.total.toLocaleString()}</td>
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
                    <span className="font-semibold text-slate-800">${selectedInvoice.subtotal.toFixed(2)}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-rose-600">
                      <span>Discount deduction:</span>
                      <span>-${selectedInvoice.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Sales Tax ({selectedInvoice.tax}%):</span>
                    <span className="font-semibold text-slate-800">${selectedInvoice.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-2.5 text-sm">
                    <span className="font-bold text-slate-800">Grand Total:</span>
                    <span className="font-black text-teal-600">${selectedInvoice.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-100 mt-2 text-emerald-700">
                    <span className="font-semibold">Paid Amount:</span>
                    <span className="font-bold">${selectedInvoice.paidAmount.toFixed(2)}</span>
                  </div>
                  {selectedInvoice.total - selectedInvoice.paidAmount > 0 && (
                    <div className="flex justify-between bg-rose-50/50 p-2 rounded-lg border border-rose-100 text-rose-700">
                      <span className="font-semibold">Pending Balance:</span>
                      <span className="font-bold">${(selectedInvoice.total - selectedInvoice.paidAmount).toFixed(2)}</span>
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
