import React, { useState } from 'react';
import { PlayCircle, ArrowLeft, Info, HelpCircle, Check, Settings, Plus, Search, Filter, X, Wallet, CreditCard, Users, ChevronRight, MoreVertical, Youtube } from 'lucide-react';

export default function LoyaltyPointsView() {
  type ViewState = 'landing' | 'setup' | 'dashboard' | 'edit_setup';
  const [viewState, setViewState] = useState<ViewState>('landing');
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showAddPartyModal, setShowAddPartyModal] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
  const [showSaveSuccessModal, setShowSaveSuccessModal] = useState(false);
  
  const [parties, setParties] = useState<any[]>([]);
  const [addPartyForm, setAddPartyForm] = useState({ phone: '', name: '', openingBalance: '' });
  
  const handleAddParty = () => {
    if (!addPartyForm.name && !addPartyForm.phone) return;
    setParties([...parties, { ...addPartyForm, earned: 0, claimed: 0, discount: 0, available: Number(addPartyForm.openingBalance) || 0, balance: 0 }]);
    setShowAddPartyModal(false);
    setAddPartyForm({ phone: '', name: '', openingBalance: '' });
  };
  
  // Step 1
  const [conversionAmount, setConversionAmount] = useState('');
  const [conversionPoints, setConversionPoints] = useState('1');
  const [minInvoiceValue, setMinInvoiceValue] = useState('');
  const [setPointExpiry, setSetPointExpiry] = useState(false);
  const [expiryDays, setExpiryDays] = useState('');
  const [showExpiryInfo, setShowExpiryInfo] = useState(false);

  // Step 2
  const [redemptionPoints, setRedemptionPoints] = useState('1');
  const [redemptionAmount, setRedemptionAmount] = useState('');
  const [maxInvoicePercent, setMaxInvoicePercent] = useState('');
  const [minRedemptionInvoice, setMinRedemptionInvoice] = useState('');

  if (viewState === 'landing') {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white p-8 overflow-y-auto">
        <h2 className="text-2xl text-slate-700 font-bold mb-12">Welcome to <span className="text-red-500">Kasho</span></h2>
        
        <div className="flex flex-col items-center max-w-2xl text-center">
          <div className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
            <div className="absolute inset-0 flex items-center justify-center">
               {/* Decorative arrows */}
               <svg viewBox="0 0 100 100" className="w-24 h-24 text-blue-300 transform -rotate-45">
                 <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                 <polygon points="50,2 62,10 50,18" fill="currentColor" />
               </svg>
               <svg viewBox="0 0 100 100" className="w-24 h-24 text-blue-300 transform rotate-[135deg] absolute">
                 <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                 <polygon points="50,2 62,10 50,18" fill="currentColor" />
               </svg>
               <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center z-10 text-white">
                 <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
               </div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Increase Repeat Users</h3>
          <p className="text-slate-500 mb-8 font-medium">Make users come to your stores again and again</p>
          
          <div className="flex gap-2 mb-12">
            <div className="w-8 h-1.5 bg-slate-300 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          
          <div className="flex items-center justify-between w-full max-w-lg mb-16 text-center">
             <div className="flex flex-col items-center relative flex-1">
                <div className="text-slate-400 font-bold mb-4">1</div>
                <div className="text-[11px] text-slate-500">Setup value for<br/>loyalty points</div>
             </div>
             <div className="flex-1 border-t-2 border-dashed border-slate-200 -mt-10"></div>
             <div className="flex flex-col items-center relative flex-1">
                <div className="text-slate-400 font-bold mb-4">2</div>
                <div className="text-[11px] text-slate-500">Configure redeeming<br/>these points</div>
             </div>
             <div className="flex-1 border-t-2 border-dashed border-slate-200 -mt-10"></div>
             <div className="flex flex-col items-center relative flex-1">
                <div className="text-slate-400 font-bold mb-4">3</div>
                <div className="text-[11px] text-slate-500">Reward customers<br/>with discounts</div>
             </div>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-auto">
            <button 
              onClick={() => setShowVideoModal(true)}
              className="flex items-center gap-2 text-red-500 border border-red-500 hover:bg-red-50 px-6 py-2 rounded-full font-bold transition-colors cursor-pointer"
            >
              <PlayCircle className="w-5 h-5" /> Watch Video
            </button>
            <button 
              onClick={() => setViewState('setup')}
              className="bg-red-600 hover:bg-red-700 text-white px-10 py-2.5 rounded-full font-bold transition-colors cursor-pointer"
            >
              Setup Now
            </button>
          </div>
        </div>

        {showVideoModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="flex justify-between items-center p-4 border-b border-slate-200">
                <h3 className="font-bold text-slate-800">How to Setup Loyalty Points</h3>
                <button onClick={() => setShowVideoModal(false)} className="text-slate-500 hover:text-slate-800 cursor-pointer text-xl font-bold">&times;</button>
              </div>
              <div className="p-4 aspect-video">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (viewState === 'dashboard') {
    return (
      <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center shrink-0">
          <h2 className="text-xl text-slate-700 font-bold">Loyalty Points</h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowAddPartyModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full font-bold text-sm transition-colors flex items-center shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1.5" /> Add Party
            </button>
            <button onClick={() => setShowSettingsDrawer(true)} className="text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[#eef5fd] rounded-lg p-6 relative overflow-hidden">
              <div className="flex items-center text-blue-600 font-bold text-[22px] mb-2">
                <Wallet className="w-5 h-5 mr-3" /> {parties.reduce((acc, p) => acc + (p.earned || 0), 0)}
              </div>
              <div className="text-[13px] text-slate-500 font-medium">Total reward points awarded</div>
              <div className="absolute -top-4 -right-4 text-blue-100/50">
                <Check className="w-24 h-24" />
              </div>
            </div>
            
            <div className="bg-[#fff0f0] rounded-lg p-6 relative overflow-hidden">
              <div className="flex items-center text-red-600 font-bold text-[22px] mb-2">
                <CreditCard className="w-5 h-5 mr-3" /> ₹ {parties.reduce((acc, p) => acc + (p.discount || 0), 0).toFixed(2)}
              </div>
              <div className="text-[13px] text-slate-500 font-medium">Total amount given as discount</div>
            </div>

            <div className="bg-[#ebfbf3] rounded-lg p-6 relative overflow-hidden">
              <div className="flex items-center text-[#10b981] font-bold text-[22px] mb-2">
                <Users className="w-5 h-5 mr-3" /> {parties.filter(p => p.available > 0).length}
              </div>
              <div className="text-[13px] text-slate-500 font-medium">Total parties with active points</div>
            </div>
          </div>

          {/* Table Area */}
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col min-h-[400px]">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-700">Party Details</h3>
              {parties.length > 0 && (
                <div className="relative w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input type="text" placeholder="Search by name/phone" className="w-full border border-slate-300 rounded-full pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500 bg-white" />
                </div>
              )}
            </div>

            {parties.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-white h-full my-auto">
                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center z-10 text-white">
                    <Search className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No Parties</h3>
                <p className="text-slate-500 text-sm mb-6 font-medium">You haven't added any parties yet</p>
                <button 
                  onClick={() => setShowAddPartyModal(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold text-sm transition-colors flex items-center shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4 mr-2" /> Add Party
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                    <tr>
                      <th className="py-4 px-6">Party Name</th>
                      <th className="py-4 px-6"><div className="flex items-center gap-2">Points Earned <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" /></div></th>
                      <th className="py-4 px-6"><div className="flex items-center gap-2">Points Claimed <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" /></div></th>
                      <th className="py-4 px-6"><div className="flex items-center gap-2">Total Discount Clai... <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" /></div></th>
                      <th className="py-4 px-6"><div className="flex items-center gap-2">Available Points <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" /></div></th>
                      <th className="py-4 px-6"><div className="flex items-center gap-2">Party Balance <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" /></div></th>
                      <th className="py-4 px-6 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {parties.map((party, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="py-4 px-6 font-medium text-slate-800">{party.name || party.phone}</td>
                        <td className="py-4 px-6 text-slate-700">{party.earned}</td>
                        <td className="py-4 px-6 text-slate-700">{party.claimed}</td>
                        <td className="py-4 px-6 text-slate-700">₹ {party.discount.toFixed(2)}</td>
                        <td className="py-4 px-6 text-slate-700">{party.available}</td>
                        <td className="py-4 px-6 text-slate-700">
                          <span className="text-green-600 font-bold flex items-center w-fit">
                            ₹ {party.balance.toFixed(2)} <ChevronRight className="w-3 h-3 ml-1 transform -rotate-45" />
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center text-slate-400">
                          <button className="hover:text-slate-600 p-1 cursor-pointer"><Settings className="w-4 h-4" /></button>
                          <button className="hover:text-slate-600 p-1 cursor-pointer ml-2"><ChevronRight className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Add Party Modal */}
        {showAddPartyModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-[420px] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="flex justify-between items-center p-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-800">Add Party</h3>
                <button onClick={() => setShowAddPartyModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 mb-1.5">Party Mobile Number</label>
                  <input 
                    type="text" 
                    className="w-full border border-blue-400 rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500" 
                    value={addPartyForm.phone}
                    onChange={(e) => setAddPartyForm({...addPartyForm, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 mb-1.5">Party Name</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500" 
                    value={addPartyForm.name}
                    onChange={(e) => setAddPartyForm({...addPartyForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 mb-1.5">Loyalty Points Opening Balance</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500" 
                    value={addPartyForm.openingBalance}
                    onChange={(e) => setAddPartyForm({...addPartyForm, openingBalance: e.target.value})}
                  />
                </div>
              </div>
              <div className="p-4 flex justify-end gap-3 pt-2">
                <button 
                  onClick={() => setShowAddPartyModal(false)} 
                  className="px-6 py-2 rounded-full text-slate-500 font-bold hover:bg-slate-100 transition-colors text-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAddParty}
                  className="px-8 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Add Party
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Settings Drawer */}
        {showSettingsDrawer && (
          <div className="fixed inset-0 z-[100] flex justify-end bg-black/20 backdrop-blur-sm transition-opacity">
            <div className="bg-white w-full max-w-[340px] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
              <div className="flex justify-between items-center p-5 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-800">Loyalty Points Settings</h3>
                <button onClick={() => setShowSettingsDrawer(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-0">
                <div className="flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-slate-700">Enable Loyalty Points</span>
                    <Info className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="w-10 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                  </div>
                </div>

                <div 
                  className="flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-100 cursor-pointer"
                  onClick={() => {
                    setShowSettingsDrawer(false);
                    setViewState('edit_setup');
                    setCurrentStep(1);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-slate-700">Edit Loyalty Setup</span>
                    <Info className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>

                <div className="flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-slate-700">Watch Tutorial</span>
                    <Youtube className="w-5 h-5 text-red-500" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const isEditMode = viewState === 'edit_setup';

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center px-6 py-4 border-b border-slate-200 shrink-0">
        <button onClick={() => setViewState(isEditMode ? 'dashboard' : 'landing')} className="mr-4 text-slate-500 hover:text-slate-800 cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg text-slate-700 font-medium">
          {isEditMode ? 'Reward System Setup' : 'Loyalty Points Setup'}
        </h2>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left side illustration */}
        <div className="hidden lg:flex w-1/3 bg-[#fffaf0] items-center justify-center border-r border-slate-100 relative">
          {/* Simple placeholder illustration replacing the image */}
          <div className="w-64 h-96 bg-amber-100/50 rounded-3xl relative flex items-center justify-center border-4 border-white shadow-xl overflow-hidden">
             <div className="w-48 h-full bg-amber-200/50 rounded-2xl mx-auto flex flex-col justify-end p-4">
                <div className="w-full h-24 bg-red-800/10 rounded-xl mb-4"></div>
             </div>
             <div className="absolute right-[-20px] bottom-20 w-32 h-32 bg-amber-400 rounded-full opacity-80 flex items-center justify-center shadow-lg border-2 border-white">
                <span className="text-white text-4xl font-bold">₹</span>
             </div>
             <div className="absolute left-[-10px] top-32 w-16 h-16 bg-amber-400 rounded-full opacity-60 flex items-center justify-center shadow-md border-2 border-white">
                <span className="text-white text-xl font-bold">₹</span>
             </div>
          </div>
        </div>

        {/* Right side form */}
        <div className="flex-1 p-8 lg:p-12 overflow-y-auto relative">
          <div className="max-w-2xl mx-auto">
            {/* Steps indicator */}
            {!isEditMode && (
              <div className="flex items-center mb-12">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentStep(1)}>
                  {currentStep === 1 ? (
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">1</div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#10b981] text-white flex items-center justify-center">
                      <Check className="w-5 h-5" strokeWidth={3} />
                    </div>
                  )}
                  <span className="text-slate-800 font-bold text-sm">Reward Setup</span>
                </div>
                <div className="flex-1 border-t border-slate-200 mx-4"></div>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${currentStep === 2 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>2</div>
                  <span className={`font-medium text-sm ${currentStep === 2 ? 'text-slate-800 font-bold' : 'text-slate-400'}`}>Redeem Setup</span>
                </div>
              </div>
            )}

            {(isEditMode || currentStep === 1) && (
              <div className={isEditMode ? "mb-12" : ""}>
                <h3 className="text-xl font-bold text-slate-800 mb-8">Reward Setup</h3>
                <div className="space-y-8">
                  <div>
                    <label className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600 mb-2">
                      Loyalty Point Conversion <span className="text-red-500">*</span>
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="relative w-48">
                        <span className="absolute left-3 top-2.5 text-blue-500 font-medium">₹</span>
                        <input 
                          type="text" 
                          placeholder="Enter Amount" 
                          value={conversionAmount}
                          onChange={(e) => setConversionAmount(e.target.value)}
                          className="w-full border border-blue-400 rounded-md pl-8 pr-3 py-2 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <span className="text-slate-500 font-bold">=</span>
                      <div className="relative w-48">
                        <input 
                          type="text" 
                          placeholder="Enter Points" 
                          value={conversionPoints}
                          onChange={(e) => setConversionPoints(e.target.value)}
                          className="w-full bg-[#fdf5e6] border border-amber-200 rounded-md pl-4 pr-16 py-2.5 text-sm font-bold text-amber-800 outline-none cursor-default"
                          readOnly
                        />
                        <span className="absolute right-4 top-2.5 text-amber-700 font-bold">Point</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">Award a loyalty point to your customers for every ₹ {conversionAmount || '1'} spent on sale transactions.</p>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-slate-600 mb-2">
                      Minimum Value of Invoice for Earning Points
                    </label>
                    <div className="relative w-72">
                      <input 
                        type="text" 
                        placeholder="Enter Amount" 
                        value={minInvoiceValue}
                        onChange={(e) => setMinInvoiceValue(e.target.value)}
                        className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-400"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">Customers must spend above ₹ {minInvoiceValue || '0'} to get Loyalty points in each transaction.</p>
                  </div>

                  <div className="relative pt-2">
                    <label className="flex items-center gap-2 cursor-pointer relative inline-flex">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 border-slate-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                        checked={setPointExpiry}
                        onChange={(e) => setSetPointExpiry(e.target.checked)}
                      />
                      <span className="text-sm font-bold text-slate-700">Set Point Expiry <span className="text-red-500">*</span></span>
                      <HelpCircle 
                        className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-help" 
                        onMouseEnter={() => setShowExpiryInfo(true)}
                        onMouseLeave={() => setShowExpiryInfo(false)}
                      />
                    </label>
                    
                    {/* Custom Tooltip */}
                    {showExpiryInfo && (
                      <div className="absolute top-8 left-6 w-80 bg-[#4a4a4a] text-white p-4 rounded-md shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100">
                        <div className="absolute -top-2 left-6 w-4 h-4 bg-[#4a4a4a] transform rotate-45"></div>
                        <h4 className="font-bold mb-2">Point expiry</h4>
                        <p className="font-bold mb-1">What is this?</p>
                        <p className="text-sm leading-relaxed text-slate-200">
                          You can choose to setup an expiry window for the awarded loyalty points. In case you keep the expiry validity as 30 days, then any loyalty point that the user earns will not be usable after 30 days.
                        </p>
                      </div>
                    )}

                    {setPointExpiry && (
                      <div className="mt-4">
                        <div className="relative w-full max-w-sm">
                          <input 
                            type="text" 
                            placeholder="Enter Days" 
                            value={expiryDays}
                            onChange={(e) => setExpiryDays(e.target.value)}
                            className="w-full border border-slate-300 rounded-md pl-3 pr-16 py-2 text-sm text-slate-700 outline-none focus:border-blue-400"
                          />
                          <span className="absolute right-3 top-2 text-sm text-slate-500">Days</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-2">Points awarded will expire after the specified period.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {(isEditMode || currentStep === 2) && (
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-8">Redeem Setup</h3>
                <div className="space-y-8">
                  <div>
                    <label className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600 mb-2">
                      Redemption Value <span className="text-red-500">*</span>
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="relative w-48">
                        <input 
                          type="text" 
                          placeholder="Enter Points" 
                          value={redemptionPoints}
                          onChange={(e) => setRedemptionPoints(e.target.value)}
                          className="w-full bg-[#fdf5e6] border border-amber-200 rounded-md pl-4 pr-16 py-2.5 text-sm font-bold text-amber-800 outline-none cursor-default"
                          readOnly
                        />
                        <span className="absolute right-4 top-2.5 text-amber-700 font-bold">Point</span>
                      </div>
                      <span className="text-slate-500 font-bold">=</span>
                      <div className="relative w-48">
                        <span className="absolute left-3 top-2.5 text-blue-500 font-medium">₹</span>
                        <input 
                          type="text" 
                          placeholder="Enter Amount" 
                          value={redemptionAmount}
                          onChange={(e) => setRedemptionAmount(e.target.value)}
                          className="w-full border border-blue-400 rounded-md pl-8 pr-3 py-2 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {redemptionAmount ? `Each loyalty point will give the user discount of ₹ ${redemptionAmount}` : 'Define the value of each Loyalty point for claiming discount.'}
                    </p>
                  </div>

                  <div className="border-t border-slate-200"></div>

                  <div>
                    <label className="block text-[13px] font-medium text-slate-600 mb-2">
                      Maximum % of Invoice Value
                    </label>
                    <div className="relative w-full max-w-sm">
                      <input 
                        type="text" 
                        placeholder="Maximum % of Invoice Value" 
                        value={maxInvoicePercent}
                        onChange={(e) => setMaxInvoicePercent(e.target.value)}
                        className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-400"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {maxInvoicePercent ? `Maximum Loyalty discount redeemed will be ${maxInvoicePercent}% of invoice value.` : 'Maximum Loyalty discount redeemed will be the specified % of invoice value.'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-slate-600 mb-2">
                      Minimum Invoice Value Needed to Start Redemption
                    </label>
                    <div className="relative w-full max-w-sm">
                      <input 
                        type="text" 
                        placeholder="Enter Amount" 
                        value={minRedemptionInvoice}
                        onChange={(e) => setMinRedemptionInvoice(e.target.value)}
                        className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-400"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {minRedemptionInvoice ? `Invoices below ₹ ${minRedemptionInvoice} will not be able to redeem any loyalty discount.` : 'Invoices below the given amount will not be able to redeem any loyalty discount.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer sticky bottom */}
      <div className="border-t border-slate-200 bg-white p-4 flex justify-end shrink-0">
        {isEditMode ? (
          <button 
            onClick={() => {
              setShowSaveSuccessModal(true);
              setTimeout(() => {
                setShowSaveSuccessModal(false);
                setViewState('dashboard');
              }, 1500);
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-2.5 rounded-full font-bold text-sm transition-colors shadow-sm cursor-pointer"
          >
            Save
          </button>
        ) : currentStep === 1 ? (
          <button 
            onClick={() => setCurrentStep(2)}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-full font-bold text-sm transition-colors shadow-sm cursor-pointer"
          >
            Proceed
          </button>
        ) : (
          <button 
            onClick={() => {
              setViewState('dashboard');
              setCurrentStep(1);
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-full font-bold text-sm transition-colors shadow-sm cursor-pointer"
          >
            Finish Setup
          </button>
        )}
      </div>

      {showSaveSuccessModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[110] backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 flex flex-col items-center text-center animate-in zoom-in-95 duration-200 w-full max-w-sm">
            <div className="w-24 h-24 bg-[#4ade80] rounded-full flex items-center justify-center mb-6">
              <Check className="w-12 h-12 text-white" strokeWidth={3} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Hold Back! Preparing your Program...</h3>
            <p className="text-slate-500 font-medium text-sm">Wait a second, We'll take it from here</p>
          </div>
        </div>
      )}
    </div>
  );
}
