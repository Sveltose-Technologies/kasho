import React, { useState } from 'react';
import { Search, ChevronDown, CheckSquare, Square, FileText, Smartphone, Calculator, Plus, X, Settings as SettingsIcon, Image as ImageIcon, Circle, CheckCircle2, Edit3, Check, Trash2 } from 'lucide-react';
import { useTaxes } from '../hooks/useTaxes';

const SETTINGS_TABS = [
  'GENERAL',
  'TRANSACTION',
  'PRINT',
  'TAXES & GST',
  'TRANSACTION MESSAGE',
  'PARTY',
  'ITEM',
  'SERVICE REMINDERS',
  // 'ACCOUNTING',
  // 'MULTI CURRENCY'
];

interface SettingsViewProps {
  loyaltyEnabled?: boolean;
  godownEnabled?: boolean;
  onChangeLoyalty?: (enabled: boolean) => void;
  onChangeGodown?: (enabled: boolean) => void;
  onExploreLoyalty?: () => void;
  onClose?: () => void;
}

export default function SettingsView({ loyaltyEnabled = false, godownEnabled = true, onChangeLoyalty, onChangeGodown, onExploreLoyalty, onClose }: SettingsViewProps = {}) {
  const [activeTab, setActiveTab] = useState('GENERAL');

  // Modal states
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [showEditFirmModal, setShowEditFirmModal] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [showLoyaltyModal, setShowLoyaltyModal] = useState(false);

  // General settings state (mocked)
  const [enablePasscode, setEnablePasscode] = useState(false);
  const [gstinNumber, setGstinNumber] = useState(true);
  const [stopSaleOnNegativeStock, setStopSaleOnNegativeStock] = useState(false);
  const [blockNewItems, setBlockNewItems] = useState(false);
  const [blockNewParties, setBlockNewParties] = useState(false);
  const [estimateQuotation, setEstimateQuotation] = useState(true);
  const [proformaInvoice, setProformaInvoice] = useState(true);
  const [salePurchaseOrder, setSalePurchaseOrder] = useState(true);
  const [otherIncome, setOtherIncome] = useState(false);
  const [fixedAssets, setFixedAssets] = useState(false);
  const [deliveryChallan, setDeliveryChallan] = useState(true);
  const [goodsReturnOnChallan, setGoodsReturnOnChallan] = useState(true);
  const [printAmountOnChallan, setPrintAmountOnChallan] = useState(false);
  const [multiFirm, setMultiFirm] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);
  const [auditTrail, setAuditTrail] = useState(true);

  // Transaction Settings State
  const [txInvoiceBillNo, setTxInvoiceBillNo] = useState(true);
  const [txAddTime, setTxAddTime] = useState(false);
  const [txCashSale, setTxCashSale] = useState(false);
  const [txBillingName, setTxBillingName] = useState(false);
  const [txCustomerPO, setTxCustomerPO] = useState(false);
  const [txIncExcTax, setTxIncExcTax] = useState(true);
  const [txDisplayPurchase, setTxDisplayPurchase] = useState(true);
  const [txShowLast5Sale, setTxShowLast5Sale] = useState(false);
  const [txShowLast5Purchase, setTxShowLast5Purchase] = useState(false);
  const [txFreeItemQty, setTxFreeItemQty] = useState(false);
  const [txCount, setTxCount] = useState(false);
  const [txTxnWiseTax, setTxTxnWiseTax] = useState(false);
  const [txTxnWiseDiscount, setTxTxnWiseDiscount] = useState(false);
  const [txRoundOff, setTxRoundOff] = useState(true);
  const [txEway, setTxEway] = useState(false);
  const [txQuickEntry, setTxQuickEntry] = useState(false);
  const [txDoNotShowPreview, setTxDoNotShowPreview] = useState(false);
  const [txRepeatInvoices, setTxRepeatInvoices] = useState(false);
  const [txEnablePasscodeTx, setTxEnablePasscodeTx] = useState(false);
  const [txDiscountDuringPayments, setTxDiscountDuringPayments] = useState(false);
  const [txLinkPayments, setTxLinkPayments] = useState(false);
  const [txDueDates, setTxDueDates] = useState(false);
  const [txShowProfit, setTxShowProfit] = useState(false);
  const [txTermsConditions, setTxTermsConditions] = useState(true);
  const [txBillingType, setTxBillingType] = useState('Full Sale');

  // Print Settings State
  const [printDefault, setPrintDefault] = useState(true);
  const [printRepeatHeader, setPrintRepeatHeader] = useState(true);
  const [printCompanyName, setPrintCompanyName] = useState(true);
  const [printCompanyLogo, setPrintCompanyLogo] = useState(true);
  const [printAddress, setPrintAddress] = useState(true);
  const [printEmail, setPrintEmail] = useState(true);
  const [printPhone, setPrintPhone] = useState(true);
  const [printGSTIN, setPrintGSTIN] = useState(true);

  // Additional Print Settings State
  const [printOriginalDuplicate, setPrintOriginalDuplicate] = useState(false);
  const [printTotalItemQty, setPrintTotalItemQty] = useState(true);
  const [printAmtWithDecimal, setPrintAmtWithDecimal] = useState(true);
  const [printReceivedAmt, setPrintReceivedAmt] = useState(true);
  const [printBalanceAmt, setPrintBalanceAmt] = useState(true);
  const [printCurrentBalance, setPrintCurrentBalance] = useState(false);
  const [printTaxDetails, setPrintTaxDetails] = useState(true);
  const [printYouSaved, setPrintYouSaved] = useState(true);
  const [printAmtWithGrouping, setPrintAmtWithGrouping] = useState(true);
  const [printDesc, setPrintDesc] = useState(true);
  const [printTerms, setPrintTerms] = useState(true);
  const [printReceivedBy, setPrintReceivedBy] = useState(true);
  const [printDeliveredBy, setPrintDeliveredBy] = useState(true);
  const [printSignature, setPrintSignature] = useState(true);
  const [printPaymentMode, setPrintPaymentMode] = useState(false);
  const [printAcknowledgement, setPrintAcknowledgement] = useState(false);


  // Taxes & GST State
  const [gstEnableGST, setGstEnableGST] = useState(true);
  const [gstEnableHSN, setGstEnableHSN] = useState(true);
  const [gstAdditionalCess, setGstAdditionalCess] = useState(false);
  const [gstReverseCharge, setGstReverseCharge] = useState(false);
  const [gstEnablePlaceOfSupply, setGstEnablePlaceOfSupply] = useState(true);
  const [gstCompositeScheme, setGstCompositeScheme] = useState(false);
  const [gstEnableTCS, setGstEnableTCS] = useState(false);
  const [gstEnableTDS, setGstEnableTDS] = useState(false);

  // Transaction Message State
  const [msgSendToParty, setMsgSendToParty] = useState(true);
  const [msgSendCopyToSelf, setMsgSendCopyToSelf] = useState(true);
  const [msgSendUpdate, setMsgSendUpdate] = useState(false);
  const [msgAutoShare, setMsgAutoShare] = useState(true);
  const [msgPartyBalance, setMsgPartyBalance] = useState(false);
  const [msgWebLink, setMsgWebLink] = useState(true);
  const [msgPaymentLink, setMsgPaymentLink] = useState(false);

  const [msgSales, setMsgSales] = useState(true);
  const [msgPurchase, setMsgPurchase] = useState(true);
  const [msgSalesReturn, setMsgSalesReturn] = useState(true);
  const [msgPurchaseReturn, setMsgPurchaseReturn] = useState(true);
  const [msgPaymentIn, setMsgPaymentIn] = useState(true);
  const [msgPaymentOut, setMsgPaymentOut] = useState(true);
  const [msgSaleOrder, setMsgSaleOrder] = useState(true);
  const [msgPurchaseOrder, setMsgPurchaseOrder] = useState(false);
  const [msgEstimate, setMsgEstimate] = useState(false);
  const [msgProformaInvoice, setMsgProformaInvoice] = useState(false);
  const [msgDeliveryChallan, setMsgDeliveryChallan] = useState(false);
  const [msgCancelledInvoice, setMsgCancelledInvoice] = useState(true);

  // Taxes List State
  const [showTaxList, setShowTaxList] = useState(false);
  const [showAddTaxRateModal, setShowAddTaxRateModal] = useState(false);
  const [editingTaxRateIndex, setEditingTaxRateIndex] = useState<number | null>(null);
  const [showAddTaxGroupModal, setShowAddTaxGroupModal] = useState(false);
  const [editingTaxGroupIndex, setEditingTaxGroupIndex] = useState<number | null>(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedGroupTaxes, setSelectedGroupTaxes] = useState<string[]>([]);
  const [newTaxName, setNewTaxName] = useState('');
  const [newTaxRate, setNewTaxRate] = useState('');
  const [newTaxType, setNewTaxType] = useState('Other');
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'rate' | 'group', index: number } | null>(null);

  // Global Tax State
  const { taxRates: taxRatesList, setTaxRates: setTaxRatesList, taxGroups: taxGroupList, setTaxGroups: setTaxGroupList } = useTaxes();

  // Toast State
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const showToastMessage = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const Checkbox = ({ label, checked, onChange, info, badge }: { label: string | React.ReactNode, checked: boolean, onChange: (c: boolean) => void, info?: boolean, badge?: string }) => (
    <label className="flex items-center gap-2 cursor-pointer group mt-3 text-[13px] text-slate-700 font-medium w-fit">
      <div className="relative flex items-center justify-center shrink-0" onClick={(e) => { e.preventDefault(); onChange(!checked); }}>
        {checked ? (
          <CheckSquare className="w-4 h-4 text-blue-500" />
        ) : (
          <Square className="w-4 h-4 text-slate-400 group-hover:text-slate-500" />
        )}
      </div>
      {label}
      {info && (
        <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div>
      )}
      {badge && (
        <span className="bg-red-100 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">{badge}</span>
      )}
    </label>
  );

  const Radio = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) => (
    <label className="flex items-center gap-2 cursor-pointer group mt-3 text-[13px] text-slate-700 font-medium">
      <div className="relative flex items-center justify-center shrink-0" onClick={(e) => { e.preventDefault(); onChange(); }}>
        {checked ? (
          <CheckCircle2 className="w-4 h-4 text-blue-500" />
        ) : (
          <Circle className="w-4 h-4 text-slate-400 group-hover:text-slate-500" />
        )}
      </div>
      {label}
    </label>
  );

  return (
    <div className="fixed inset-0 z-[100] flex bg-slate-50 overflow-hidden font-sans" id="settings-view-container">

      {/* Left Sidebar Menu (Black) */}
      <div className="w-[260px] bg-[#171822] text-white flex flex-col shrink-0 border-r border-slate-800">
        <div className="px-5 py-4 shrink-0 flex items-center justify-between">
          <h2 className="text-[17px] font-semibold text-white">Settings</h2>
          <Search className="w-4 h-4 text-slate-400 cursor-pointer" />
        </div>
        
        <div className="flex-1 overflow-y-auto scrollbar-hide py-2">
          {SETTINGS_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-5 py-3.5 text-[11px] font-bold tracking-wider transition-all ${activeTab === tab
                ? 'bg-white text-[#171822]'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 bg-white overflow-y-auto relative p-8 pt-10">
        {/* Close Button */}
        <div className="absolute top-6 right-6 z-10">
          <button 
            onClick={() => onClose && onClose()}
            className="w-7 h-7 bg-slate-300 hover:bg-slate-400 rounded-full flex items-center justify-center text-slate-600 transition-colors cursor-pointer shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

          {activeTab === 'GENERAL' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-10 max-w-6xl">
              {/* Application Column */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Application</h3>
                <Checkbox label="Enable Passcode" checked={enablePasscode} onChange={(c) => { setEnablePasscode(c); if (c) setShowPasscodeModal(true); }} info />
                <div className="mt-5 mb-4">
                  <div className="flex items-center gap-4 text-[13px] text-slate-700 font-medium">
                    <span className="w-32">Business Currency</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">₹</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>
                </div>
                <div className="mb-6 flex items-center gap-4 text-[13px] text-slate-700 font-medium">
                  <div className="w-32">
                    Amount
                    <div className="text-[10px] text-slate-400 font-normal">(upto Decimal Places)</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="border border-slate-200 rounded px-2 py-1 flex items-center gap-2">
                      <span>2</span>
                      <div className="flex flex-col">
                        <ChevronDown className="w-2.5 h-2.5 rotate-180 text-slate-400 cursor-pointer" />
                        <ChevronDown className="w-2.5 h-2.5 text-slate-400 cursor-pointer" />
                      </div>
                    </div>
                    <span className="text-slate-400 text-xs">e.g. 0.00</span>
                  </div>
                </div>
                <Checkbox label="GSTIN Number" checked={gstinNumber} onChange={setGstinNumber} info />
                <Checkbox label="Stop Sale on Negative Stock" checked={stopSaleOnNegativeStock} onChange={setStopSaleOnNegativeStock} info />
                <Checkbox label="Block New Items from Txn Form" checked={blockNewItems} onChange={setBlockNewItems} info />
                <Checkbox label="Block New Parties from Txn Form" checked={blockNewParties} onChange={setBlockNewParties} info />

                <h3 className="text-sm font-bold text-slate-800 mt-10 mb-4 pb-2 border-b border-slate-200">More Transactions</h3>
                <Checkbox label="Estimate/Quotation" checked={estimateQuotation} onChange={setEstimateQuotation} info />
                <Checkbox label="Proforma Invoice" checked={proformaInvoice} onChange={setProformaInvoice} info />
                <Checkbox label="Sale/Purchase Order" checked={salePurchaseOrder} onChange={setSalePurchaseOrder} />
                <Checkbox label="Other Income" checked={otherIncome} onChange={setOtherIncome} />
                <Checkbox label="Fixed Assets (FA)" checked={fixedAssets} onChange={setFixedAssets} info />
                <Checkbox label="Delivery Challan" checked={deliveryChallan} onChange={setDeliveryChallan} info />
                {deliveryChallan && (
                  <div className="ml-6 space-y-1">
                    <Checkbox label="Goods return on Delivery Challan" checked={goodsReturnOnChallan} onChange={setGoodsReturnOnChallan} info />
                    <Checkbox label="Print amount in Delivery Challan" checked={printAmountOnChallan} onChange={setPrintAmountOnChallan} info />
                  </div>
                )}
              </div>

              {/* Middle Column */}
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-blue-500 cursor-pointer" onClick={() => setMultiFirm(!multiFirm)} />
                    <h3 className="text-sm font-bold text-slate-800">Multi Firm</h3>
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div>
                  </div>
                  <button className="text-[11px] font-bold text-blue-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer">
                    <Plus className="w-3 h-3" /> Add Firm
                  </button>
                </div>
                <div
                  className="p-3 border border-slate-200 rounded-lg flex items-center justify-between bg-slate-50/50 mb-10 cursor-pointer hover:border-slate-300 transition-colors"
                  onClick={() => setShowEditFirmModal(true)}
                >
                  <div className="flex items-center gap-3 text-[13px] font-bold text-slate-700">
                    <div className="w-4 h-4 rounded-full border-[4px] border-blue-500 bg-white"></div>
                    jewellery
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">DEFAULT</span>
                    <button className="text-blue-500 hover:bg-blue-50 p-1 rounded transition-colors" onClick={(e) => { e.stopPropagation(); setShowEditFirmModal(true); }}>
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Stock Transfer Between Godowns</h3>
                <p className="text-[11px] text-slate-500 mb-4 leading-relaxed pr-4">
                  Manage all your stores/godowns and transfer stock seamlessly between them. Using this feature, you can transfer stock between stores/godowns and manage your inventory more efficiently.
                </p>
                <Checkbox label={<>Godown management & Stock transfer <span className="text-[10px] bg-red-100 text-red-600 font-bold px-1.5 py-0.5 rounded ml-1 uppercase tracking-wider">New</span></>} checked={godownEnabled} onChange={onChangeGodown || (() => {})} info />
              </div>

              {/* Right Column */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Backup & History</h3>
                <Checkbox label="Auto Backup" checked={autoBackup} onChange={setAutoBackup} info />
                <div className="mt-2 mb-4 ml-6 text-[11px] text-slate-500">
                  Last Backup 16/05/2025 | 10:05 AM <span className="inline-block w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 text-[10px] font-bold text-center ml-1 cursor-pointer">i</span>
                </div>
                <Checkbox label="Audit Trail" checked={auditTrail} onChange={setAuditTrail} info />

                <h3 className="text-sm font-bold text-slate-800 mt-16 mb-4 pb-2 border-b border-slate-200">Customize Your View</h3>
                <div className="text-[12px] font-bold text-slate-700 mb-1">Choose Your Screen Zoom/Scale</div>
                <p className="text-[11px] text-slate-500 mb-6 leading-relaxed pr-4">
                  You can use this setting to resize the Vyapar screen, making it larger or smaller to fit your preferences.
                </p>

                <div className="relative pt-6 pb-8 pl-4 pr-16">
                  <div className="h-1 bg-slate-200 w-full rounded-full absolute top-8 left-0 right-16"></div>
                  <div className="h-1 bg-blue-500 w-[50%] rounded-l-full absolute top-8 left-0"></div>
                  <div className="flex justify-between text-[9px] text-slate-400 absolute w-[calc(100%-4rem)] left-0 top-11 font-bold">
                    <span>70%</span><span>80%</span><span>90%</span><span className="text-blue-500">100%</span>
                    <span>110%</span><span>115%</span><span>120%</span><span>130%</span>
                  </div>
                  <div className="w-3.5 h-3.5 bg-blue-500 rounded-full absolute top-[1.625rem] left-[50%] -ml-1.5 shadow-sm cursor-pointer border border-white"></div>
                  <button className="absolute right-0 top-6 text-xs font-bold text-blue-500 hover:text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'TRANSACTION' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-10 max-w-6xl">
              {/* Column 1 */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Transaction Header</h3>
                <Checkbox label="Invoice/Bill No." checked={txInvoiceBillNo} onChange={setTxInvoiceBillNo} info />
                <Checkbox label="Add Time on Transactions" checked={txAddTime} onChange={setTxAddTime} info />
                <Checkbox label="Cash Sale by default" checked={txCashSale} onChange={setTxCashSale} info />
                <Checkbox label="Billing Name of Parties" checked={txBillingName} onChange={setTxBillingName} info />
                <Checkbox label="Customers P.O. Details on Transactions" checked={txCustomerPO} onChange={setTxCustomerPO} info />

                <h3 className="text-sm font-bold text-slate-800 mt-10 mb-4 pb-2 border-b border-slate-200">More Transaction Features</h3>
                <Checkbox label="E-way bill no" checked={txEway} onChange={setTxEway} info />
                <Checkbox label="Quick Entry" checked={txQuickEntry} onChange={setTxQuickEntry} info />
                <Checkbox label="Do not Show Invoice Preview" checked={txDoNotShowPreview} onChange={setTxDoNotShowPreview} info />
                <Checkbox label="Repeat Invoices" checked={txRepeatInvoices} onChange={setTxRepeatInvoices} info />
                <Checkbox label="Enable Passcode for transaction edit/delete" checked={txEnablePasscodeTx} onChange={setTxEnablePasscodeTx} info />
                <Checkbox label="Discount During Payments" checked={txDiscountDuringPayments} onChange={setTxDiscountDuringPayments} info />
                <Checkbox label="Link Payments to Invoices" checked={txLinkPayments} onChange={setTxLinkPayments} info />
                <Checkbox label="Due Dates and Payment Terms" checked={txDueDates} onChange={setTxDueDates} info />
                <Checkbox label="Show Profit while making Sale Invoice" checked={txShowProfit} onChange={setTxShowProfit} info badge="New" />
                <Checkbox label="Terms and Conditions" checked={txTermsConditions} onChange={setTxTermsConditions} info />
                <div className="ml-6 text-[11px] font-bold text-blue-500 cursor-pointer">Set Terms and Conditions</div>
                <div className="mt-4 ml-6 text-[11px] font-bold text-blue-500 cursor-pointer">Additional Fields &gt;</div>
                <div className="mt-2 ml-6 text-[11px] font-bold text-blue-500 cursor-pointer">Transportation Details &gt;</div>
              </div>

              {/* Column 2 */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Items Table</h3>
                <Checkbox label="Inclusive/Exclusive Tax on Rate(Price/Unit)" checked={txIncExcTax} onChange={setTxIncExcTax} info />
                <Checkbox label="Display Purchase Price of Items" checked={txDisplayPurchase} onChange={setTxDisplayPurchase} info />
                <Checkbox label="Show last 5 Sale Price of Items" checked={txShowLast5Sale} onChange={setTxShowLast5Sale} info />
                <Checkbox label="Show last 5 Purchase Price of Items" checked={txShowLast5Purchase} onChange={setTxShowLast5Purchase} info />
                <Checkbox label="Free Item Quantity" checked={txFreeItemQty} onChange={setTxFreeItemQty} info />
                <Checkbox label="Count" checked={txCount} onChange={setTxCount} />

                <h3 className="text-sm font-bold text-slate-800 mt-10 mb-4 pb-2 border-b border-slate-200">Transaction Prefixes</h3>
                <div className="border border-slate-200 rounded p-4 mb-4">
                  <label className="block text-[10px] text-slate-500 mb-1">Firm</label>
                  <select className="w-full text-sm outline-none bg-transparent">
                    <option>jewellery</option>
                  </select>
                </div>
                <div className="border border-slate-200 rounded p-4 grid grid-cols-2 gap-4">
                  <div className="col-span-2 -mt-7 -ml-2 bg-white px-2 w-fit text-[10px] text-slate-400">Prefixes</div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Sale</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Credit Note</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Sale Order</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Purchase Order</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Estimate</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Proforma Invoice</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Delivery Challan</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Payment In</label>
                    <input type="text" className="w-full border-b border-slate-200 text-sm py-1 outline-none" placeholder="None" />
                  </div>
                </div>
              </div>

              {/* Column 3 */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Taxes, Discount & Totals</h3>
                <Checkbox label="Transaction wise Tax" checked={txTxnWiseTax} onChange={setTxTxnWiseTax} info />
                <Checkbox label="Transaction wise Discount" checked={txTxnWiseDiscount} onChange={setTxTxnWiseDiscount} info />
                <Checkbox label="Round Off Total" checked={txRoundOff} onChange={setTxRoundOff} info />
                {txRoundOff && (
                  <div className="ml-6 mt-3 flex items-center gap-3">
                    <select className="border-b border-slate-300 text-sm py-1 text-slate-600 outline-none w-24 bg-transparent">
                      <option>Nearest</option>
                    </select>
                    <span className="text-sm text-slate-500">To</span>
                    <select className="border-b border-slate-300 text-sm py-1 text-slate-600 outline-none w-16 bg-transparent">
                      <option>1</option>
                    </select>
                  </div>
                )}

                <h3 className="text-sm font-bold text-slate-800 mt-10 mb-4 pb-2 border-b border-slate-200">Billing Type</h3>
                <Radio label="Lite Sale" checked={txBillingType === 'Lite Sale'} onChange={() => setTxBillingType('Lite Sale')} />
                <Radio label="Full Sale" checked={txBillingType === 'Full Sale'} onChange={() => setTxBillingType('Full Sale')} />
              </div>
            </div>
          )}

          {activeTab === 'PRINT' && (
            <div className="flex h-full gap-8 max-w-6xl mx-auto">
              {/* Left Settings Pane */}
              <div className="w-[450px] shrink-0">
                <div className="flex gap-6 border-b border-slate-200 mb-4">
                  <button className="text-[12px] font-bold tracking-wider uppercase pb-2 text-blue-600 border-b-2 border-blue-600">REGULAR PRINTER</button>
                  <button className="text-[12px] font-bold tracking-wider uppercase pb-2 text-slate-400 hover:text-slate-600">THERMAL PRINTER</button>
                </div>

                <div className="flex gap-4 border-b border-slate-200 mb-6">
                  <button className="text-[10px] font-bold tracking-wider uppercase pb-2 text-blue-600 border-b-2 border-blue-600">CHANGE LAYOUT</button>
                  <button className="text-[10px] font-bold tracking-wider uppercase pb-2 text-slate-400">CHANGE COLORS</button>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
                  <div className="shrink-0 flex flex-col items-center gap-2 cursor-pointer">
                    <div className="w-16 h-20 bg-slate-100 border-2 border-blue-500 flex flex-col items-center justify-center p-1 rounded-sm shadow-sm">
                      <div className="w-full h-1.5 bg-slate-200 mb-1 rounded-sm"></div>
                      <div className="w-full flex-1 border border-slate-200 rounded-sm"></div>
                    </div>
                    <span className="text-[9px] text-blue-500 font-bold">Tally Theme</span>
                  </div>
                  <div className="shrink-0 flex flex-col items-center gap-2 opacity-50 cursor-pointer">
                    <div className="w-16 h-20 bg-slate-100 border-2 border-transparent flex flex-col items-center justify-center p-1 rounded-sm">
                      <div className="w-full h-1.5 bg-slate-200 mb-1 rounded-sm"></div>
                      <div className="w-full flex-1 border border-slate-200 rounded-sm"></div>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold">Landscape Theme 1</span>
                  </div>
                  <div className="shrink-0 flex flex-col items-center gap-2 opacity-50 cursor-pointer">
                    <div className="w-16 h-20 bg-slate-100 border-2 border-transparent flex flex-col items-center justify-center p-1 rounded-sm">
                      <div className="w-full h-1.5 bg-slate-200 mb-1 rounded-sm"></div>
                      <div className="w-full flex-1 border border-slate-200 rounded-sm"></div>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold">Landscape Theme 2</span>
                  </div>
                  <div className="shrink-0 flex flex-col items-center gap-2 opacity-50 cursor-pointer">
                    <div className="w-16 h-20 bg-slate-100 border-2 border-transparent flex flex-col items-center justify-center p-1 rounded-sm">
                      <div className="w-full h-1.5 bg-slate-200 mb-1 rounded-sm"></div>
                      <div className="w-full flex-1 border border-slate-200 rounded-sm"></div>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold">GST Theme 1</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Print Company Info / Header</h3>

                <Checkbox label="Make Regular Printer Default" checked={printDefault} onChange={setPrintDefault} info />
                <Checkbox label="Print repeat header in all pages" checked={printRepeatHeader} onChange={setPrintRepeatHeader} />

                <div className="flex items-center gap-4 mt-6">
                  <Checkbox label={<span className="text-[10px] text-slate-400 absolute -top-4 left-6 w-32">Company Name</span>} checked={printCompanyName} onChange={setPrintCompanyName} />
                  <input type="text" value="jewellery" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold shrink-0">i</div>
                </div>

                <div className="mt-4">
                  <Checkbox label={<>Company Logo <span className="text-blue-500 ml-1 text-xs font-bold">(Change)</span></>} checked={printCompanyLogo} onChange={setPrintCompanyLogo} info />
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <Checkbox label="" checked={printAddress} onChange={setPrintAddress} />
                  <input type="text" placeholder="Address" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none placeholder-slate-400" />
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <Checkbox label="" checked={printEmail} onChange={setPrintEmail} />
                  <input type="text" placeholder="Email" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none placeholder-slate-400" />
                </div>

                <div className="flex items-center gap-4 mt-6 relative">
                  <Checkbox label="" checked={printPhone} onChange={setPrintPhone} />
                  <span className="text-[10px] text-slate-400 absolute -top-2 left-[2.25rem] bg-white px-1">Phone Number</span>
                  <input type="text" value="9201041255" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <Checkbox label="GSTIN on Sale" checked={printGSTIN} onChange={setPrintGSTIN} />
                  <div className="border-b border-slate-200 flex-1"></div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8 items-center text-sm">
                  <div className="text-slate-600">Paper Size</div>
                  <div className="flex items-center gap-2">
                    <select className="border border-slate-200 rounded px-3 py-1.5 flex-1 outline-none bg-transparent text-slate-700">
                      <option>A4</option>
                    </select>
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div>
                  </div>

                  <div className="text-slate-600">Orientation</div>
                  <div className="flex items-center gap-2">
                    <select className="border border-slate-200 rounded px-3 py-1.5 flex-1 outline-none bg-transparent text-slate-700">
                      <option>Portrait</option>
                    </select>
                  </div>

                  <div className="text-slate-600">Company Name Text Size</div>
                  <div className="flex items-center gap-2">
                    <select className="border border-slate-200 rounded px-3 py-1.5 flex-1 outline-none bg-transparent text-slate-700">
                      <option>Large</option>
                    </select>
                  </div>

                  <div className="text-slate-600">Invoice Text Size</div>
                  <div className="flex items-center gap-2">
                    <select className="border border-slate-200 rounded px-3 py-1.5 flex-1 outline-none bg-transparent text-slate-700">
                      <option>Medium</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6 mb-4">
                  <Checkbox label="Print Original/Duplicate" checked={printOriginalDuplicate} onChange={setPrintOriginalDuplicate} info />
                </div>

                <div className="flex items-center gap-4 text-sm mt-4">
                  <span className="text-slate-600">Extra space on Top of PDF</span>
                  <input type="number" defaultValue="0" className="border border-slate-200 rounded px-2 py-1 w-16 text-center outline-none" />
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div>
                </div>

                <div className="mt-6 text-[13px] font-bold text-blue-500 cursor-pointer">Change Transaction Names &gt;</div>

                <h3 className="text-sm font-bold text-slate-800 mt-8 mb-4 pb-2 border-b border-slate-200">Item Table</h3>

                <div className="flex items-center gap-4 text-sm mb-4">
                  <span className="text-slate-600">Min No. of Rows in Item Table</span>
                  <input type="number" defaultValue="0" className="border border-slate-200 rounded px-2 py-1 w-16 text-center outline-none" />
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div>
                </div>

                <div className="mt-4 text-[13px] font-bold text-blue-500 cursor-pointer">Item Table Customization &gt;</div>

                <h3 className="text-sm font-bold text-slate-800 mt-8 mb-4 pb-2 border-b border-slate-200">Totals & Taxes</h3>
                <Checkbox label="Total Item Quantity" checked={printTotalItemQty} onChange={setPrintTotalItemQty} info />
                <Checkbox label="Amount with Decimal e.g. 0.00" checked={printAmtWithDecimal} onChange={setPrintAmtWithDecimal} info />
                <Checkbox label="Received Amount" checked={printReceivedAmt} onChange={setPrintReceivedAmt} info />
                <Checkbox label="Balance Amount" checked={printBalanceAmt} onChange={setPrintBalanceAmt} info />
                <div className="mb-4">
                  <Checkbox label="Current Balance of Party" checked={printCurrentBalance} onChange={setPrintCurrentBalance} info />
                </div>
                <Checkbox label="Tax Details" checked={printTaxDetails} onChange={setPrintTaxDetails} info />
                <Checkbox label="You Saved" checked={printYouSaved} onChange={setPrintYouSaved} />
                <Checkbox label="Print Amount with Grouping" checked={printAmtWithGrouping} onChange={setPrintAmtWithGrouping} info />

                <div className="flex items-center gap-4 text-sm mt-6">
                  <span className="text-slate-600">Amount in Words</span>
                  <select className="border border-slate-200 rounded px-3 py-1.5 outline-none bg-transparent text-slate-700">
                    <option>Indian</option>
                  </select>
                </div>

                <h3 className="text-sm font-bold text-slate-800 mt-8 mb-4 pb-2 border-b border-slate-200">Footer</h3>
                <Checkbox label="Print Description" checked={printDesc} onChange={setPrintDesc} info />
                <Checkbox label="Print Terms and Conditions" checked={printTerms} onChange={setPrintTerms} info />
                <Checkbox label="Print Received by details" checked={printReceivedBy} onChange={setPrintReceivedBy} info />
                <Checkbox label="Print Delivered by details" checked={printDeliveredBy} onChange={setPrintDeliveredBy} info />

                <div className="flex items-center gap-4 mt-6">
                  <div className="relative flex-1">
                    <Checkbox label="" checked={printSignature} onChange={setPrintSignature} />
                    <span className="text-[10px] text-slate-400 absolute -top-4 left-6 bg-white px-1">Print Signature Text</span>
                    <input type="text" value="Authorized Signatory" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                  </div>
                  <span className="text-xs font-bold text-blue-500 cursor-pointer pt-3 shrink-0">Change Signature</span>
                </div>

                <div className="mt-4">
                  <Checkbox label="Payment Mode" checked={printPaymentMode} onChange={setPrintPaymentMode} info />
                  <Checkbox label="Print Acknowledgement" checked={printAcknowledgement} onChange={setPrintAcknowledgement} info />
                </div>

              </div>

              {/* Right Preview Pane (Static Mock) */}
              <div className="flex-1 bg-slate-100/50 p-6 border border-slate-200 rounded-lg flex flex-col shadow-inner overflow-hidden">
                <div className="bg-white w-full h-full p-8 shadow-sm border border-slate-300 relative text-[10px]">
                  <div className="text-center font-bold text-lg mb-4 border-b-2 border-black pb-2">Tax Invoice</div>

                  <div className="flex gap-4 mb-4">
                    <div className="w-20 h-20 bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">jewellery</div>
                      <div className="mt-1">Phone: 9201041255</div>
                    </div>
                  </div>

                  <div className="flex mb-4">
                    <div className="flex-1 border-y border-r border-black p-2">
                      <div className="font-bold mb-1">Bill To:</div>
                      <div>Classic enterprises</div>
                      <div>Plot No. 1, Shop No. 3, Koramangala, Bangalore, 560034</div>
                      <div>Contact No: 8888888888</div>
                    </div>
                    <div className="flex-1 border-y border-black p-2">
                      <div className="font-bold mb-1">Invoice Details:</div>
                      <div>Invoice No: 101</div>
                      <div>Date: 02-07-2019</div>
                      <div>Time: 12:30 PM</div>
                      <div>Due Date: 17-07-2019</div>
                    </div>
                  </div>

                  <table className="w-full border-collapse border border-black mb-4 text-[9px] text-center">
                    <thead>
                      <tr className="border-b border-black font-bold">
                        <td className="border-r border-black p-1">#</td>
                        <td className="border-r border-black p-1 text-left">Item name</td>
                        <td className="border-r border-black p-1">HSN/SAC</td>
                        <td className="border-r border-black p-1">Quantity</td>
                        <td className="border-r border-black p-1">Price/Unit</td>
                        <td className="border-r border-black p-1">Discount</td>
                        <td className="border-r border-black p-1">GST</td>
                        <td className="p-1">Amount</td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-300">
                        <td className="border-r border-black p-1">1</td>
                        <td className="border-r border-black p-1 text-left">ITEM 1</td>
                        <td className="border-r border-black p-1">1234</td>
                        <td className="border-r border-black p-1">1+1</td>
                        <td className="border-r border-black p-1">₹ 10.00</td>
                        <td className="border-r border-black p-1">₹ 0.10 (1%)</td>
                        <td className="border-r border-black p-1">₹ 0.50 (5%)</td>
                        <td className="p-1 text-right">₹ 10.40</td>
                      </tr>
                      <tr className="border-b border-slate-300">
                        <td className="border-r border-black p-1">2</td>
                        <td className="border-r border-black p-1 text-left">ITEM 2</td>
                        <td className="border-r border-black p-1">8525</td>
                        <td className="border-r border-black p-1">1</td>
                        <td className="border-r border-black p-1">₹ 30.00</td>
                        <td className="border-r border-black p-1">₹ 0.00 (0%)</td>
                        <td className="border-r border-black p-1">₹ 5.40 (18%)</td>
                        <td className="p-1 text-right">₹ 35.40</td>
                      </tr>
                      <tr className="border-y border-black font-bold bg-slate-50">
                        <td colSpan={3} className="border-r border-black p-1 text-right">TOTAL</td>
                        <td className="border-r border-black p-1">2+1</td>
                        <td colSpan={2} className="border-r border-black p-1 text-right">₹ 0.10</td>
                        <td className="border-r border-black p-1 text-right">₹ 5.90</td>
                        <td className="p-1 text-right">₹ 45.80</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'TAXES & GST' && (
            <div className={`grid gap-12 ${showTaxList ? 'grid-cols-1 lg:grid-cols-3 max-w-6xl' : 'max-w-4xl'}`}>
              <div className="flex flex-col">
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">GST Settings</h3>
                <div className="space-y-4">
                  <Checkbox label="Enable GST" checked={gstEnableGST} onChange={setGstEnableGST} info />
                  <Checkbox label="Enable HSN/SAC Code" checked={gstEnableHSN} onChange={setGstEnableHSN} info />
                  <Checkbox label="Additional Cess On Item" checked={gstAdditionalCess} onChange={setGstAdditionalCess} info />
                  <Checkbox label="Reverse Charge" checked={gstReverseCharge} onChange={setGstReverseCharge} info />
                  <Checkbox label="Enable Place of Supply" checked={gstEnablePlaceOfSupply} onChange={setGstEnablePlaceOfSupply} info />
                  <Checkbox label="Composite Scheme" checked={gstCompositeScheme} onChange={setGstCompositeScheme} info />
                  <Checkbox label="Enable TCS" checked={gstEnableTCS} onChange={setGstEnableTCS} info />
                  <Checkbox label="Enable TDS" checked={gstEnableTDS} onChange={setGstEnableTDS} info />
                </div>
                {!showTaxList && (
                  <div className="mt-6 text-[13px] font-bold text-blue-500 cursor-pointer w-fit hover:underline" onClick={() => setShowTaxList(true)}>Tax List &gt;</div>
                )}
              </div>

              {showTaxList && (
                <>
                  <div className="flex flex-col border-l border-slate-200 pl-8 lg:-ml-6">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
                      <h3 className="text-sm font-bold text-slate-800">Tax Rates</h3>
                      <button onClick={() => {
                        setEditingTaxRateIndex(null);
                        setNewTaxName('');
                        setNewTaxRate('');
                        setNewTaxType('Other');
                        setShowAddTaxRateModal(true);
                      }} className="p-1 hover:bg-slate-100 rounded-full cursor-pointer text-slate-500 border border-slate-200 shadow-sm">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[600px] pr-2 scrollbar-hide">
                      {taxRatesList.map((tax, i) => (
                        <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-slate-100 last:border-0 group">
                          <span className="text-slate-600 font-medium">{tax.name}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-slate-700 font-medium">{tax.rate}</span>
                            <div className="flex items-center gap-2">
                              <Edit3
                                className="w-3.5 h-3.5 text-slate-400 hover:text-blue-500 cursor-pointer"
                                onClick={() => {
                                  setEditingTaxRateIndex(i);
                                  setNewTaxName(tax.name);
                                  setNewTaxRate(tax.rate.toString());
                                  setNewTaxType(tax.type);
                                  setShowAddTaxRateModal(true);
                                }}
                              />
                              <Trash2
                                className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 cursor-pointer"
                                onClick={() => {
                                  setDeleteConfirm({ type: 'rate', index: i });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col border-l border-slate-200 pl-8 lg:-ml-6">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
                      <h3 className="text-sm font-bold text-slate-800">Tax Group</h3>
                      <button onClick={() => {
                        setEditingTaxGroupIndex(null);
                        setNewGroupName('');
                        setSelectedGroupTaxes([]);
                        setShowAddTaxGroupModal(true);
                      }} className="p-1 hover:bg-slate-100 rounded-full cursor-pointer text-slate-500 border border-slate-200 shadow-sm">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[600px] pr-2 scrollbar-hide">
                      {taxGroupList.map((group, i) => (
                        <div key={i} className="flex items-start justify-between text-sm py-2 border-b border-slate-100 last:border-0 group">
                          <div className="flex flex-col">
                            <span className="text-slate-700 font-medium">{group.name}</span>
                            <span className="text-[10px] text-slate-500 font-medium mt-0.5">{group.details}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Edit3
                              className="w-3.5 h-3.5 text-slate-400 hover:text-blue-500 cursor-pointer"
                              onClick={() => {
                                setEditingTaxGroupIndex(i);
                                setNewGroupName(group.name);
                                setSelectedGroupTaxes(group.details.split(' ').filter(Boolean));
                                setShowAddTaxGroupModal(true);
                              }}
                            />
                            <Trash2
                              className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 cursor-pointer"
                              onClick={() => {
                                setDeleteConfirm({ type: 'group', index: i });
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'TRANSACTION MESSAGE' && (
            <div className="grid grid-cols-2 gap-12 max-w-6xl h-full">
              {/* Left Settings Column */}
              <div className="flex flex-col h-full border-r border-slate-200 pr-12">
                {/* <div className="mb-8">
                  <h3 className="text-[12px] text-slate-500 mb-3">Select Message Type:</h3>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center gap-2 border-2 border-blue-500 rounded px-4 py-2 text-sm font-semibold text-slate-700 bg-blue-50/50 shadow-sm relative">
                      <div className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white rounded-full p-0.5"><CheckSquare className="w-3 h-3" /></div>
                      <span className="text-red-500">▼</span> Send via Vyapar
                    </button>
                    <button className="flex items-center justify-center gap-2 border border-slate-200 rounded px-4 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-50">
                      <span className="text-green-500">💬</span> Send via Personal WhatsApp
                    </button>
                    <button className="border border-blue-200 rounded px-3 py-2 text-xs font-bold text-blue-500 hover:bg-blue-50">Login</button>
                  </div>
                </div> */}

                <div className="mb-8 border-t border-slate-200 pt-6">
                  <h3 className="text-[12px] text-slate-500 mb-3">Message Recipient Settings:</h3>
                  <div className="grid grid-cols-2 gap-y-4">
                    <Checkbox label="Send Message to Party" checked={msgSendToParty} onChange={setMsgSendToParty} info />
                    <Checkbox label="Send Transaction Update Message" checked={msgSendUpdate} onChange={setMsgSendUpdate} info badge="New" />
                    <Checkbox label="Send Message Copy to Self" checked={msgSendCopyToSelf} onChange={setMsgSendCopyToSelf} info />
                    <Checkbox label="Auto Share Invoices on Vyapar Network" checked={msgAutoShare} onChange={setMsgAutoShare} info />
                  </div>
                  <div className="mt-4 bg-orange-100 text-orange-600 border border-orange-200 font-bold text-[10px] px-3 py-1 rounded w-fit">★ 300 CREDITS &gt;</div>
                  <div className="mt-2 text-[10px] text-slate-400">Last synced: <span className="text-blue-500 cursor-pointer">now ⟳</span></div>

                  <div className="mt-4">
                    <label className="block text-[11px] text-slate-500 mb-1">Enter the number to receive messages</label>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Enter Phone Number" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-48 outline-none" />
                      <button className="border border-red-200 text-red-500 rounded px-4 py-1.5 text-sm font-bold">Save</button>
                    </div>
                  </div>
                </div>

                <div className="mb-8 border-t border-slate-200 pt-6">
                  <h3 className="text-[12px] text-slate-500 mb-3">Message Content:</h3>
                  <div className="grid grid-cols-2 gap-y-4">
                    <Checkbox label="Party Current Balance in Message" checked={msgPartyBalance} onChange={setMsgPartyBalance} info />
                    <Checkbox label="Web invoice link in Message" checked={msgWebLink} onChange={setMsgWebLink} info />
                    <Checkbox label="Send payment link in Message" checked={msgPaymentLink} onChange={setMsgPaymentLink} info />
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6 pb-20">
                  <h3 className="text-[12px] text-slate-500 mb-3">Send Automatic Message for:</h3>
                  <div className="grid grid-cols-3 gap-y-4">
                    <Checkbox label="Sales" checked={msgSales} onChange={setMsgSales} />
                    <Checkbox label="Purchase" checked={msgPurchase} onChange={setMsgPurchase} />
                    <Checkbox label="Sales Return" checked={msgSalesReturn} onChange={setMsgSalesReturn} />
                    <Checkbox label="Purchase Return" checked={msgPurchaseReturn} onChange={setMsgPurchaseReturn} />
                    <Checkbox label="Payment In" checked={msgPaymentIn} onChange={setMsgPaymentIn} />
                    <Checkbox label="Payment Out" checked={msgPaymentOut} onChange={setMsgPaymentOut} />
                    <Checkbox label="Sale Order" checked={msgSaleOrder} onChange={setMsgSaleOrder} />
                    <Checkbox label="Purchase Order" checked={msgPurchaseOrder} onChange={setMsgPurchaseOrder} />
                    <Checkbox label="Estimate" checked={msgEstimate} onChange={setMsgEstimate} />
                    <Checkbox label="Proforma Invoice" checked={msgProformaInvoice} onChange={setMsgProformaInvoice} />
                    <Checkbox label="Delivery Challan" checked={msgDeliveryChallan} onChange={setMsgDeliveryChallan} />
                    <Checkbox label="Cancelled Invoice" checked={msgCancelledInvoice} onChange={setMsgCancelledInvoice} />
                  </div>
                </div>
              </div>

              {/* Right Preview Column */}
              {/* <div className="flex flex-col h-full bg-slate-50/50 -my-8 -mr-8 p-8 border-l border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[12px] text-slate-500 font-semibold">Transaction Type:</span>
                  <select className="border-b border-slate-300 text-sm font-semibold text-slate-700 outline-none bg-transparent w-48">
                    <option>Sales Transaction</option>
                  </select>
                </div>

                <div className="flex-1 flex flex-col gap-6">
                  <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col p-4 relative">
                    <div className="text-center text-[11px] text-slate-400 font-bold mb-3 bg-white px-2 absolute -top-2 left-1/2 -translate-x-1/2">Edit Message</div>
                    <textarea
                      className="w-full h-24 text-sm text-slate-600 outline-none resize-none placeholder-slate-300 border border-slate-100 rounded p-2 mb-2 bg-slate-50"
                      value="Thanks for your purchase with us!!&#10;Purchase Details:"
                      readOnly
                    />
                    <div className="w-full text-sm text-slate-700 bg-slate-100 border border-slate-200 rounded p-3 mb-2 font-mono leading-relaxed">
                      Invoice Amount: 792<br />
                      Received: 300<br />
                      Balance: 492<br />
                      Total Balance: 800
                    </div>
                    <textarea
                      className="w-full h-10 text-sm text-slate-600 outline-none resize-none placeholder-slate-300 border border-slate-200 rounded border-dashed p-2"
                      value="thank you kfq"
                      readOnly
                    />
                  </div>

                  <div className="bg-[#e2f7cb] rounded-lg shadow-sm flex flex-col p-4 relative mt-auto mx-4 mb-16 before:content-[''] before:absolute before:top-4 before:-left-2 before:w-4 before:h-4 before:bg-[#e2f7cb] before:rotate-45">
                    <div className="text-center text-[11px] text-slate-400 font-bold mb-3 bg-slate-50 px-2 absolute -top-12 left-1/2 -translate-x-1/2 rounded-full">Message Preview</div>
                    <div className="text-[10px] font-bold text-blue-600 bg-blue-100/50 px-2 py-1 rounded w-fit mb-3">📎 Transaction Image Attached</div>
                    <div className="text-sm text-slate-800 leading-relaxed">
                      Thanks for your purchase with us!!<br />
                      Purchase Details:<br />
                      Invoice Amount: 792<br />
                      Received: 300<br />
                      Balance: 492<br />
                      Total Balance: 800<br /><br />
                      thank you kfq
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          )}

          {activeTab === 'ITEM' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10 max-w-5xl">
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Item Settings</h3>
                <Checkbox label="Enable Item" checked={true} onChange={() => { }} info />
                <div className="flex items-center gap-4 mt-4 text-[13px] text-slate-700 font-medium">
                  <span className="w-32">What do you sell?</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">Product/Service</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
                <Checkbox label="Barcode Scan" checked={false} onChange={() => { }} info />
                <Checkbox label="Stock Maintenance" checked={true} onChange={() => { }} info />
                <Checkbox label={<>Manufacturing <span className="text-[10px] text-blue-500 font-bold px-1 py-0.5 rounded ml-1 tracking-wider border border-blue-200">🔒 Locked</span></>} checked={false} onChange={() => { }} info />
                <Checkbox label="Show Low Stock Dialog" checked={true} onChange={() => { }} info />
                <Checkbox label="Items Unit" checked={true} onChange={() => { }} info />
                <Checkbox label="Default Unit" checked={false} onChange={() => { }} info />
                <Checkbox label="Item Category" checked={true} onChange={() => { }} info />
                <Checkbox label="Party Wise Item Rate" checked={false} onChange={() => { }} info />
                <Checkbox label={<>Description <span className="text-[10px] text-slate-400 ml-1">Change Text</span></>} checked={false} onChange={() => { }} info />
                <Checkbox label="Item wise Tax" checked={true} onChange={() => { }} info />
                <Checkbox label="Item wise Discount" checked={true} onChange={() => { }} info />
                <Checkbox label="Update Sale Price from Transaction" checked={false} onChange={() => { }} info />

                <div className="mt-5 mb-4 flex items-center gap-4 text-[13px] text-slate-700 font-medium">
                  <div className="w-32">
                    Quantity
                    <div className="text-[10px] text-slate-400 font-normal">(upto Decimal Places)</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="border border-slate-200 rounded px-2 py-1 flex items-center gap-2">
                      <span>2</span>
                      <div className="flex flex-col">
                        <ChevronDown className="w-2.5 h-2.5 rotate-180 text-slate-400 cursor-pointer" />
                        <ChevronDown className="w-2.5 h-2.5 text-slate-400 cursor-pointer" />
                      </div>
                    </div>
                    <span className="text-slate-400 text-xs flex items-center gap-1"><div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div> e.g. 0.00</span>
                  </div>
                </div>

                <Checkbox label="Wholesale Price" checked={false} onChange={() => { }} info badge="New" />
              </div>

              <div className="flex flex-col gap-10">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">Additional Item Fields <div className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center text-[10px] font-bold">i</div></h3>
                  <div className="text-[13px] font-bold text-slate-700 mb-2">MRP/Price</div>
                  <div className="flex items-center gap-4 mb-2">
                    <Checkbox label="MRP" checked={false} onChange={() => { }} info />
                    <input type="text" placeholder="MRP" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-32 outline-none bg-slate-50 text-slate-400" />
                  </div>
                  <Checkbox label="Calculate Tax based on MRP" checked={false} onChange={() => { }} info />

                  <div className="text-[13px] font-bold text-slate-700 mt-6 mb-2">Serial No. Tracking <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold inline-flex">i</div></div>
                  <div className="flex items-center gap-4 mb-2">
                    <Checkbox label="Serial No./ IMEI No. etc" checked={false} onChange={() => { }} />
                    <input type="text" placeholder="Serial No." readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-32 outline-none bg-slate-50 text-slate-400" />
                  </div>

                  <div className="text-[13px] font-bold text-slate-700 mt-6 mb-2">Batch Tracking <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold inline-flex">i</div></div>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="flex items-center gap-4">
                      <div className="w-32"><Checkbox label="Batch No." checked={false} onChange={() => { }} /></div>
                      <input type="text" placeholder="Batch No." readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-32 outline-none bg-slate-50 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32"><Checkbox label="Exp Date" checked={false} onChange={() => { }} /></div>
                      <select disabled className="border border-slate-200 rounded px-3 py-1.5 text-sm w-24 outline-none bg-slate-50 text-slate-400"><option>mm/yy</option></select>
                      <input type="text" placeholder="Exp. Date" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-24 outline-none bg-slate-50 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32"><Checkbox label="Mfg Date" checked={false} onChange={() => { }} /></div>
                      <select disabled className="border border-slate-200 rounded px-3 py-1.5 text-sm w-24 outline-none bg-slate-50 text-slate-400"><option>dd/mm/yy</option></select>
                      <input type="text" placeholder="Mfg. Date" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-24 outline-none bg-slate-50 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32"><Checkbox label="Model No." checked={false} onChange={() => { }} /></div>
                      <input type="text" placeholder="Model No." readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-32 outline-none bg-slate-50 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32"><Checkbox label="Size" checked={false} onChange={() => { }} /></div>
                      <input type="text" placeholder="Size" readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm w-32 outline-none bg-slate-50 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">Item Custom Fields <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div></h3>
                  <button className="text-[11px] font-bold text-blue-500 bg-blue-50 px-3 py-1.5 rounded flex items-center gap-1 cursor-pointer w-fit">
                    Add Custom Fields &gt;
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'PARTY' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-10 max-w-6xl">
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Party Settings</h3>
                <Checkbox label="Party Grouping" checked={false} onChange={() => { }} info />
                <Checkbox label="Shipping Address" checked={true} onChange={() => { }} info />
                <Checkbox label="Print Shipping Address" checked={true} onChange={() => { }} info />
                <Checkbox label="Manage Party Status" checked={false} onChange={() => { }} info />
                <Checkbox label="Enable Payment Reminder" checked={true} onChange={() => { }} info />

                <div className="mt-6 mb-4 flex items-center gap-4 text-[13px] text-slate-700 font-medium">
                  <div className="w-48">
                    Remind me for payment due in
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="border border-slate-200 rounded px-2 py-1 flex items-center gap-2 w-12 justify-center">
                      <span>1</span>
                      <div className="flex flex-col">
                        <ChevronDown className="w-2.5 h-2.5 rotate-180 text-blue-500 cursor-pointer" />
                        <ChevronDown className="w-2.5 h-2.5 text-blue-500 cursor-pointer" />
                      </div>
                    </div>
                    <span className="text-slate-500 text-xs">(days)</span>
                  </div>
                </div>

                <button className="text-[11px] font-bold text-blue-500 bg-blue-50 px-3 py-1.5 rounded flex items-center gap-1 cursor-pointer mt-2 w-fit">
                  Reminder Message &gt;
                </button>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">Additional fields <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">i</div></h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Checkbox label="" checked={false} onChange={() => { }} />
                      <input type="text" placeholder="Additional Field 1" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                    </div>
                    <div className="flex justify-end mt-1 items-center gap-2 text-xs text-slate-500 font-medium">
                      <div className="w-6 h-3 bg-slate-200 rounded-full flex items-center px-0.5"><div className="w-2.5 h-2.5 bg-white rounded-full"></div></div>
                      Show In Print
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Checkbox label="" checked={false} onChange={() => { }} />
                      <input type="text" placeholder="Additional Field 2" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                    </div>
                    <div className="flex justify-end mt-1 items-center gap-2 text-xs text-slate-500 font-medium">
                      <div className="w-6 h-3 bg-slate-200 rounded-full flex items-center px-0.5"><div className="w-2.5 h-2.5 bg-white rounded-full"></div></div>
                      Show In Print
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Checkbox label="" checked={false} onChange={() => { }} />
                      <input type="text" placeholder="Additional Field 3" className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full outline-none" />
                    </div>
                    <div className="flex justify-end mt-1 items-center gap-2 text-xs text-slate-500 font-medium">
                      <div className="w-6 h-3 bg-slate-200 rounded-full flex items-center px-0.5"><div className="w-2.5 h-2.5 bg-white rounded-full"></div></div>
                      Show In Print
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Checkbox label="" checked={false} onChange={() => { }} />
                      <input type="text" placeholder="Additional Field 4" className="border border-slate-200 rounded px-3 py-1.5 text-sm flex-1 outline-none" />
                      <select className="border border-slate-200 rounded px-2 py-1.5 text-sm outline-none text-slate-600 bg-transparent"><option>dd/mm/yy</option></select>
                    </div>
                    <div className="flex justify-end mt-1 items-center gap-2 text-xs text-slate-500 font-medium">
                      <div className="w-6 h-3 bg-slate-200 rounded-full flex items-center px-0.5"><div className="w-2.5 h-2.5 bg-white rounded-full"></div></div>
                      Show In Print
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">Enable Loyalty Point</h3>
                <Checkbox
                  label="Enable Loyalty Point"
                  checked={loyaltyEnabled}
                  onChange={(c) => {
                    onChangeLoyalty?.(c);
                    if (c) {
                      setShowLoyaltyModal(true);
                    }
                  }}
                  info
                  badge="New"
                />
              </div>
            </div>
          )}

          {!['GENERAL', 'TRANSACTION', 'PRINT', 'TAXES & GST', 'TRANSACTION MESSAGE', 'ITEM', 'PARTY'].includes(activeTab) && (
            <div className="flex items-center justify-center h-full text-slate-400 flex-col">
              <Calculator className="w-12 h-12 stroke-1 mb-4 text-slate-300" />
              <p>Settings for {activeTab} are coming soon.</p>
            </div>
          )}

          {showLoyaltyModal && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
              <div className="bg-white rounded-lg shadow-xl w-[450px] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
                  <h3 className="font-bold text-slate-800 text-lg">Enabled Loyalty Points</h3>
                  <button onClick={() => setShowLoyaltyModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 text-center">
                  <p className="text-slate-600 font-medium text-[15px] mb-8 text-left leading-relaxed">
                    Hurray! You've enabled loyalty points for your business. Let's get you started.
                  </p>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => setShowLoyaltyModal(false)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer"
                    >
                      Explore Later
                    </button>
                    <button
                      onClick={() => {
                        setShowLoyaltyModal(false);
                        onExploreLoyalty?.();
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-1.5 rounded-full text-[13px] font-bold shadow-sm transition-colors cursor-pointer"
                    >
                      Explore Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showPasscodeModal && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
              <div className="bg-white rounded shadow-xl w-[400px] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="bg-[#e4ebf5] px-4 py-3 flex items-center justify-between border-b border-slate-200">
                  <h3 className="font-semibold text-slate-800 text-[13px]">Setup Pass Code</h3>
                  <button onClick={() => setShowPasscodeModal(false)} className="text-slate-500 hover:text-slate-700 cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-8 pb-6 flex flex-col items-center">
                  <div className="w-full flex justify-between items-center mb-6">
                    <label className="text-[11px] text-slate-700 font-medium w-1/3">New Passcode</label>
                    <div className="flex gap-3 flex-1 justify-end">
                      {[...Array(4)].map((_, i) => (
                        <input
                          key={`new-${i}`}
                          type="password"
                          maxLength={1}
                          className="w-10 h-10 border border-slate-300 rounded text-center text-lg outline-none focus:border-blue-500 bg-white"
                          onChange={(e) => {
                            if (e.target.value.length === 1) {
                              const next = e.target.nextElementSibling as HTMLInputElement | null;
                              if (next) next.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Backspace' && !e.currentTarget.value) {
                              const prev = e.currentTarget.previousElementSibling as HTMLInputElement | null;
                              if (prev) prev.focus();
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="w-full flex justify-between items-center mb-8">
                    <label className="text-[11px] text-slate-700 font-medium w-1/3">Confirm Passcode</label>
                    <div className="flex gap-3 flex-1 justify-end">
                      {[...Array(4)].map((_, i) => (
                        <input
                          key={`confirm-${i}`}
                          type="password"
                          maxLength={1}
                          className="w-10 h-10 border border-slate-300 rounded text-center text-lg outline-none focus:border-blue-500 bg-white"
                          onChange={(e) => {
                            if (e.target.value.length === 1) {
                              const next = e.target.nextElementSibling as HTMLInputElement | null;
                              if (next) next.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Backspace' && !e.currentTarget.value) {
                              const prev = e.currentTarget.previousElementSibling as HTMLInputElement | null;
                              if (prev) prev.focus();
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="w-full flex justify-end">
                    <button onClick={() => setShowPasscodeModal(false)} className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded text-[11px] font-bold uppercase tracking-wider cursor-pointer">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showEditFirmModal && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
              <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150 max-h-[90vh]">
                <div className="px-6 py-4 flex items-center justify-between shrink-0">
                  <h3 className="font-bold text-slate-800 text-base">Edit Firm</h3>
                  <button onClick={() => setShowEditFirmModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 pt-2">
                  <div className="flex gap-8">
                    <div className="w-32 shrink-0">
                      <label className="w-24 h-24 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50 mx-auto">
                        <input type="file" accept="image/*" className="hidden" />
                        <span className="text-[11px] font-semibold text-center mt-1">Add<br />Logo</span>
                      </label>
                    </div>

                    <div className="flex-1 space-y-5">
                      <div className="relative">
                        <label className="text-[10px] font-semibold text-blue-500 absolute -top-2 left-2 bg-white px-1">Business Name <span className="text-red-500">*</span></label>
                        <input type="text" defaultValue="jewellery" className="w-full border-2 border-blue-500 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none" />
                      </div>

                      <div className="relative">
                        <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">GSTIN</label>
                        <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                        <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold absolute right-3 top-2.5">i</div>
                      </div>

                      <div className="relative">
                        <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Phone No.</label>
                        <input type="text" defaultValue="9201041255" className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                        <div className="text-[9px] text-slate-400 text-right mt-0.5">10/30</div>
                      </div>

                      <div className="relative">
                        <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Email ID</label>
                        <input type="email" className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    {!showMoreInfo ? (
                      <button onClick={() => setShowMoreInfo(true)} className="flex items-center gap-1.5 text-blue-500 text-[13px] font-bold cursor-pointer hover:text-blue-600">
                        <Plus className="w-4 h-4 bg-blue-500 text-white rounded-full p-0.5" /> More Information
                      </button>
                    ) : (
                      <div className="border border-blue-200 rounded-full px-4 py-1.5 text-[12px] font-bold text-blue-500 inline-block bg-blue-50">
                        Business Details
                      </div>
                    )}
                  </div>

                  {showMoreInfo && (
                    <div className="mt-6 grid grid-cols-2 gap-6 items-start animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="space-y-5">
                        <div className="relative h-24">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Business Address</label>
                          <textarea className="w-full h-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500 resize-none"></textarea>
                        </div>

                        <div className="relative">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Pincode</label>
                          <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                        </div>

                        <div className="relative">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">State</label>
                          <select className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none appearance-none focus:border-blue-500 bg-transparent">
                            <option>None</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
                        </div>

                        <div className="relative">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Business Description</label>
                          <textarea className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500 resize-none h-16"></textarea>
                          <div className="text-[9px] text-slate-400 text-right mt-0.5">0/100</div>
                        </div>
                      </div>

                      <div className="space-y-5">
                        <div className="relative">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Business Type</label>
                          <select className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none appearance-none focus:border-blue-500 bg-transparent">
                            <option>None</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
                        </div>

                        <div className="relative">
                          <label className="text-[10px] font-semibold text-slate-400 absolute -top-2 left-2 bg-white px-1">Business Category</label>
                          <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" />
                        </div>

                        <div className="mt-8 pt-4">
                          <div className="w-full h-[106px] border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-300 cursor-pointer hover:bg-slate-50">
                            <span className="text-[11px] font-semibold">Add Signature</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-6 py-4 flex justify-end shrink-0">
                  <button onClick={() => setShowEditFirmModal(false)} className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded text-[13px] font-bold shadow-sm transition-colors cursor-pointer">
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      {showAddTaxRateModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 shadow-2xl backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-2xl w-[320px] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-800">{editingTaxRateIndex !== null ? 'Edit Tax Rate' : 'Add Tax Rate'}</h2>
              <button onClick={() => setShowAddTaxRateModal(false)} className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer bg-white border border-slate-200">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <input
                type="text"
                placeholder="Tax Name"
                className="w-full border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 font-medium text-slate-700"
                value={newTaxName}
                onChange={(e) => setNewTaxName(e.target.value)}
              />

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Rate"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 font-medium text-slate-700"
                  value={newTaxRate}
                  onChange={(e) => setNewTaxRate(e.target.value)}
                />
                <select
                  className="w-32 border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white font-medium text-slate-700 cursor-pointer"
                  value={newTaxType}
                  onChange={(e) => setNewTaxType(e.target.value)}
                >
                  <option value="Other">Other</option>
                  <option value="SGST">SGST</option>
                  <option value="CGST">CGST</option>
                  <option value="IGST">IGST</option>
                  <option value="CESS">CESS</option>
                  <option value="Flood CESS">Flood CESS</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-100 bg-slate-50">
              <button onClick={() => setShowAddTaxRateModal(false)} className="px-4 py-1.5 text-[13px] font-bold text-blue-500 hover:bg-blue-100 rounded transition-colors cursor-pointer">
                CANCEL
              </button>
              <button
                onClick={() => {
                  if (!newTaxName || !newTaxRate) {
                    showToastMessage('fields cannot be empty', 'error');
                    return;
                  }

                  if (editingTaxRateIndex !== null) {
                    const newList = [...taxRatesList];
                    newList[editingTaxRateIndex] = { name: newTaxName, rate: parseFloat(newTaxRate) || 0, type: newTaxType };
                    setTaxRatesList(newList);
                    showToastMessage('Tax rate updated successfully.', 'success');
                  } else {
                    setTaxRatesList([...taxRatesList, { name: newTaxName, rate: parseFloat(newTaxRate) || 0, type: newTaxType }]);
                    showToastMessage('Tax rate added successfully.', 'success');
                  }
                  setShowAddTaxRateModal(false);
                  setNewTaxName('');
                  setNewTaxRate('');
                  setNewTaxType('Other');
                }}
                className="px-6 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-[13px] font-bold rounded shadow-sm transition-all cursor-pointer"
              >
                SAVE
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddTaxGroupModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 shadow-2xl backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-2xl w-[400px] overflow-hidden flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-800">{editingTaxGroupIndex !== null ? 'Edit Tax Group' : 'Add Tax Group'}</h2>
              <button onClick={() => setShowAddTaxGroupModal(false)} className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer bg-white border border-slate-200">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-hidden flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Enter Group Name"
                className="w-full border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 text-slate-700 font-medium shrink-0"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
              />

              <div className="flex-1 overflow-hidden flex flex-col">
                <h3 className="text-[13px] font-bold text-slate-800 mb-3 shrink-0">Select Taxes</h3>
                <div className="space-y-3 overflow-y-auto pr-2 scrollbar-hide py-1">
                  {taxRatesList.map((tax, i) => (
                    <label key={i} className="flex items-center justify-between cursor-pointer group">
                      <span className="text-[13px] text-slate-700 font-medium">{tax.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[13px] text-slate-500">{tax.rate}%</span>
                        <div className="relative flex items-center justify-center">
                          <input
                            type="checkbox"
                            className="peer appearance-none w-4 h-4 border border-slate-300 rounded-sm checked:bg-blue-500 checked:border-blue-500 cursor-pointer transition-colors"
                            checked={selectedGroupTaxes.includes(tax.name)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedGroupTaxes([...selectedGroupTaxes, tax.name]);
                              } else {
                                setSelectedGroupTaxes(selectedGroupTaxes.filter(t => t !== tax.name));
                              }
                            }}
                          />
                          <Check className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100" />
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-100 bg-slate-50 shrink-0">
              <button onClick={() => setShowAddTaxGroupModal(false)} className="px-4 py-1.5 text-[13px] font-bold text-white bg-blue-500 hover:bg-blue-600 rounded shadow-sm transition-colors cursor-pointer">
                CANCEL
              </button>
              <button
                onClick={() => {
                  if (!newGroupName.trim()) {
                    showToastMessage('fields cannot be empty', 'error');
                    return;
                  }

                  const details = selectedGroupTaxes.length > 0 ? selectedGroupTaxes.join(' ') : 'No taxes selected';

                  if (editingTaxGroupIndex !== null) {
                    const newList = [...taxGroupList];
                    newList[editingTaxGroupIndex] = { name: newGroupName.trim(), details };
                    setTaxGroupList(newList);
                    showToastMessage('Tax group updated successfully.', 'success');
                  } else {
                    setTaxGroupList([...taxGroupList, { name: newGroupName.trim(), details }]);
                    showToastMessage('Tax group added successfully.', 'success');
                  }
                  setShowAddTaxGroupModal(false);
                  setNewGroupName('');
                  setSelectedGroupTaxes([]);
                }}
                className="px-6 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-[13px] font-bold rounded shadow-sm transition-all cursor-pointer"
              >
                SAVE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Native-like Windows Confirm Dialog */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-transparent">
          <div className="absolute inset-0" onClick={() => setDeleteConfirm(null)}></div>

          <div className="relative w-[360px] bg-[#f0f0f0] border border-[#0078D7] shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex flex-col font-sans" style={{ fontFamily: '"Segoe UI", sans-serif' }}>
            {/* Title Bar */}
            <div className="flex items-center justify-between bg-[#f0f0f0] px-2 py-1 select-none">
              <span className="text-[12px] text-black">Kasho</span>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="hover:bg-[#E81123] hover:text-white px-3 py-1 text-black transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            {/* Body */}
            <div className="bg-[#f0f0f0] px-6 pt-4 pb-6 flex flex-col">
              <span className="text-[14px] text-black">
                {deleteConfirm.type === 'rate'
                  ? 'Do you want to delete this tax rate?'
                  : 'Do you want to delete this tax group?'}
              </span>
            </div>

            {/* Footer / Buttons */}
            <div className="bg-[#f0f0f0] px-4 py-3 flex justify-end gap-2 border-t border-[#DFDFDF]/0">
              <button
                onClick={() => {
                  if (deleteConfirm.type === 'rate') {
                    setTaxRatesList(taxRatesList.filter((_, idx) => idx !== deleteConfirm.index));
                    showToastMessage('Tax rate deleted successfully.', 'success');
                  } else {
                    setTaxGroupList(taxGroupList.filter((_, idx) => idx !== deleteConfirm.index));
                    showToastMessage('Tax group deleted successfully.', 'success');
                  }
                  setDeleteConfirm(null);
                }}
                className="px-6 py-1 bg-[#E1E1E1] border-2 border-[#0078D7] hover:bg-[#E5F1FB] text-[12px] text-black min-w-[75px] outline-none shadow-sm"
              >
                OK
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-1 bg-[#E1E1E1] border border-[#ADADAD] hover:bg-[#E5F1FB] hover:border-[#0078D7] text-[12px] text-black min-w-[75px] outline-none shadow-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-6 right-6 z-[250] flex items-center gap-3 px-4 py-3 min-w-[300px] rounded shadow-lg text-white text-sm font-semibold animate-in slide-in-from-top-4 ${toast.type === 'success' ? 'bg-[#5CB85C]' : 'bg-[#D9534F]'}`}>
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <div className="w-5 h-5 shrink-0 rounded-full border-2 border-white flex items-center justify-center text-[12px] font-bold">!</div>
          )}
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => setToast(null)} className="hover:bg-white/20 p-1 rounded cursor-pointer transition-colors shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
