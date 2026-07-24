import React, { useState } from 'react';
import { Settings, X, Info, Plus, Eye } from 'lucide-react';
import { Party, PartyType } from '../types';

interface AddPartyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (party: Omit<Party, 'id' | 'createdAt'>) => Promise<boolean>;
  initialData?: Party | null;
}

export default function AddPartyModal({ isOpen, onClose, onSave, initialData }: AddPartyModalProps) {
  const [activeTab, setActiveTab] = useState<'gst' | 'credit' | 'additional'>('gst');

  // Form State
  const [name, setName] = useState(initialData?.name || '');
  const [gstin, setGstin] = useState(initialData?.gstin || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [partyGroup, setPartyGroup] = useState(initialData?.partyGroup || '');

  // GST & Address Tab
  const [gstType, setGstType] = useState(initialData?.gstType || 'Unregistered/Consumer');
  const [state, setState] = useState(initialData?.state || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [billingAddress, setBillingAddress] = useState(initialData?.address || '');

  // Credit & Balance Tab
  const [balance, setBalance] = useState(initialData ? Math.abs(initialData.balance).toString() : '');
  const [balanceType, setBalanceType] = useState<'toPay' | 'toReceive'>(
    initialData && initialData.balance < 0 ? 'toPay' : 'toReceive'
  );
  const [asOfDate, setAsOfDate] = useState(initialData?.asOfDate || '2026-04-01');
  const [isAsOfDateFocused, setIsAsOfDateFocused] = useState(false);
  const [creditLimitEnabled, setCreditLimitEnabled] = useState(!!initialData?.creditLimit);
  const [creditLimit, setCreditLimit] = useState(initialData?.creditLimit?.toString() || '');

  // Additional Fields Tab
  const [additionalFields, setAdditionalFields] = useState([
    { enabled: false, name: '', placeholder: 'Additional Field 1 Name', value: '', showInPrint: false },
    { enabled: false, name: '', placeholder: 'Additional Field 2 Name', value: '', showInPrint: false },
    { enabled: false, name: '', placeholder: 'Additional Field 3 Name', value: '', showInPrint: false },
    { enabled: false, name: '', placeholder: 'Additional Field 4 Name', value: '', showInPrint: false, isDate: true },
  ]);

  if (!isOpen) return null;

  const handleSubmit = async (e?: React.FormEvent, isNew = false) => {
    if (e) e.preventDefault();
    if (!name.trim()) return;

    let finalBalance = Number(balance) || 0;
    if (balanceType === 'toPay') {
      finalBalance = -finalBalance;
    }

    const partyData: Omit<Party, 'id' | 'createdAt'> = {
      name,
      phone,
      email,
      type: 'customer',
      balance: finalBalance,
      address: billingAddress,
      gstin,
      partyGroup,
      gstType,
      state,
      asOfDate,
      creditLimit: creditLimitEnabled ? Number(creditLimit) || undefined : undefined
    };

    const success = await onSave(partyData);
    if (success && !isNew) {
      onClose();
    } else if (success && isNew) {
      // Reset form
      setName('');
      setGstin('');
      setPhone('');
      setPartyGroup('');
      setGstType('Unregistered/Consumer');
      setState('');
      setEmail('');
      setBillingAddress('');
      setBalance('');
      setBalanceType('toReceive');
      setCreditLimitEnabled(false);
      setCreditLimit('');
      setActiveTab('gst');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[850px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
          <h2 className="text-[17px] font-bold text-slate-700">Add Party</h2>
          <div className="flex items-center gap-3">
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto bg-white flex flex-col">
          <div className="px-6 py-5 space-y-5">

            {/* Top Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Party Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700 placeholder-slate-400"
                  required
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="GSTIN"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700 placeholder-slate-400"
                />
                <Info className="w-4 h-4 text-slate-300 absolute right-2.5 top-2.5" />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-700 placeholder-slate-400"
                />
              </div>
            </div>

            <div className="w-full md:w-[32%]">
              <select
                value={partyGroup}
                onChange={(e) => setPartyGroup(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-sm text-slate-500 bg-white"
              >
                <option value="" disabled hidden>Party Group</option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>

            {/* Tabs Header */}
            <div className="flex items-center gap-8 border-b border-slate-200 mt-2">
              <button
                onClick={() => setActiveTab('gst')}
                className={`pb-2.5 text-[13px] font-bold transition-colors border-b-2 relative top-[1px] ${activeTab === 'gst' ? 'text-blue-500 border-blue-500' : 'text-slate-400 border-transparent hover:text-slate-600'
                  }`}
              >
                GST & Address
              </button>
              <button
                onClick={() => setActiveTab('credit')}
                className={`pb-2.5 text-[13px] font-bold transition-colors border-b-2 relative top-[1px] ${activeTab === 'credit' ? 'text-blue-500 border-blue-500' : 'text-slate-400 border-transparent hover:text-slate-600'
                  }`}
              >
                Credit & Balance
              </button>
              <button
                onClick={() => setActiveTab('additional')}
                className={`pb-2.5 text-[13px] font-bold transition-colors border-b-2 relative top-[1px] ${activeTab === 'additional' ? 'text-blue-500 border-blue-500' : 'text-slate-400 border-transparent hover:text-slate-600'
                  }`}
              >
                Additional Fields
              </button>
            </div>

            {/* Tabs Content */}
            <div className="pt-3 pb-6 min-h-[220px]">

              {/* GST & Address Tab */}
              {activeTab === 'gst' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Left Column */}
                  <div className="space-y-4 max-w-[280px]">
                    <div className="relative pt-1.5">
                      <fieldset className="group border border-slate-200 rounded-md px-3 pb-2 pt-1 focus-within:border-blue-500">
                        <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">GST Type</legend>
                        <select
                          value={gstType}
                          onChange={(e) => setGstType(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium bg-white text-slate-700"
                        >
                          <option value="Unregistered/Consumer">Unregistered/Consumer</option>
                          <option value="Registered Business">Registered Business</option>
                        </select>
                      </fieldset>
                    </div>
                    <div>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-[13px] bg-white text-slate-400"
                      >
                        <option value="" disabled hidden>State</option>
                        <option value="Maharashtra" className="text-slate-700">Maharashtra</option>
                        <option value="Delhi" className="text-slate-700">Delhi</option>
                        <option value="Karnataka" className="text-slate-700">Karnataka</option>
                      </select>
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email ID"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-[13px] placeholder-slate-400 text-slate-700"
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[13px] font-bold text-slate-600 block">Billing Address</label>
                      <textarea
                        rows={3}
                        placeholder="Billing Address"
                        value={billingAddress}
                        onChange={(e) => setBillingAddress(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md outline-none focus:border-blue-500 text-[13px] placeholder-slate-400 text-slate-700 resize-none"
                      />
                      <div className="flex justify-end pr-1">
                        <button className="text-[11px] text-blue-500 flex items-center gap-1 font-bold mt-1">
                          <Eye className="w-3.5 h-3.5" /> Show Detailed Address
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[13px] font-bold text-slate-600 block">Shipping Address</label>
                      <div className="pt-1">
                        <button className="text-[13px] text-blue-500 flex items-center gap-1 font-medium hover:underline">
                          <Plus className="w-3.5 h-3.5" /> Enable Shipping Address
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Credit & Balance Tab */}
              {activeTab === 'credit' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr] gap-6 max-w-xl">
                    <div className="relative pt-1.5">
                      <fieldset className="group border border-slate-200 rounded-md px-3 pb-2 pt-1 focus-within:border-blue-500">
                        <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">Opening Balance</legend>
                        <input
                          type="number"
                          value={balance}
                          onChange={(e) => setBalance(e.target.value)}
                          className="w-full outline-none text-[13px] text-slate-700"
                          placeholder="1000"
                        />
                      </fieldset>

                      {/* Radio buttons for Pay / Receive */}
                      <div className="flex items-center gap-4 mt-4 px-1">
                        <label className="flex items-center gap-2 text-[13px] font-medium text-slate-600 cursor-pointer">
                          <input
                            type="radio"
                            name="balanceType"
                            className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-slate-300"
                            checked={balanceType === 'toPay'}
                            onChange={() => setBalanceType('toPay')}
                          />
                          To Pay
                        </label>
                        <label className="flex items-center gap-2 text-[13px] font-medium text-slate-600 cursor-pointer">
                          <input
                            type="radio"
                            name="balanceType"
                            className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-slate-300"
                            checked={balanceType === 'toReceive'}
                            onChange={() => setBalanceType('toReceive')}
                          />
                          <span className="text-teal-700">To Receive</span>
                        </label>
                      </div>
                    </div>
                    <div className="relative pt-1.5">
                      <fieldset className="group border border-slate-200 rounded-md px-3 pb-2 pt-1 focus-within:border-blue-500">
                        <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">As Of Date</legend>
                        <input
                          type={isAsOfDateFocused ? "date" : "text"}
                          value={isAsOfDateFocused ? asOfDate : (asOfDate ? asOfDate.split('-').reverse().join('/') : '')}
                          onFocus={() => setIsAsOfDateFocused(true)}
                          onBlur={() => setIsAsOfDateFocused(false)}
                          onChange={(e) => setAsOfDate(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-700 bg-white"
                          placeholder="DD/MM/YYYY"
                        />
                      </fieldset>
                    </div>
                  </div>

                  <div className="pt-3">
                    <div className="flex items-center gap-1 mb-2">
                      <label className="text-[13px] font-bold text-slate-600">Credit Limit</label>
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`text-[13px] font-bold ${!creditLimitEnabled ? 'text-slate-600' : 'text-slate-400'}`}>No Limit</span>

                      {/* Toggle Switch */}
                      <button
                        onClick={() => setCreditLimitEnabled(!creditLimitEnabled)}
                        className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors focus:outline-none ${creditLimitEnabled ? 'bg-blue-500' : 'bg-blue-100'}`}
                      >
                        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${creditLimitEnabled ? 'translate-x-[18px]' : 'translate-x-[2px]'}`} />
                      </button>

                      <span className={`text-[13px] font-bold ${creditLimitEnabled ? 'text-blue-500' : 'text-slate-600'}`}>Custom Limit</span>
                    </div>

                    {creditLimitEnabled && (
                      <div className="mt-4 max-w-[200px] relative pt-1.5">
                        <fieldset className="group border border-slate-300 rounded-md px-3 pb-2 pt-1 focus-within:border-blue-500">
                          <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">Credit Limit</legend>
                          <input
                            type="number"
                            value={creditLimit}
                            onChange={(e) => setCreditLimit(e.target.value)}
                            className="w-full outline-none text-[13px] text-slate-700"
                            placeholder="100000"
                          />
                        </fieldset>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Fields Tab */}
              {activeTab === 'additional' && (
                <div className="max-w-3xl space-y-5">
                  {additionalFields.map((field, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={field.enabled}
                        onChange={(e) => {
                          const newFields = [...additionalFields];
                          newFields[idx].enabled = e.target.checked;
                          setAdditionalFields(newFields);
                        }}
                        className="w-4 h-4 mt-2.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />

                      {field.enabled ? (
                        <div className="flex-1 flex flex-col gap-2">
                          <div className="flex flex-col sm:flex-row gap-4">
                            {/* Left Input: Field Name */}
                            <div className="flex-1 relative pt-1.5">
                              <fieldset className="group border border-slate-300 rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500">
                                <legend className="text-[11px] text-slate-400 group-focus-within:text-blue-500 px-1">{field.placeholder}</legend>
                                <input
                                  type="text"
                                  value={field.name}
                                  onChange={(e) => {
                                    const newFields = [...additionalFields];
                                    newFields[idx].name = e.target.value;
                                    setAdditionalFields(newFields);
                                  }}
                                  placeholder={field.placeholder}
                                  className="w-full outline-none text-[13px] text-slate-700 bg-transparent"
                                />
                              </fieldset>
                            </div>

                            {/* Right Input: Field Value */}
                            <div className="flex-1 relative pt-1.5">
                              <fieldset className={`group border rounded-md px-3 pb-1.5 pt-1 focus-within:border-blue-500 ${field.value ? 'border-blue-400' : 'border-slate-300'}`}>
                                <legend className={`text-[11px] px-1 group-focus-within:text-blue-500 ${field.value ? 'text-blue-500' : 'text-slate-400'}`}>
                                  {field.name ? `Enter Value for ${field.name}` : 'Enter Value'}
                                </legend>
                                <input
                                  type={field.isDate ? "date" : "text"}
                                  value={field.value}
                                  onChange={(e) => {
                                    const newFields = [...additionalFields];
                                    newFields[idx].value = e.target.value;
                                    setAdditionalFields(newFields);
                                  }}
                                  className="w-full outline-none text-[13px] text-slate-700 bg-transparent"
                                />
                              </fieldset>
                            </div>
                          </div>

                          {/* Show In Print Toggle */}
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[12px] font-bold text-slate-600">Show In Print</span>
                            <button
                              onClick={() => {
                                const newFields = [...additionalFields];
                                newFields[idx].showInPrint = !newFields[idx].showInPrint;
                                setAdditionalFields(newFields);
                              }}
                              className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors focus:outline-none ${field.showInPrint ? 'bg-[#5b6bb9]' : 'bg-slate-300'}`}
                            >
                              <span className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${field.showInPrint ? 'translate-x-[18px]' : 'translate-x-[2px]'}`} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex gap-2 mt-1">
                          <input
                            type="text"
                            value={field.name}
                            readOnly
                            placeholder={field.placeholder}
                            className="w-full sm:w-[280px] px-3 py-1.5 border border-slate-200 rounded-md outline-none text-[13px] font-medium text-slate-400 bg-white"
                          />
                          {field.isDate && (
                            <div className="relative shrink-0 w-28 border border-slate-200 rounded-md flex items-center justify-between px-3 bg-white">
                              <span className="text-[13px] text-slate-400 font-medium">dd/mm/yy</span>
                              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-t-[4px] border-t-slate-400 border-r-[3px] border-r-transparent"></div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white shrink-0">
          <button
            onClick={() => handleSubmit(undefined, true)}
            className="px-4 py-1.5 text-[13px] font-bold text-blue-500 border border-slate-200 rounded-lg hover:border-blue-500 transition-colors"
          >
            Save & New
          </button>
          <button
            onClick={(e) => handleSubmit(e, false)}
            className="px-6 py-1.5 text-[13px] font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
