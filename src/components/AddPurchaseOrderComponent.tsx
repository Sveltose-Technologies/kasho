import React, { useState } from 'react';
import { Settings, Plus, ChevronDown, Camera, FileText, Share2, Trash2, Calendar, X } from 'lucide-react';
import { INDIAN_STATES } from '../constants';
import AddPartyModal from './AddPartyModal';
import { useUnits } from '../hooks/useUnits';
import { useTaxes } from '../hooks/useTaxes';

interface Party {
  id: string;
  name: string;
  phone?: string;
  type: string;
}

interface Item {
  id: string;
  name: string;
  purchasePrice: number;
}

interface AddPurchaseOrderComponentProps {
  onClose?: () => void;
  parties?: Party[];
  items?: Item[];
  onMoreSettings?: () => void;
  onSave?: (order: any) => void;
}

function PurchaseOrderForm({
  isActive,
  parties = [],
  items = [],
  onMoreSettings = () => { },
  onSave = () => { },
  localParties,
  setLocalParties
}: any) {
  const [partyId, setPartyId] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [isAddPartyModalOpen, setIsAddPartyModalOpen] = useState(false);

  const [orderNumber, setOrderNumber] = useState('1');
  const [orderDate, setOrderDate] = useState('2026-07-16');
  const [dueDate, setDueDate] = useState('2026-07-16');
  const [stateOfSupply, setStateOfSupply] = useState('');

  const [rows, setRows] = useState([{
    itemId: '', qty: '', unit: 'NONE', priceUnit: '', priceType: 'Without Tax', discount: '', discountType: '%', tax: '', amount: 0
  }]);

  const [paymentType, setPaymentType] = useState('Cash');
  const [isCustomerDropdownOpen, setIsCustomerDropdownOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [isTermsDropdownOpen, setIsTermsDropdownOpen] = useState(false);
  const [roundOff, setRoundOff] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);

  const [description, setDescription] = useState('');
  const [showDescription, setShowDescription] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [activeTaxDropdown, setActiveTaxDropdown] = useState<number | null>(null);
  const { units } = useUnits();
  const { taxGroups } = useTaxes();

  const resetForm = () => {
    setPartyId('');
    setPhoneNo('');
    setOrderNumber('1');
    setOrderDate('2026-07-16');
    setDueDate('2026-07-16');
    setStateOfSupply('');
    setRows([{
      itemId: '', qty: '', unit: 'NONE', priceUnit: '', priceType: 'Without Tax', discount: '', discountType: '%', tax: '', amount: 0
    }]);
    setPaymentType('Cash');
    setRoundOff(true);
    setDescription('');
    setShowDescription(false);
    setImageFile(null);
    setDocumentFile(null);
  };

  const displayParties = localParties;

  const handleRowChange = (index: number, field: string, value: any) => {
    const newRows = [...rows];
    const row = newRows[index] as any;

    if (field === 'itemId') {
      const selectedItem = items.find(i => i.id === value);
      row.itemId = value;
      row.priceUnit = selectedItem ? selectedItem.purchasePrice : '';
    } else {
      row[field] = value;
    }

    const qty = Number(row.qty) || 0;
    const price = Number(row.priceUnit) || 0;
    const base = qty * price;
    const discVal = Number(row.discount) || 0;
    const disc = row.discountType === '%' ? base * (discVal / 100) : discVal;
    row.amount = base - disc;

    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, {
      itemId: '', qty: '', unit: 'NONE', priceUnit: '', priceType: 'Without Tax', discount: '', discountType: '%', tax: '', amount: 0
    }]);
  };

  const removeRow = (index: number) => {
    if (rows.length === 1) return;
    const newRows = [...rows];
    newRows.splice(index, 1);
    setRows(newRows);
  };

  const calculateTotalAmount = () => {
    return rows.reduce((s, r) => s + (Number(r.amount) || 0), 0);
  };

  return (
    <div className="flex-1 flex flex-col h-full relative">
      <div className="p-4 flex-1">
        <h2 className="text-xl font-bold text-slate-800 mb-4 px-2">Purchase Order</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 p-2 rounded-md">

          {/* Top Left Form */}
          <div className="col-span-1 lg:col-span-6 flex flex-wrap gap-4">

            <div className="w-full md:w-[260px] relative">
              <div
                className="border border-slate-300 bg-white rounded focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 flex items-center cursor-pointer h-[42px]"
                onClick={() => setIsCustomerDropdownOpen(!isCustomerDropdownOpen)}
              >
                <input
                  className="w-full bg-transparent outline-none px-3 text-sm cursor-pointer placeholder-slate-500"
                  value={displayParties.find(c => c.id === partyId)?.name || ''}
                  onChange={() => { }}
                  placeholder="Search by Name/Phone *"
                  readOnly
                />
                <ChevronDown className="w-4 h-4 mr-2 text-slate-800 font-bold" />
              </div>

              {isCustomerDropdownOpen && (
                <div className="absolute top-[46px] left-0 w-full bg-white border border-slate-200 shadow-lg rounded-md z-50 max-h-64 overflow-y-auto">
                  <div
                    className="p-2 border-b border-slate-100 flex items-center gap-2 text-blue-600 hover:bg-slate-50 cursor-pointer font-medium"
                    onClick={() => {
                      setIsCustomerDropdownOpen(false);
                      setIsAddPartyModalOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4" /> Add Party
                  </div>
                  {displayParties.map(c => (
                    <div
                      key={c.id}
                      className="p-2 hover:bg-slate-50 cursor-pointer flex justify-between items-center border-b border-slate-50"
                      onClick={() => {
                        setPartyId(c.id);
                        setPhoneNo(c.phone || '');
                        setIsCustomerDropdownOpen(false);
                      }}
                    >
                      <div className="font-medium text-slate-800">{c.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full md:w-[200px]">
              <input
                type="text"
                placeholder="Phone No."
                className="w-full border border-slate-300 bg-white rounded px-3 h-[42px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
              />
            </div>
          </div>

          {/* Top Right Form */}
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-3 lg:items-end">
            <div className="flex items-center gap-4 w-full max-w-[320px] justify-between">
              <span className="text-[13px] text-slate-500 text-right">Order No.</span>
              <input type="text" className="border-b border-slate-300 bg-transparent w-[140px] text-sm px-1 py-1 outline-none focus:border-blue-500" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
            </div>

            <div className="flex items-center gap-4 w-full max-w-[320px] justify-between">
              <span className="text-[13px] text-slate-500 text-right">Order Date</span>
              <div className="relative w-[140px]">
                <input type="date" className="border-b border-slate-300 bg-transparent w-full text-sm px-1 py-1 outline-none focus:border-blue-500" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center gap-4 w-full max-w-[320px] justify-between">
              <span className="text-[13px] text-slate-500 text-right">Due Date</span>
              <div className="relative w-[140px]">
                <input type="date" className="border-b border-slate-300 bg-transparent w-full text-sm px-1 py-1 outline-none focus:border-blue-500" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center gap-4 w-full max-w-[320px] justify-between">
              <span className="text-[13px] text-slate-500 text-right whitespace-nowrap">State of supply</span>
              <div className="relative w-[140px]">
                <select className="border-b border-slate-300 bg-transparent w-full text-sm px-1 py-1 outline-none focus:border-blue-500 appearance-none text-slate-500" value={stateOfSupply} onChange={(e) => setStateOfSupply(e.target.value)}>
                  <option value="">Select</option>
                  {INDIAN_STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-800 absolute right-1 top-2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mt-6 bg-white border border-slate-200 rounded-md overflow-x-auto lg:overflow-visible">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="py-2.5 px-3 text-center border-r border-slate-200 w-12">#</th>
                <th className="py-2.5 px-3 min-w-[250px] border-r border-slate-200">ITEM</th>
                <th className="py-2.5 px-3 border-r border-slate-200 w-24">QTY</th>
                <th className="py-2.5 px-3 border-r border-slate-200 w-28">UNIT</th>
                <th className="py-2 px-3 min-w-[140px] border-r border-slate-200">
                  <div className="text-center">PRICE/UNIT</div>
                  <div className="flex justify-center mt-1">
                    <select className="bg-transparent outline-none border border-slate-300 rounded px-1 text-[10px] py-0.5" value={rows[0]?.priceType} onChange={(e) => {
                      const newRows = [...rows];
                      newRows.forEach(r => r.priceType = e.target.value);
                      setRows(newRows);
                    }}>
                      <option>Without Tax</option>
                      <option>With Tax</option>
                    </select>
                  </div>
                </th>
                <th className="py-1 px-0 min-w-[160px] border-r border-slate-200">
                  <div className="text-center border-b border-slate-200 pb-1 pt-1.5">DISCOUNT</div>
                  <div className="grid grid-cols-2 text-[10px]">
                    <div className="px-2 py-1 border-r border-slate-200 text-center">%</div>
                    <div className="px-2 py-1 text-center">AMOUNT</div>
                  </div>
                </th>
                <th className="py-1 px-0 min-w-[160px] border-r border-slate-200">
                  <div className="text-center border-b border-slate-200 pb-1 pt-1.5">TAX</div>
                  <div className="grid grid-cols-2 text-[10px]">
                    <div className="px-2 py-1 border-r border-slate-200 text-center">%</div>
                    <div className="px-2 py-1 text-center">AMOUNT</div>
                  </div>
                </th>
                <th className="py-2.5 px-3 text-right">AMOUNT</th>
                <th className="py-2.5 px-3 text-center relative">
                  <button className="text-blue-500 hover:bg-blue-50 p-1 rounded-full" onClick={() => setShowSettings(!showSettings)}>
                    <Plus className="w-4 h-4" />
                  </button>
                  {showSettings && (
                    <div className="absolute right-0 top-10 bg-white border border-slate-200 shadow-xl rounded-md w-48 z-50 text-left py-2">
                      <label className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" className="mr-3 w-4 h-4 accent-blue-500" /> <span className="text-slate-700 text-[13px]">Item Category</span>
                      </label>
                      <label className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" className="mr-3 w-4 h-4 accent-blue-500" /> <span className="text-slate-700 text-[13px]">Item Code</span>
                      </label>
                      <label className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" className="mr-3 w-4 h-4 accent-blue-500" /> <span className="text-slate-700 text-[13px]">HSN/SAC Code</span>
                      </label>
                      <label className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" className="mr-3 w-4 h-4 accent-blue-500" /> <span className="text-slate-700 text-[13px]">Description</span>
                      </label>
                      <label className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" className="mr-3 w-4 h-4 accent-blue-500" /> <span className="text-slate-700 text-[13px]">Discount</span>
                      </label>
                      <div className="border-t border-slate-100 my-1"></div>
                      <button className="flex items-center px-4 py-2 text-blue-500 hover:bg-slate-50 w-full text-left text-[13px]" onClick={onMoreSettings}>
                        <Settings className="w-4 h-4 mr-2" /> More Settings
                      </button>
                    </div>
                  )}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {rows.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2 px-3 text-slate-400 text-center border-r border-slate-200">
                    <div className="flex items-center justify-center gap-2">
                      {index > 0 ? (
                        <button onClick={() => removeRow(index)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      ) : (
                        <div className="w-4 h-4"></div>
                      )}
                      <span>{index + 1}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <input
                      type="text"
                      className="w-full border-none bg-transparent outline-none font-medium text-slate-800"
                      value={row.itemId}
                      onChange={(e) => handleRowChange(index, 'itemId', e.target.value)}
                    />
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200"><input type="number" className="w-full border-none bg-transparent outline-none" value={row.qty} onChange={(e) => handleRowChange(index, 'qty', e.target.value)} /></td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <div className="flex items-center justify-between">
                      <select className="border-none bg-transparent outline-none text-xs flex-1 appearance-none" value={row.unit} onChange={(e) => handleRowChange(index, 'unit', e.target.value)}>
                        <option value="NONE">NONE</option>
                        {units.map(u => (
                          <option key={u.id} value={u.shortName}>{u.shortName}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-3 h-3 text-slate-800 pointer-events-none" />
                    </div>
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200"><input type="number" className="w-full border-none bg-transparent outline-none" value={row.priceUnit} onChange={(e) => handleRowChange(index, 'priceUnit', e.target.value)} /></td>
                  <td className="py-0 px-0 border-r border-slate-200">
                    <div className="grid grid-cols-2 h-full items-center">
                      <input type="number" className="w-full h-full border-none bg-transparent outline-none text-right px-2 py-2 border-r border-slate-200" value={row.discountType === '%' ? row.discount : ''} onChange={(e) => { handleRowChange(index, 'discountType', '%'); handleRowChange(index, 'discount', e.target.value); }} />
                      <input type="number" className="w-full h-full border-none bg-transparent outline-none text-right px-2 py-2" value={row.discountType === 'AMOUNT' ? row.discount : ''} onChange={(e) => { handleRowChange(index, 'discountType', 'AMOUNT'); handleRowChange(index, 'discount', e.target.value); }} />
                    </div>
                  </td>
                  <td className="py-0 px-0 border-r border-slate-200">
                    <div className="grid grid-cols-2 h-full items-center">
                      <div className="border-r border-slate-200 h-full flex items-center px-1 relative">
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
                      </div>
                      <input type="text" className="w-full h-full border-none bg-transparent outline-none text-right px-2" disabled value="" />
                    </div>
                  </td>
                  <td className="py-2 px-3 text-right font-medium text-slate-800">{row.amount ? row.amount.toFixed(2) : ''}</td>
                  <td className="py-2 px-3 text-center">
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="border-t border-slate-200 flex items-center text-[13px] font-semibold text-slate-800">
            <div className="p-2 border-r border-slate-200 w-32 flex-shrink-0">
              <button onClick={addRow} className="border border-blue-200 text-blue-500 hover:bg-blue-50 px-3 py-1.5 rounded bg-white shadow-sm transition-colors text-xs font-bold uppercase tracking-wide">ADD ROW</button>
            </div>
            <div className="flex-1 flex justify-end items-center pr-[120px] gap-20">
              <span>TOTAL</span>
              <span className="text-center w-12">{rows.reduce((s, r) => s + (Number(r.qty) || 0), 0)}</span>
            </div>
            <div className="px-6 border-l border-slate-200 w-32 text-right">0</div>
            <div className="px-6 border-l border-slate-200 w-32 text-right">0</div>
            <div className="px-6 border-l border-slate-200 w-32 text-right">0</div>
            <div className="w-12"></div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">

          {/* Terms & Conditions */}
          <div className="space-y-4">
            {!isTermsDropdownOpen ? (
              <button
                onClick={() => setIsTermsDropdownOpen(true)}
                className="flex items-center gap-3 border border-slate-200 bg-transparent rounded-md py-3 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:bg-slate-100 transition-colors w-full max-w-[280px]"
              >
                <div className="flex flex-col gap-[3px]">
                  <div className="w-3 h-[2px] bg-slate-400"></div>
                  <div className="w-3 h-[2px] bg-slate-400"></div>
                  <div className="w-3 h-[2px] bg-slate-400"></div>
                </div>
                ADD TERMS & CONDITIONS
              </button>
            ) : (
              <div className="bg-white border border-slate-200 rounded-md p-4 shadow-sm max-w-sm">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-base font-bold text-slate-600">Terms & Conditions</h3>
                  <button onClick={() => setIsTermsDropdownOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>
                </div>

                <div className="relative mb-3">
                  <div className="border border-blue-500 rounded p-1">
                    <label className="text-[10px] text-blue-500 absolute -top-2 left-2 bg-white px-1 font-semibold">Title</label>
                    <div className="w-full bg-transparent px-2 py-1.5 text-sm text-slate-700 font-medium flex justify-between items-center">
                      <span>Select Title</span>
                      <ChevronDown className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="mt-1 bg-blue-50/50 p-2 text-blue-600 text-sm font-medium flex items-center cursor-pointer hover:bg-blue-50 rounded transition-colors border-t border-slate-100" onClick={() => { setShowTermsModal(true); }}>
                      <Plus className="w-4 h-4 mr-2" /> Add Terms & Condition
                    </div>
                    <div className="p-2 text-sm text-slate-700 border-t border-slate-100 hover:bg-slate-50 cursor-pointer">
                      None
                    </div>
                  </div>
                </div>

                <textarea
                  className="w-full border border-slate-200 rounded p-3 text-[13px] outline-none h-24 resize-none bg-white text-slate-500 italic shadow-inner"
                  placeholder="Selected terms and conditions appear here"
                  readOnly
                />
              </div>
            )}
          </div>

          {/* Payment Type & Attachments */}
          <div className="space-y-4 flex flex-col items-center">
            <div className="w-full max-w-[200px]">
              <div className="relative border border-slate-300 rounded focus-within:border-blue-500">
                <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-slate-50 px-1 z-10">Payment Type</label>
                <select className="w-full bg-transparent px-3 py-2 text-sm outline-none appearance-none font-medium text-slate-700" value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
                  <option>Cash</option>
                  <option>Bank</option>
                  <option>Cheque</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2 top-2.5 pointer-events-none" />
              </div>
              <button className="text-blue-500 font-bold text-xs mt-3 flex items-center gap-1 hover:underline"><Plus className="w-3.5 h-3.5" /> Add Payment type</button>
            </div>

            <div className="w-full max-w-[200px] space-y-3 mt-4">
              {!showDescription ? (
                <button 
                  className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2.5 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider transition-colors shadow-sm"
                  onClick={() => setShowDescription(true)}
                >
                  <FileText className="w-4 h-4 text-slate-400" /> ADD DESCRIPTION
                </button>
              ) : (
                <textarea 
                  className="w-full border border-slate-300 rounded p-2 text-xs outline-none h-20 resize-none bg-white text-slate-600"
                  placeholder="Enter description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              )}
              
              <label className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2.5 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider transition-colors shadow-sm cursor-pointer">
                <Camera className="w-4 h-4 text-slate-400" /> 
                <span className="truncate max-w-[120px]">{imageFile ? imageFile.name : 'ADD IMAGE'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) setImageFile(e.target.files[0]); }} />
              </label>
              <label className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2.5 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider transition-colors shadow-sm cursor-pointer">
                <FileText className="w-4 h-4 text-slate-400" /> 
                <span className="truncate max-w-[120px]">{documentFile ? documentFile.name : 'ADD DOCUMENT'}</span>
                <input type="file" className="hidden" onChange={(e) => { if(e.target.files?.[0]) setDocumentFile(e.target.files[0]); }} />
              </label>
            </div>
          </div>

          {/* Totals */}
          <div className="flex flex-col items-end pr-4">
            <div className="flex items-center gap-4 mb-4">
              <label className="flex items-center text-sm font-semibold text-slate-400 cursor-pointer">
                <input type="checkbox" checked={roundOff} onChange={(e) => setRoundOff(e.target.checked)} className="mr-2 w-4 h-4 accent-blue-500" />
                Round Off
              </label>
              <input type="text" className="w-16 border border-slate-300 rounded px-2 py-1 text-right text-sm outline-none" disabled value="" />
              <div className="flex items-center gap-2 font-bold text-slate-800 ml-4">
                Total
                <input type="text" className="w-32 border border-slate-300 rounded px-3 py-1.5 text-right text-sm outline-none bg-white" value={calculateTotalAmount().toFixed(2)} readOnly />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Fixed */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 px-8 flex justify-end gap-4 z-50 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
        <button className="border border-blue-500 text-blue-500 px-5 py-2 rounded flex items-center gap-2 text-sm font-bold hover:bg-blue-50 transition-colors bg-white">
          Share <ChevronDown className="w-4 h-4 text-blue-300" />
        </button>
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-2 rounded text-sm font-bold shadow-sm transition-colors"
          onClick={() => {
            const party = displayParties.find(c => c.id === partyId);
            onSave({
              partyName: party?.name || 'Unknown',
              partyPhone: phoneNo,
              orderNumber,
              orderDate,
              dueDate,
              totalAmount: calculateTotalAmount(),
              rows
            });
          }}
        >
          Save
        </button>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-700">Add Terms & Conditions</h2>
              <button onClick={() => setShowTermsModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2 outline-none focus:border-blue-500" />
                <p className="text-[11px] text-slate-500 mt-1">You can select the term based on the header you select here</p>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Terms</label>
                <textarea className="w-full border border-slate-300 rounded-md p-3 text-sm outline-none focus:border-blue-500 h-40 resize-none placeholder-slate-300" placeholder="Paste/Write your terms and conditions here"></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Applicable for:</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Sale Invoice
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Sale Order
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Delivery Challan
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Estimation/Quotation
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Purchase Bill
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Purchase Order
                  </label>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 border-slate-300 rounded text-blue-500 focus:ring-blue-500" /> Proforma Invoice
                  </label>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 mt-auto">
              <button onClick={() => setShowTermsModal(false)} className="px-6 py-2 rounded-full text-slate-500 font-medium hover:bg-slate-200 transition-colors bg-slate-200/50">
                No, Cancel
              </button>
              <button className="px-6 py-2 rounded-full text-white bg-slate-300 font-medium hover:bg-slate-400 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
      
      <AddPartyModal 
        isOpen={isAddPartyModalOpen} 
        onClose={() => setIsAddPartyModalOpen(false)}
        onSave={(partyData: any) => {
          const newParty = { 
            id: Date.now().toString(), 
            name: partyData.name, 
            phone: partyData.phoneNo, 
            type: partyData.partyType === 'Customer' ? 'customer' : 'vendor' 
          };
          setLocalParties([...localParties, newParty]);
          setPartyId(newParty.id);
          setPhoneNo(newParty.phone);
          setIsAddPartyModalOpen(false);
          return Promise.resolve(true);
        }}
      />
    </div>
  );
}

export default function AddPurchaseOrderComponent({
  onClose = () => { },
  parties = [],
  items = [],
  onMoreSettings = () => { },
  onSave = () => { }
}: AddPurchaseOrderComponentProps) {
  const [tabs, setTabs] = useState([{ id: 1, title: 'Purchase Order #1' }]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [localParties, setLocalParties] = useState(parties);

  const [nextId, setNextId] = useState(2);

  const handleAddTab = () => {
    setTabs([...tabs, { id: nextId, title: `Purchase Order #${nextId}` }]);
    setActiveTabId(nextId);
    setNextId(nextId + 1);
  };

  const handleCloseTab = (id: number) => {
    const newTabs = tabs.filter(t => t.id !== id);
    if (newTabs.length === 0) {
      onClose();
    } else {
      setTabs(newTabs);
      if (activeTabId === id) {
        setActiveTabId(newTabs[newTabs.length - 1].id);
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] overflow-hidden text-sm font-sans flex flex-col z-50 absolute inset-0">
      {/* Header Tabs */}
      <div className="bg-slate-200 flex items-end pt-2 px-2 gap-1 overflow-x-auto border-b border-slate-300 shrink-0">
        {tabs.map((tab, idx) => (
          <div
            key={tab.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg cursor-pointer transition-colors ${
              activeTabId === tab.id
                ? 'bg-white text-blue-600 font-bold border-t-2 border-blue-600'
                : 'bg-slate-100 text-slate-600 hover:bg-white/60'
            }`}
            onClick={() => setActiveTabId(tab.id)}
          >
            <span>Purchase Order {idx + 1}</span>
            <X 
              className="w-3.5 h-3.5 hover:text-red-500 hover:bg-red-50 rounded" 
              onClick={(e) => { 
                e.stopPropagation(); 
                handleCloseTab(tab.id); 
              }} 
            />
          </div>
        ))}
        <div className="ml-2 pb-2">
          <button onClick={handleAddTab} className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="ml-auto flex items-center pr-2 mb-1">
           <button onClick={onClose} className="p-1 hover:bg-slate-300 rounded text-slate-500 font-bold">
             <X className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="flex-1 relative bg-white overflow-auto">
        {tabs.map(tab => (
          <div key={tab.id} className="absolute inset-0" style={{ display: activeTabId === tab.id ? 'flex' : 'none' }}>
            <PurchaseOrderForm
              isActive={activeTabId === tab.id}
              parties={parties}
              items={items}
              onMoreSettings={onMoreSettings}
              onSave={(order: any) => {
                onSave(order);
                handleCloseTab(tab.id);
              }}
              localParties={localParties}
              setLocalParties={setLocalParties}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
