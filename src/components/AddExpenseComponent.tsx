import React, { useState } from 'react';
import { Settings, Plus, ChevronDown, Calculator, X, Trash2, Calendar, FileText, PlusCircle } from 'lucide-react';
import { useTaxes } from '../hooks/useTaxes';

interface AddExpenseComponentProps {
  onClose: () => void;
}

export default function AddExpenseComponent({ onClose }: AddExpenseComponentProps) {
  const [gstEnabled, setGstEnabled] = useState(false);
  const [party, setParty] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('Petrol');
  const [expenseNo, setExpenseNo] = useState('');
  const [date, setDate] = useState('2026-07-15');
  
  const [rows, setRows] = useState([{
    id: '1',
    item: '',
    qty: 1,
    priceUnit: 0,
    priceType: 'Without Tax',
    taxPercent: 'Select',
    taxAmount: 0,
    amount: 0
  }]);

  const [paymentType, setPaymentType] = useState('Cash');
  const [roundOff, setRoundOff] = useState(false);
  
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('Rent');
  const [newCategoryType, setNewCategoryType] = useState('Indirect Expense');
  const [isAmountSettingsOpen, setIsAmountSettingsOpen] = useState(false);
  const [showHsnCode, setShowHsnCode] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const [isPaymentTypeOpen, setIsPaymentTypeOpen] = useState(false);
  const [activeTaxDropdown, setActiveTaxDropdown] = useState<number | null>(null);

  const { taxGroups } = useTaxes();

  const handleRowChange = (index: number, field: string, value: any) => {
    const newRows = [...rows];
    const row = newRows[index] as any;
    row[field] = value;
    
    if (field === 'qty' || field === 'priceUnit') {
       row.amount = row.qty * row.priceUnit;
    }
    
    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, {
      id: Math.random().toString(),
      item: '',
      qty: 1,
      priceUnit: 0,
      priceType: 'Without Tax',
      taxPercent: 'Select',
      taxAmount: 0,
      amount: 0
    }]);
  };

  const removeRow = (index: number) => {
    if (rows.length === 1) return;
    const newRows = [...rows];
    newRows.splice(index, 1);
    setRows(newRows);
  };

  const totalAmount = rows.reduce((s, r) => s + r.amount, 0);
  const totalQty = rows.reduce((s, r) => s + Number(r.qty), 0);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] overflow-auto text-sm font-sans flex flex-col z-50 absolute inset-0 pb-20">
      {/* Header Tabs */}
      <div className="bg-white border-b border-slate-200 flex items-center pt-2 px-4 sticky top-0 z-40">
        <div className="flex items-center gap-4 pb-2 px-2">
          <span className="font-bold text-slate-800 text-[17px]">Expense</span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-500">GST</span>
            <button 
              onClick={() => setGstEnabled(!gstEnabled)}
              className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors focus:outline-none ${gstEnabled ? 'bg-blue-500' : 'bg-slate-300'}`}
            >
              <span className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${gstEnabled ? 'translate-x-[18px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3 pb-2">
          <button className="text-slate-400 hover:text-slate-600 transition-colors"><Calculator className="w-4 h-4" /></button>
          <button className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 p-1 rounded-full"><X className="w-4 h-4" onClick={onClose} /></button>
        </div>
      </div>

      <div className="p-4 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-6 rounded-t-md shadow-sm border border-slate-200">
          
          {/* Top Left Form */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-4 max-w-sm">
            {gstEnabled && (
              <div className="w-full relative pt-1.5">
                <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                  <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1 font-medium">Search by Name/Phone <span className="text-red-500">*</span></legend>
                  <select 
                    value={party}
                    onChange={(e) => setParty(e.target.value)}
                    className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                  >
                    <option value="" disabled hidden></option>
                    <option value="party1">Party 1</option>
                  </select>
                </fieldset>
              </div>
            )}

            <div className="w-full relative pt-1.5">
              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                <legend className="text-[11px] text-slate-500 group-focus-within:text-blue-500 px-1 font-medium">Expense Category<span className="text-red-500">*</span></legend>
                <div className="flex items-center w-full">
                  <select 
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value)}
                    className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Rent">Rent</option>
                  </select>
                  <button onClick={() => setIsAddCategoryOpen(true)} className="text-blue-500 ml-2 hover:bg-slate-50 p-1 rounded">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </fieldset>
            </div>
          </div>

          {/* Top Right Form */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Expense No</span>
              <input type="text" className="border-b border-slate-300 w-32 text-xs px-1 py-1 outline-none text-right focus:border-blue-500" value={expenseNo} onChange={(e) => setExpenseNo(e.target.value)} />
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Date</span>
              <div className="flex items-center border-b border-slate-300 pb-0.5 justify-end w-32 focus-within:border-blue-500">
                <input type="date" className="w-full outline-none text-xs text-slate-700 bg-transparent text-right" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="bg-white border-x border-slate-200 shadow-sm relative z-10">
          <table className="w-full text-left whitespace-nowrap min-w-[800px]">
            <thead className="bg-slate-50/50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="py-2.5 px-3 text-center border-r border-slate-200 w-16">#</th>
                <th className="py-2.5 px-3 min-w-[250px] border-r border-slate-200">ITEM</th>
                <th className="py-2.5 px-3 w-24 border-r border-slate-200">QTY</th>
                <th className="py-2.5 px-3 min-w-[120px] border-r border-slate-200">
                  <div className="text-center">PRICE/UNIT</div>
                  <div className="text-center font-normal mt-0.5">
                    <select className="bg-transparent outline-none text-[10px] text-slate-500">
                      <option>Without Tax</option>
                      <option>With Tax</option>
                    </select>
                  </div>
                </th>
                <th className="py-2.5 px-3 min-w-[160px] border-r border-slate-200">
                  <div className="text-center border-b border-slate-200 pb-1 mb-1">TAX</div>
                  <div className="flex justify-between px-2 text-[10px]">
                    <span>%</span>
                    <span>AMOUNT</span>
                  </div>
                </th>
                <th className="py-2.5 px-3 w-32 relative align-middle z-50">
                  <div className="flex justify-between items-center w-full">
                    <span>AMOUNT</span>
                    <div className="cursor-pointer" onClick={() => setIsAmountSettingsOpen(!isAmountSettingsOpen)}>
                      <PlusCircle className="w-4 h-4 text-blue-500" />
                    </div>
                  </div>
                  {isAmountSettingsOpen && (
                    <>
                      <div className="fixed inset-0 z-40 cursor-default" onClick={(e) => { e.stopPropagation(); setIsAmountSettingsOpen(false); }}></div>
                      <div className="absolute top-full right-0 mt-1 bg-white border border-slate-200 shadow-xl rounded-md w-44 z-50 py-2 text-left font-normal text-slate-700 normal-case" onClick={(e) => e.stopPropagation()}>
                        <label className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 accent-blue-500 cursor-pointer" checked={showHsnCode} onChange={(e) => setShowHsnCode(e.target.checked)} />
                          <span className="text-[13px]">HSN/SAC Code</span>
                        </label>
                        <label className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 accent-blue-500 cursor-pointer" checked={showDescription} onChange={(e) => setShowDescription(e.target.checked)} />
                          <span className="text-[13px]">Description</span>
                        </label>
                        <label className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 accent-blue-500 cursor-pointer" checked={showDiscount} onChange={(e) => setShowDiscount(e.target.checked)} />
                          <span className="text-[13px]">Discount</span>
                        </label>
                        <button className="flex items-center gap-2 px-4 py-2 w-full hover:bg-slate-50 text-blue-500 text-[13px] font-medium mt-1">
                          <Settings className="w-4 h-4" />
                          More Settings
                        </button>
                      </div>
                    </>
                  )}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {rows.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="py-2 px-3 text-slate-400 text-center border-r border-slate-200">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => removeRow(index)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4"/>
                      </button>
                      <span>{index + 1}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <input 
                      type="text" 
                      className="w-full border-none bg-transparent outline-none" 
                      value={row.item}
                      onChange={(e) => handleRowChange(index, 'item', e.target.value)}
                    />
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <input type="number" className="w-full border-none bg-transparent outline-none text-right" value={row.qty} onChange={(e) => handleRowChange(index, 'qty', e.target.value)} />
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <input type="number" className="w-full border-none bg-transparent outline-none text-right" value={row.priceUnit || ''} onChange={(e) => handleRowChange(index, 'priceUnit', e.target.value)} placeholder="0" />
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <div className="flex gap-2 items-center justify-between relative">
                      <div 
                        className="w-full border-none bg-transparent outline-none text-[11px] cursor-pointer text-slate-500 flex justify-between items-center"
                        onClick={() => setActiveTaxDropdown(activeTaxDropdown === index ? null : index)}
                      >
                        <span className="truncate">{row.tax === 'NONE' ? 'Select' : row.tax}</span>
                        <ChevronDown className="w-3 h-3 text-slate-800" />
                      </div>
                      
                      {activeTaxDropdown === index && (
                        <div className="absolute top-8 left-0 w-32 bg-white border border-slate-200 shadow-lg rounded-md z-50 max-h-48 overflow-y-auto">
                          <div 
                            className="p-2 hover:bg-slate-50 cursor-pointer text-xs border-b border-slate-50"
                            onClick={() => {
                              handleRowChange(index, 'tax', 'NONE');
                              setActiveTaxDropdown(null);
                            }}
                          >
                            NONE
                          </div>
                          {taxGroups.map(group => (
                            <div 
                              key={group.name}
                              className="p-2 hover:bg-slate-50 cursor-pointer text-xs border-b border-slate-50"
                              onClick={() => {
                                handleRowChange(index, 'tax', group.name);
                                setActiveTaxDropdown(null);
                              }}
                            >
                              {group.name}
                            </div>
                          ))}
                        </div>
                      )}
                      <span className="text-xs text-slate-600 ml-2">{row.taxAmount || ''}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-right font-medium text-slate-800">
                    {row.amount > 0 ? row.amount : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-white border-t border-slate-200 p-2 flex justify-between items-center px-4 text-xs font-semibold text-slate-600">
            <button onClick={addRow} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-4 py-1.5 rounded bg-white shadow-sm transition-colors text-[11px] font-bold">+ ADD ROW</button>
            <div className="flex gap-16 mr-[80px]">
              <span className="text-slate-800 font-bold">TOTAL</span>
              <span className="w-16 text-center">{totalQty}</span>
              <span className="w-32 text-center mr-8">0</span>
              <span className="w-24 text-right">{totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/50 p-4 rounded-b-md shadow-sm border border-slate-200 pb-16">
          <div className="col-span-1 lg:col-span-5 space-y-4 flex flex-col items-center sm:items-start pt-2">
            <div className="w-full max-w-[240px] relative pt-1.5 ml-0 sm:ml-[20%] lg:ml-40">
              <fieldset className="group border border-slate-300 bg-white rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500 relative cursor-pointer" onClick={() => setIsPaymentTypeOpen(!isPaymentTypeOpen)}>
                <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">Payment Type</legend>
                <div className="w-full outline-none text-[13px] text-slate-700 bg-white flex justify-between items-center pb-0.5">
                  <span>{paymentType}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
                {isPaymentTypeOpen && (
                  <>
                    <div className="fixed inset-0 z-40 cursor-default" onClick={(e) => { e.stopPropagation(); setIsPaymentTypeOpen(false); }}></div>
                    <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 shadow-xl rounded-md w-full z-50 py-1" onClick={(e) => e.stopPropagation()}>
                      <button className="w-full text-left px-3 py-2 text-[13px] text-blue-600 hover:bg-slate-50 flex items-center gap-2 border-b border-slate-100 font-medium">
                        <Plus className="w-3.5 h-3.5" /> Add Bank A/C
                      </button>
                      <button className="w-full text-left px-3 py-2 text-[13px] text-slate-700 hover:bg-slate-50" onClick={() => {setPaymentType('Cash'); setIsPaymentTypeOpen(false);}}>Cash</button>
                      <button className="w-full text-left px-3 py-2 text-[13px] text-slate-700 hover:bg-slate-50" onClick={() => {setPaymentType('Cheque'); setIsPaymentTypeOpen(false);}}>Cheque</button>
                    </div>
                  </>
                )}
              </fieldset>
              <button className="text-blue-500 font-medium text-[11px] mt-2 flex items-center gap-1 hover:underline"><Plus className="w-3 h-3"/> Add Payment type</button>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-7 flex flex-col sm:flex-row justify-end items-center gap-4 lg:pr-12 pt-4">
             <div className="flex items-center gap-2">
               <input type="checkbox" id="roundOff" className="w-4 h-4 rounded text-blue-500" checked={roundOff} onChange={(e) => setRoundOff(e.target.checked)} />
               <label htmlFor="roundOff" className="text-xs text-slate-400 font-medium mr-2 cursor-pointer">Round Off</label>
               <input type="text" className="border border-slate-300 rounded px-2 py-1.5 w-16 text-xs outline-none bg-white" placeholder="0" disabled={!roundOff} />
             </div>
             <div className="flex items-center gap-3">
               <span className="text-sm font-bold text-slate-800">Total</span>
               <input type="text" className="border border-slate-300 rounded px-3 py-1.5 w-32 text-right font-bold text-slate-800 outline-none bg-white" value={totalAmount} readOnly />
             </div>
          </div>
        </div>
      </div>

      {/* Footer Fixed */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-64 bg-white border-t border-slate-200 p-3 px-6 flex justify-end items-center gap-3 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button className="border border-blue-500 text-blue-600 px-4 py-1.5 rounded flex items-center gap-2 text-sm font-medium hover:bg-blue-50 transition-colors">
          Generate e-Invoice <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button 
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-1.5 rounded text-sm font-medium shadow-sm transition-colors"
          onClick={onClose}
        >
          Save
        </button>
      </div>
      
      {/* Add Expense Category Modal */}
      {isAddCategoryOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-[400px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
              <h2 className="text-[15px] font-bold text-slate-800">Add Expense Category</h2>
              <button onClick={() => setIsAddCategoryOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              <div className="w-full relative pt-1.5">
                <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                  <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">Expense Category</legend>
                  <input 
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                  />
                </fieldset>
              </div>
              
              <div className="w-full relative pt-1.5">
                <fieldset className="group border border-blue-500 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                  <legend className="text-[11px] text-blue-500 px-1 font-medium">Expense Type</legend>
                  <select 
                    value={newCategoryType}
                    onChange={(e) => setNewCategoryType(e.target.value)}
                    className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                  >
                    <option value="Indirect Expense">Indirect Expense</option>
                    <option value="Direct Expense">Direct Expense</option>
                  </select>
                </fieldset>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 px-6 py-4 bg-slate-50/50">
              <button 
                onClick={() => setIsAddCategoryOpen(false)}
                className="px-6 py-1.5 text-[13px] font-bold text-blue-500 border border-blue-500 rounded-lg hover:bg-blue-50 transition-colors w-24"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setExpenseCategory(newCategoryName);
                  setIsAddCategoryOpen(false);
                }}
                className="px-6 py-1.5 text-[13px] font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-sm w-24"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
