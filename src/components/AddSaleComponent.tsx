import React, { useState } from 'react';
import { Settings, Plus, ChevronDown, Camera, FileText, Share2, Trash2, X } from 'lucide-react';
import { INDIAN_STATES } from '../constants';
import { Party, Item } from '../types';
import AddPartyModal from './AddPartyModal';
import { useUnits } from '../hooks/useUnits';
import { useTaxes } from '../hooks/useTaxes';

interface AddSaleComponentProps {
  onClose: () => void;
  parties: Party[];
  items: Item[];
  onCreateInvoice: (invoiceData: any) => Promise<boolean>;
  onAddParty: (party: Omit<Party, 'id' | 'createdAt' | 'balance'>) => Promise<boolean>;
  isTabbed?: boolean;
}

export default function AddSaleComponent({
  onClose,
  parties,
  items,
  onCreateInvoice,
  onAddParty,
  isTabbed
}: AddSaleComponentProps) {
  const [saleType, setSaleType] = useState<'credit' | 'cash'>('credit');
  const [partyId, setPartyId] = useState('');
  const [billingName, setBillingName] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  
  const [invoicePrefix, setInvoicePrefix] = useState('SBS/26-27');
  const [invoiceNumber, setInvoiceNumber] = useState('588');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentTerms, setPaymentTerms] = useState('Net 15');
  const [dueDate, setDueDate] = useState('');
  const [stateOfSupply, setStateOfSupply] = useState('Kerala');
  
  const [rows, setRows] = useState([{
    itemId: '',
    serialNo: '',
    qty: 1,
    unit: 'NONE',
    priceUnit: 0,
    priceType: 'With Tax',
    discount: 0,
    discountType: '%',
    tax: 'NONE',
    amount: 0
  }]);

  const [paymentType, setPaymentType] = useState('Cash');
  const [isAddPartyModalOpen, setIsAddPartyModalOpen] = useState(false);
  const [isCustomerDropdownOpen, setIsCustomerDropdownOpen] = useState(false);
  const [localParties, setLocalParties] = useState(parties);

  const [description, setDescription] = useState('');
  const [showDescription, setShowDescription] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [activeTaxDropdown, setActiveTaxDropdown] = useState<number | null>(null);
  const { units } = useUnits();
  const { taxGroups } = useTaxes();

  const resetForm = () => {
    setSaleType('credit');
    setPartyId('');
    setBillingName('');
    setPhoneNo('');
    setBillingAddress('');
    setInvoicePrefix('SBS/26-27');
    setInvoiceNumber('588');
    setInvoiceDate(new Date().toISOString().split('T')[0]);
    setPaymentTerms('Net 15');
    setDueDate('');
    setStateOfSupply('Kerala');
    setRows([{
      itemId: '', serialNo: '', qty: 1, unit: 'NONE', priceUnit: 0, priceType: 'With Tax', discount: 0, discountType: '%', tax: 'NONE', amount: 0
    }]);
    setPaymentType('Cash');
    setDescription('');
    setShowDescription(false);
    setImageFile(null);
    setDocumentFile(null);
  };

  const customers = localParties.filter(p => p.type === 'customer');

  const handleRowChange = (index: number, field: string, value: any) => {
    const newRows = [...rows];
    const row = newRows[index] as any;
    
    if (field === 'itemId') {
      const selectedItem = items.find(i => i.id === value);
      row.itemId = value;
      row.priceUnit = selectedItem ? selectedItem.salePrice : 0;
    } else {
      row[field] = value;
    }
    
    const base = row.qty * row.priceUnit;
    const disc = row.discountType === '%' ? base * (row.discount / 100) : row.discount;
    row.amount = base - disc;
    
    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, {
      itemId: '', serialNo: '', qty: 1, unit: 'NONE', priceUnit: 0, priceType: 'With Tax', discount: 0, discountType: '%', tax: 'NONE', amount: 0
    }]);
  };

  const removeRow = (index: number) => {
    if (rows.length === 1) return;
    const newRows = [...rows];
    newRows.splice(index, 1);
    setRows(newRows);
  };

  const handleSaveParty = async (partyData: any) => {
    const success = await onAddParty(partyData);
    if (success) {
      const newParty = { 
        id: Date.now().toString(), 
        name: partyData.name, 
        phone: partyData.phoneNo, 
        type: partyData.partyType === 'Customer' ? 'customer' as const : 'vendor' as const 
      } as any;
      setLocalParties([...localParties, newParty]);
      setPartyId(newParty.id);
      setIsAddPartyModalOpen(false);
      setIsCustomerDropdownOpen(false);
    }
    return success;
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] overflow-auto text-sm font-sans flex flex-col z-50 absolute inset-0 pb-20">
      {/* Header Tabs */}
      <div className="bg-white border-b border-slate-200 flex items-center pt-2 px-4 sticky top-0 z-40">
        <div className={`flex items-center gap-4 ${isTabbed ? '' : 'border-b-2 border-blue-500'} pb-2 px-2`}>
          {!isTabbed && <span className="font-bold text-slate-800 text-[15px]">Sale</span>}
          <div className="flex items-center gap-2 text-xs font-medium bg-slate-100 rounded-full p-1">
            <span className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${saleType === 'credit' ? 'text-slate-500' : 'bg-white shadow-sm text-slate-800'}`} onClick={() => setSaleType('cash')}>Cash</span>
            <div 
              className={`w-8 h-4 rounded-full bg-blue-500 relative cursor-pointer transition-colors ${saleType === 'credit' ? 'bg-blue-500' : 'bg-slate-300'}`}
              onClick={() => setSaleType(saleType === 'credit' ? 'cash' : 'credit')}
            >
              <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-all ${saleType === 'credit' ? 'left-4' : 'left-1'}`}></div>
            </div>
            <span className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${saleType === 'credit' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`} onClick={() => setSaleType('credit')}>Credit</span>
          </div>
        </div>
        {!isTabbed && (
          <div className="ml-4 pb-2">
            <button onClick={resetForm} className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
        {!isTabbed && (
          <div className="ml-auto flex items-center gap-2 pb-2">
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded text-slate-500 font-bold ml-2">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="p-4 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-4 rounded-md shadow-sm border border-slate-200">
          
          {/* Top Left Form */}
          <div className="col-span-1 lg:col-span-8 flex flex-wrap gap-4">
            
            <div className="w-full md:w-[220px] relative">
              <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1 z-10">Customer <span className="text-red-500">*</span></label>
              <div 
                className="border border-slate-300 rounded focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 flex items-center cursor-pointer bg-white h-[38px]"
                onClick={() => setIsCustomerDropdownOpen(!isCustomerDropdownOpen)}
              >
                <input 
                  className="w-full bg-transparent outline-none px-3 text-sm cursor-pointer" 
                  value={customers.find(c => c.id === partyId)?.name || ''}
                  onChange={() => {}}
                  placeholder="Select Customer"
                  readOnly
                />
                <ChevronDown className="w-4 h-4 mr-2 text-slate-500" />
              </div>
              
              {isCustomerDropdownOpen && (
                <div className="absolute top-[44px] left-0 w-[280px] bg-white border border-slate-200 shadow-lg rounded-md z-50 max-h-64 overflow-y-auto">
                  <div 
                    className="p-2 border-b border-slate-100 flex items-center gap-2 text-blue-600 hover:bg-slate-50 cursor-pointer font-medium"
                    onClick={() => {
                      setIsAddPartyModalOpen(true);
                      setIsCustomerDropdownOpen(false);
                    }}
                  >
                    <Plus className="w-4 h-4" /> Add Party
                  </div>
                  {customers.map(c => (
                    <div 
                      key={c.id} 
                      className="p-2 hover:bg-slate-50 cursor-pointer flex justify-between items-center border-b border-slate-50"
                      onClick={() => {
                        setPartyId(c.id);
                        setBillingName(c.name);
                        setPhoneNo(c.phone || '');
                        setBillingAddress(c.address || '');
                        setIsCustomerDropdownOpen(false);
                      }}
                    >
                      <div>
                        <div className="font-medium text-slate-800">{c.name}</div>
                        <div className="text-[10px] text-slate-500">{c.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full md:w-[220px] relative mt-2 md:mt-0">
              <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1 z-10">Billing Name(Optional)</label>
              <input 
                type="text"
                className="w-full border border-slate-300 rounded px-3 h-[38px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                value={billingName}
                onChange={(e) => setBillingName(e.target.value)}
              />
            </div>

            <div className="w-full md:w-[150px] relative mt-2 md:mt-0">
              <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1 z-10">Phone No.</label>
              <input 
                type="text"
                className="w-full border border-slate-300 rounded px-3 h-[38px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
              />
            </div>

            <div className="w-full md:w-[220px] relative mt-2">
              <textarea 
                className="w-full border border-slate-300 rounded p-3 h-20 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
                placeholder="Billing Address"
                value={billingAddress}
                onChange={(e) => setBillingAddress(e.target.value)}
              />
            </div>
          </div>

          {/* Top Right Form */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Invoice Number</span>
              <div className="flex gap-1">
                <select className="border border-slate-300 rounded text-xs px-2 py-1 outline-none text-blue-600 font-medium bg-slate-50"
                  value={invoicePrefix} onChange={(e) => setInvoicePrefix(e.target.value)}>
                  <option>SBS/26-</option>
                  <option>INV</option>
                </select>
                <input type="text" className="border border-slate-300 rounded w-16 text-xs px-2 py-1 outline-none" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} />
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Invoice Date</span>
              <div className="relative">
                <input type="date" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Time</span>
              <div className="relative">
                <input type="time" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" defaultValue="17:14" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Payment Terms</span>
              <select className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)}>
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Due on Receipt</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Due Date</span>
              <div className="relative">
                <input type="date" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">State of supply</span>
              <select className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={stateOfSupply} onChange={(e) => setStateOfSupply(e.target.value)}>
                <option value="">Select State</option>
                {INDIAN_STATES.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mt-4 bg-white border border-slate-200 rounded-md overflow-x-auto lg:overflow-visible shadow-sm">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase">
              <tr>
                <th className="py-2 px-3 text-center border-r border-slate-200">#</th>
                <th className="py-2 px-3 min-w-[200px] border-r border-slate-200">ITEM</th>
                <th className="py-2 px-3 border-r border-slate-200">SERIAL NO.</th>
                <th className="py-2 px-3 border-r border-slate-200">MRP</th>
                <th className="py-2 px-3 border-r border-slate-200">QTY</th>
                <th className="py-2 px-3 border-r border-slate-200">UNIT</th>
                <th className="py-2 px-3 min-w-[120px] border-r border-slate-200">
                  <div className="text-center">PRICE/UNIT</div>
                  <div className="text-center font-normal mt-1">
                    <select className="bg-transparent outline-none border border-slate-300 rounded px-1">
                      <option>With Tax</option>
                      <option>Without Tax</option>
                    </select>
                  </div>
                </th>
                <th className="py-2 px-3 min-w-[120px] border-r border-slate-200">
                  <div className="text-center border-b border-slate-200 pb-1 mb-1">DISCOUNT</div>
                  <div className="flex justify-between px-2">
                    <span>%</span>
                    <span>AMOUNT</span>
                  </div>
                </th>
                <th className="py-2 px-3 min-w-[120px] border-r border-slate-200">
                  <div className="text-center border-b border-slate-200 pb-1 mb-1">TAX</div>
                  <div className="flex justify-between px-2">
                    <span>%</span>
                    <span>AMOUNT</span>
                  </div>
                </th>
                <th className="py-2 px-3 text-right">AMOUNT</th>
                <th className="py-2 px-3 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {rows.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2 px-3 text-slate-400 text-center border-r border-slate-200">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => removeRow(index)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4"/></button>
                      <span>{index + 1}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <select 
                      className="w-full border-none bg-transparent outline-none font-medium text-slate-800"
                      value={row.itemId}
                      onChange={(e) => handleRowChange(index, 'itemId', e.target.value)}
                    >
                      <option value="">Select Item</option>
                      {items.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </select>
                  </td>
                  <td className="py-2 px-3 text-slate-400 text-center border-r border-slate-200"><Settings className="w-3.5 h-3.5 inline-block"/></td>
                  <td className="py-2 px-3 border-r border-slate-200"><input type="number" className="w-16 border-none bg-transparent outline-none" placeholder="0" /></td>
                  <td className="py-2 px-3 border-r border-slate-200"><input type="number" className="w-16 border-none bg-transparent outline-none" value={row.qty} onChange={(e) => handleRowChange(index, 'qty', Number(e.target.value))} /></td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <select className="border-none bg-transparent outline-none text-xs" value={row.unit} onChange={(e) => handleRowChange(index, 'unit', e.target.value)}>
                      <option value="NONE">NONE</option>
                      {units.map(u => (
                        <option key={u.id} value={u.shortName}>{u.shortName}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200"><input type="number" className="w-full border-none bg-transparent outline-none" value={row.priceUnit || ''} onChange={(e) => handleRowChange(index, 'priceUnit', Number(e.target.value))} placeholder="0" /></td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <div className="flex gap-2">
                      <input type="number" className="w-12 border-none bg-transparent outline-none text-right" placeholder="0" value={row.discountType === '%' ? row.discount : ''} onChange={(e) => { handleRowChange(index, 'discountType', '%'); handleRowChange(index, 'discount', Number(e.target.value)); }} />
                      <input type="number" className="w-16 border-none bg-transparent outline-none text-right" placeholder="0" value={row.discountType === 'AMOUNT' ? row.discount : ''} onChange={(e) => { handleRowChange(index, 'discountType', 'AMOUNT'); handleRowChange(index, 'discount', Number(e.target.value)); }} />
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
                  <td className="py-2 px-3 text-right font-medium text-slate-800">{row.amount.toFixed(2)}</td>
                  <td className="py-2 px-3 text-center">
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-slate-50 border-t border-slate-200 p-2 flex justify-between items-center px-4 text-xs font-semibold text-slate-600">
            <button onClick={addRow} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded bg-white shadow-sm transition-colors">+ ADD ROW</button>
            <div className="flex gap-16 mr-[80px]">
              <span>TOTAL</span>
              <span>{rows.reduce((s, r) => s + r.qty, 0)}</span>
              <span>{rows.reduce((s, r) => s + r.amount, 0).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20 bg-white p-4 rounded-md shadow-sm border border-slate-200">
          
          <div className="col-span-1 lg:col-span-4 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
              <h3 className="text-sm font-semibold text-slate-700 mb-2">Terms & Conditions</h3>
              <select className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm outline-none mb-2 bg-white">
                <option>Sale Invoice</option>
              </select>
              <textarea className="w-full border border-slate-300 rounded p-2 text-xs outline-none h-24 resize-none bg-white text-slate-600" defaultValue="1) Thanks for doing business with us!&#10;2) Goods once sold will not be taken back." />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-4 space-y-4 flex flex-col items-center pt-2">
            <div className="w-full max-w-[240px]">
              <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Payment Type</label>
              <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm outline-none" value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
                <option>Cash</option>
                <option>Bank</option>
                <option>Cheque</option>
              </select>
              <button className="text-blue-500 font-medium text-xs mt-2 flex items-center gap-1 hover:underline"><Plus className="w-3 h-3"/> Add Payment type</button>
            </div>
            
            <div className="w-full max-w-[240px] space-y-2 mt-4">
              {!showDescription ? (
                <button 
                  className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500 transition-colors"
                  onClick={() => setShowDescription(true)}
                >
                  <FileText className="w-3.5 h-3.5"/> ADD DESCRIPTION
                </button>
              ) : (
                <textarea 
                  className="w-full border border-slate-300 rounded p-2 text-xs outline-none h-20 resize-none bg-white text-slate-600"
                  placeholder="Enter description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              )}
              <label className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500 transition-colors cursor-pointer">
                <Camera className="w-3.5 h-3.5"/> 
                <span className="truncate max-w-[120px]">{imageFile ? imageFile.name : 'ADD IMAGE'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) setImageFile(e.target.files[0]); }} />
              </label>
              <label className="w-full border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded py-2 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500 transition-colors cursor-pointer">
                <FileText className="w-3.5 h-3.5"/> 
                <span className="truncate max-w-[120px]">{documentFile ? documentFile.name : 'ADD DOCUMENT'}</span>
                <input type="file" className="hidden" onChange={(e) => { if(e.target.files?.[0]) setDocumentFile(e.target.files[0]); }} />
              </label>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-4 pl-0 lg:pl-12 pt-2">
            <div className="space-y-3 max-w-[280px]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-slate-600 font-medium">Discount</span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input type="number" className="border border-slate-300 rounded pl-2 pr-6 py-1 w-20 text-right text-xs outline-none" placeholder="0" />
                    <span className="absolute right-2 top-1.5 text-[10px] text-slate-400">(%)</span>
                  </div>
                  <span className="text-slate-400">-</span>
                  <div className="relative">
                    <input type="number" className="border border-slate-300 rounded pl-2 pr-6 py-1 w-24 text-right text-xs outline-none" placeholder="0" />
                    <span className="absolute right-2 top-1.5 text-[10px] text-slate-400">(₹)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[13px] text-slate-600 font-medium">Shipping</span>
                <input type="number" className="border border-slate-300 rounded px-2 py-1 w-24 text-right text-xs outline-none" placeholder="0" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[13px] text-slate-600 font-medium">Loading</span>
                <input type="number" className="border border-slate-300 rounded px-2 py-1 w-24 text-right text-xs outline-none" placeholder="0" />
              </div>
              
              <div className="border-t border-slate-200 pt-3 mt-4">
                <div className="flex items-center justify-between bg-blue-50/50 p-2 rounded mb-2">
                  <span className="text-sm font-bold text-slate-800">Total</span>
                  <span className="text-sm font-bold text-slate-800">₹ {rows.reduce((s, r) => s + r.amount, 0).toFixed(2)}</span>
                </div>
                {saleType === 'cash' && (
                  <>
                    <div className="flex items-center justify-between p-1 px-2">
                      <span className="text-sm text-slate-600">Received</span>
                      <span className="text-sm font-medium text-slate-800">₹ {rows.reduce((s, r) => s + r.amount, 0).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between p-1 px-2">
                      <span className="text-sm text-slate-600">Balance</span>
                      <span className="text-sm font-medium text-slate-800">₹ 0.00</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Footer Fixed */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-64 bg-white border-t border-slate-200 p-3 px-6 flex justify-end gap-3 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button className="border border-blue-500 text-blue-600 px-4 py-1.5 rounded flex items-center gap-2 text-sm font-medium hover:bg-blue-50 transition-colors">
          <Share2 className="w-4 h-4"/> Share <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button 
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-1.5 rounded text-sm font-medium shadow-sm transition-colors"
          onClick={async () => {
            const success = await onCreateInvoice({
              partyId,
              items: rows.filter(r => r.itemId).map(r => ({
                itemId: r.itemId,
                name: items.find(i => i.id === r.itemId)?.name || '',
                quantity: r.qty,
                unitPrice: r.priceUnit,
                discount: r.discount,
                total: r.amount
              })),
              discount: 0,
              tax: 0,
              paidAmount: saleType === 'cash' ? rows.reduce((s, r) => s + r.amount, 0) : 0,
              notes: ''
            });
            if (success) onClose();
          }}
        >
          Save
        </button>
      </div>

      <AddPartyModal 
        isOpen={isAddPartyModalOpen} 
        onClose={() => setIsAddPartyModalOpen(false)} 
        onSave={handleSaveParty} 
      />
    </div>
  );
}
