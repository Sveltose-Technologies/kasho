import React, { useState, useRef } from 'react';
import { Settings, X, Search, Camera, Info, Plus, Trash2, Calendar } from 'lucide-react';
import { Item } from '../types';
import { useBusinessData } from '../hooks/useBusinessData';
import { useUnits } from '../hooks/useUnits';
import { useTaxes } from '../hooks/useTaxes';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  initialData?: Item | null;
  initialIsService?: boolean;
}

type TabType = 'pricing' | 'stock';

export default function AddItemModal({ isOpen, onClose, onSave, initialData, initialIsService }: AddItemModalProps) {
  const { addParty } = useBusinessData();
  const { units } = useUnits();
  const { taxGroups } = useTaxes();

  // Common states
  const [activeTab, setActiveTab] = useState<TabType>('pricing');

  // Top Section States
  const [isService, setIsService] = useState(initialIsService || false);
  const [name, setName] = useState(initialData?.name || '');
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file as any));
      setImages(prev => [...prev, ...newImages]);
    }
  };
  const [itemHsn, setItemHsn] = useState(initialData?.itemHsn || '');
  const [category, setCategory] = useState(initialData?.category || 'Category');
  const [itemCode, setItemCode] = useState(initialData?.itemCode || '');
  const [unit, setUnit] = useState(initialData?.unit || '');
  const [secondaryUnit, setSecondaryUnit] = useState(initialData?.secondaryUnit || 'None');
  const [conversionRate, setConversionRate] = useState(initialData?.conversionRate?.toString() || '0');
  const [isUnitModalOpen, setIsUnitModalOpen] = useState(false);

  // Temporary state for unit modal
  const [tempUnit, setTempUnit] = useState(unit);
  const [tempSecondaryUnit, setTempSecondaryUnit] = useState(secondaryUnit);
  const [tempConversionRate, setTempConversionRate] = useState(conversionRate);

  const openUnitModal = () => {
    setTempUnit(unit);
    setTempSecondaryUnit(secondaryUnit);
    setTempConversionRate(conversionRate);
    setIsUnitModalOpen(true);
  };

  const saveUnitModal = () => {
    setUnit(tempUnit);
    setSecondaryUnit(tempSecondaryUnit);
    setConversionRate(tempConversionRate);
    setIsUnitModalOpen(false);
  };

  // Pricing Tab States
  const [mrp, setMrp] = useState(initialData?.mrp?.toString() || '');
  const [salePrice, setSalePrice] = useState(initialData?.salePrice?.toString() || '');
  const [salePriceTaxType, setSalePriceTaxType] = useState<'Without Tax' | 'With Tax'>(
    initialData?.salePriceTaxType || 'Without Tax'
  );
  const [discountOnSalePrice, setDiscountOnSalePrice] = useState(
    initialData?.discountOnSalePrice?.toString() || ''
  );
  const [discountType, setDiscountType] = useState<'Percentage' | 'Amount'>(
    initialData?.discountType || 'Percentage'
  );

  const [showWholesalePrice, setShowWholesalePrice] = useState(!!initialData?.wholesalePrice);
  const [wholesalePrice, setWholesalePrice] = useState(
    initialData?.wholesalePrice?.toString() || ''
  );
  const [wholesalePriceTaxType, setWholesalePriceTaxType] = useState<'Without Tax' | 'With Tax'>(
    initialData?.wholesalePriceTaxType || 'Without Tax'
  );
  const [minimumWholesaleQty, setMinimumWholesaleQty] = useState(
    initialData?.minimumWholesaleQty?.toString() || ''
  );
  const [activeTaxDropdown, setActiveTaxDropdown] = useState(false);

  const [purchasePrice, setPurchasePrice] = useState(initialData?.purchasePrice?.toString() || '');
  const [taxRate, setTaxRate] = useState('GST@12%');

  // Stock Tab States
  const [openingQuantity, setOpeningQuantity] = useState(initialData?.stock?.toString() || '');
  const [atPrice, setAtPrice] = useState(initialData?.atPrice?.toString() || '');

  const [asOfDate, setAsOfDate] = useState(initialData?.asOfDate || '2026-04-01');
  const [isAsOfDateFocused, setIsAsOfDateFocused] = useState(false);

  const [minStockAlert, setMinStockAlert] = useState(initialData?.minStockAlert?.toString() || '');
  const [location, setLocation] = useState(initialData?.location || '');

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name.trim()) return;

    onSave({
      name,
      sku: initialData?.sku || 'SKU-' + Date.now().toString().slice(-6),
      itemHsn,
      category,
      itemCode,
      unit,
      secondaryUnit: secondaryUnit === 'None' ? undefined : secondaryUnit,
      conversionRate: secondaryUnit === 'None' ? undefined : (Number(conversionRate) || 0),
      mrp: Number(mrp) || undefined,
      salePrice: Number(salePrice) || 0,
      salePriceTaxType,
      discountOnSalePrice: Number(discountOnSalePrice) || undefined,
      discountType,
      wholesalePrice: showWholesalePrice ? Number(wholesalePrice) || undefined : undefined,
      wholesalePriceTaxType,
      minimumWholesaleQty: showWholesalePrice ? Number(minimumWholesaleQty) || undefined : undefined,
      purchasePrice: Number(purchasePrice) || 0,
      stock: Number(openingQuantity) || 0,
      atPrice: Number(atPrice) || undefined,
      asOfDate,
      minStockAlert: Number(minStockAlert) || 0,
      location,
      images: images.length > 0 ? images : undefined
    });
  };

  const isSaveDisabled = !name.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-slate-50 rounded-xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-6">
            <h2 className="text-lg font-bold text-slate-800">Add Item</h2>
            <div className="flex items-center gap-2">
              <span className={`text-[13px] font-bold ${!isService ? 'text-blue-500' : 'text-slate-400'}`}>Product</span>
              <button
                onClick={() => {
                  setIsService(!isService);
                  if (!isService && activeTab === 'stock') {
                    setActiveTab('pricing');
                  }
                }}
                className={`w-10 h-5 rounded-full relative transition-colors ${isService ? 'bg-blue-500' : 'bg-blue-500'}`}
              >
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] transition-all shadow-sm ${!isService ? 'left-[3px]' : 'left-[23px]'}`} />
              </button>
              <span className={`text-[13px] font-bold ${isService ? 'text-blue-500' : 'text-slate-400'}`}>Service</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Settings className="w-5 h-5 cursor-pointer hover:text-slate-600 transition-colors" />
            <X className="w-5 h-5 cursor-pointer hover:text-slate-600 transition-colors" onClick={onClose} />
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50">
          <div className="p-6 pb-20 max-w-4xl">
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row gap-6 mb-8">

              {/* Left Column (Inputs) */}
              <div className="flex-1 space-y-5 pt-2">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                      <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                        {isService ? "Service Name *" : "Item Name *"}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="group relative border border-slate-300 rounded-md px-3 pr-8 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                      <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                        {isService ? "Service HSN" : "Item HSN"}
                      </label>
                      <input
                        type="text"
                        value={itemHsn}
                        onChange={(e) => setItemHsn(e.target.value)}
                        className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                      />
                      <Search className="w-4 h-4 text-slate-300 absolute right-3 top-3 z-20 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-stretch">
                  <div className="flex-1 relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-[42px] px-3 border border-slate-300 rounded-md outline-none text-[13px] font-medium text-slate-500 bg-white appearance-none focus:border-blue-500"
                      style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
                    >
                      <option>Category</option>
                      <option>General</option>
                    </select>
                  </div>

                  <div className="flex-1 relative">
                    <div className={`group relative border border-slate-300 rounded-md pl-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center ${!itemCode ? 'pr-20' : 'pr-3'}`}>
                      <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                        {isService ? "Service Code" : "Item Code"}
                      </label>
                      <input
                        type="text"
                        value={itemCode}
                        onChange={(e) => setItemCode(e.target.value)}
                        className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                        placeholder={itemCode ? "" : "Barcode"}
                      />
                    </div>
                    {!itemCode && (
                      <button
                        onClick={() => setItemCode(Math.floor(10000000000 + Math.random() * 90000000000).toString())}
                        className="absolute right-1 top-[4px] h-[34px] px-3 text-[11px] font-bold text-blue-500 hover:bg-blue-50 rounded bg-white z-30"
                      >
                        Assign Code
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column (Actions/Image) */}
              <div className="w-full lg:w-72 flex gap-4 mt-1">
                <div className="flex flex-col items-center pt-2">
                  <button
                    onClick={openUnitModal}
                    className="bg-[#d7e7f6] hover:bg-[#c6dcf0] text-[#3b7cb7] px-5 py-1.5 rounded font-bold text-[13px] transition-colors"
                  >
                    {secondaryUnit && secondaryUnit !== 'None' ? 'Edit Unit' : 'Select Unit'}
                  </button>
                  <span className="text-[10px] font-bold text-[#3b7cb7] mt-1.5 uppercase">
                    {secondaryUnit && secondaryUnit !== 'None' ? `1 ${unit} = ${conversionRate || 0} ${secondaryUnit}` : unit}
                  </span>
                </div>

                <div className="flex-1 flex gap-2 items-center justify-end overflow-x-auto custom-scrollbar px-1">
                  {images.length === 0 ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 cursor-pointer text-blue-500 hover:text-blue-600 mr-2"
                    >
                      <Camera className="w-5 h-5" />
                      <span className="text-[13px] font-bold">Add Item Image</span>
                    </div>
                  ) : (
                    <>
                      {images.map((img, idx) => (
                        <div key={idx} className="relative group w-[42px] h-[42px] shrink-0">
                          <img src={img} alt="Item" className="w-full h-full object-cover rounded border border-slate-200" />
                          <button
                            onClick={() => setImages(images.filter((_, i) => i !== idx))}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-[42px] h-[42px] shrink-0 flex flex-col items-center justify-center border border-slate-200 rounded bg-white hover:bg-slate-50 transition-colors cursor-pointer text-blue-500 shadow-sm"
                      >
                        <Plus className="w-5 h-5" />
                      </div>
                    </>
                  )}
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center border-b border-slate-200 mb-6 gap-6 px-2">
              <button
                className={`pb-3 text-[13px] font-bold transition-all relative ${activeTab === 'pricing' ? 'text-red-500' : 'text-slate-400 hover:text-slate-600'
                  }`}
                onClick={() => setActiveTab('pricing')}
              >
                Pricing
                {activeTab === 'pricing' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-t-full" />
                )}
              </button>
              {!isService && (
                <button
                  className={`pb-3 text-[13px] font-bold transition-all relative ${activeTab === 'stock' ? 'text-red-500' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  onClick={() => setActiveTab('stock')}
                >
                  Stock
                  {activeTab === 'stock' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-t-full" />
                  )}
                </button>
              )}
            </div>

            {/* Tab Content */}
            <div className="space-y-4">

              {activeTab === 'pricing' && (
                <>
                  {/* MRP Section */}
                  {!isService && (
                    <div className="bg-white border border-slate-200 rounded-lg p-5">
                    <h3 className="text-[13px] font-bold text-slate-700 mb-4">MRP</h3>
                    <div className="w-64 relative">
                      <input
                        type="text"
                        value={mrp}
                        onChange={(e) => setMrp(e.target.value)}
                        placeholder="MRP"
                        className="w-full border border-slate-200 rounded-md px-3 py-2 text-[13px] outline-none focus:border-blue-400 placeholder-slate-400"
                      />
                      <Info className="w-4 h-4 text-slate-300 absolute right-3 top-2.5" />
                    </div>
                  </div>
                  )}

                  {/* Sale Price Section */}
                  <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <h3 className="text-[13px] font-bold text-slate-700">Sale Price</h3>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <div className="group relative flex w-[260px] border border-slate-300 rounded-md h-[42px] focus-within:border-blue-500 bg-white items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 z-10 transition-colors">
                          Sale Price
                        </label>
                        <div className="flex flex-1 items-center px-3 z-20">
                          <span className="text-slate-500 text-[14px] mr-1.5">₹</span>
                          <input
                            type="number"
                            value={salePrice}
                            onChange={(e) => setSalePrice(e.target.value)}
                            className="flex-1 w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div className="border-l border-slate-300 h-full relative z-20 w-[100px]">
                          <select
                            value={salePriceTaxType}
                            onChange={(e) => setSalePriceTaxType(e.target.value as any)}
                            className="w-full h-full pl-3 pr-6 text-[12px] font-medium text-slate-600 outline-none appearance-none cursor-pointer bg-transparent"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '12px' }}
                          >
                            <option>Without Tax</option>
                            <option>With Tax</option>
                          </select>
                        </div>
                      </div>

                      <div className="group relative flex w-[260px] border border-slate-300 rounded-md h-[42px] focus-within:border-blue-500 bg-white items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 z-10 transition-colors">
                          Disc. On Sale Pric...
                        </label>
                        <div className="flex flex-1 items-center px-3 z-20">
                          <input
                            type="number"
                            value={discountOnSalePrice}
                            onChange={(e) => setDiscountOnSalePrice(e.target.value)}
                            className="flex-1 w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div className="border-l border-slate-300 h-full relative z-20 w-[100px]">
                          <select
                            value={discountType}
                            onChange={(e) => setDiscountType(e.target.value as any)}
                            className="w-full h-full pl-3 pr-6 text-[12px] font-medium text-slate-600 outline-none appearance-none cursor-pointer bg-transparent"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '12px' }}
                          >
                            <option>Percentage</option>
                            <option>Amount</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {!isService && (
                      <>
                        {!showWholesalePrice ? (
                          <button
                        onClick={() => setShowWholesalePrice(true)}
                        className="flex items-center gap-1.5 text-[13px] font-bold text-blue-500 hover:text-blue-600 mt-2"
                      >
                        <Plus className="w-4 h-4" /> Add Wholesale Price
                      </button>
                    ) : (
                      <div className="pt-2">
                        <div className="flex items-center gap-2 mb-4">
                          <h4 className="text-[13px] font-bold text-slate-700">Wholesale Price</h4>
                          <button
                            onClick={() => setShowWholesalePrice(false)}
                            className="flex items-center gap-1 text-[12px] font-semibold text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="w-3 h-3" /> Remove
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <div className="group relative flex w-[260px] border border-slate-300 rounded-md h-[42px] focus-within:border-blue-500 bg-white items-center">
                            <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 z-10 transition-colors">
                              Wholesale Price
                            </label>
                            <div className="flex flex-1 items-center px-3 z-20">
                              <span className="text-slate-500 text-[14px] mr-1.5">₹</span>
                              <input
                                type="number"
                                value={wholesalePrice}
                                onChange={(e) => setWholesalePrice(e.target.value)}
                                className="flex-1 w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent"
                                placeholder="0"
                              />
                            </div>
                            <div className="border-l border-slate-300 h-full relative z-20 w-[100px]">
                              <select
                                value={wholesalePriceTaxType}
                                onChange={(e) => setWholesalePriceTaxType(e.target.value as any)}
                                className="w-full h-full pl-3 pr-6 text-[12px] font-medium text-slate-600 outline-none appearance-none cursor-pointer bg-transparent"
                                style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '12px' }}
                              >
                                <option>Without Tax</option>
                                <option>With Tax</option>
                              </select>
                            </div>
                          </div>

                          <div className="w-[260px] relative">
                            <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center pr-8">
                              <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                                Minimum Wholesale Qty
                              </label>
                              <input
                                type="number"
                                value={minimumWholesaleQty}
                                onChange={(e) => setMinimumWholesaleQty(e.target.value)}
                                className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                              />
                              <Info className="w-3.5 h-3.5 text-slate-300 absolute right-3 top-3 z-20 pointer-events-none" />
                            </div>
                            <span className="absolute -bottom-4 right-2 text-[10px] font-bold text-slate-400">{unit}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

                  {/* Purchase Price & Taxes Bottom Section */}
                  {!isService && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-slate-200 rounded-lg p-5">
                      <h3 className="text-[13px] font-bold text-slate-700 mb-4">Purchase Price</h3>
                      <div className="group relative flex w-[260px] border border-slate-300 rounded-md h-[42px] focus-within:border-blue-500 bg-white items-center mt-2">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 z-10 transition-colors">
                          Purchase Price
                        </label>
                        <div className="flex flex-1 items-center px-3 z-20">
                          <span className="text-slate-500 text-[14px] mr-1.5">₹</span>
                          <input
                            type="number"
                            value={purchasePrice}
                            onChange={(e) => setPurchasePrice(e.target.value)}
                            className="flex-1 w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div className="border-l border-slate-300 h-full relative z-20 w-[100px]">
                          <select
                            className="w-full h-full pl-3 pr-6 text-[12px] font-medium text-slate-600 outline-none appearance-none cursor-pointer bg-transparent"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '12px' }}
                          >
                            <option>Without Tax</option>
                            <option>With Tax</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-5">
                      <h3 className="text-[13px] font-bold text-slate-700 mb-4">Taxes</h3>
                      <div className="group relative border border-slate-300 rounded-md h-[42px] focus-within:border-blue-500 bg-white flex items-center mt-2 w-[260px]">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          Tax Rate
                        </label>
                        <div 
                          className="w-full h-full px-3 text-[13px] font-medium text-slate-800 cursor-pointer bg-transparent relative z-20 flex justify-between items-center"
                          onClick={() => setActiveTaxDropdown(!activeTaxDropdown)}
                        >
                          <span>{taxRate || 'None'}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                        
                        {activeTaxDropdown && (
                          <div className="absolute top-11 left-0 w-full bg-white border border-slate-200 shadow-lg rounded-md z-[100] max-h-48 overflow-y-auto">
                            <div 
                              className="p-2 hover:bg-slate-50 cursor-pointer text-[13px] border-b border-slate-50 font-medium text-slate-700"
                              onClick={() => {
                                setTaxRate('None');
                                setActiveTaxDropdown(false);
                              }}
                            >
                              None
                            </div>
                            {taxGroups.map(group => (
                              <div 
                                key={group.name}
                                className="p-2 hover:bg-slate-50 cursor-pointer text-[13px] border-b border-slate-50 font-medium text-slate-700"
                                onClick={() => {
                                  setTaxRate(group.name);
                                  setActiveTaxDropdown(false);
                                }}
                              >
                                {group.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  )}
                </>
              )}

              {activeTab === 'stock' && !isService && (
                <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-8 min-h-[300px] pt-7">

                  <div className="flex gap-6">
                    <div className="flex-1 max-w-[280px]">
                      <div className="group relative border border-slate-300 rounded-md pl-3 pr-1 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          Opening Quantity
                        </label>
                        <input
                          type="number"
                          value={openingQuantity}
                          onChange={(e) => setOpeningQuantity(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                        />
                        <div className="shrink-0 flex flex-col items-center bg-blue-50 text-blue-500 rounded px-2 py-0.5 ml-2 cursor-pointer border border-blue-100 z-20">
                          <span className="text-[9px] font-bold leading-tight">Serial</span>
                          <span className="text-[9px] font-bold leading-tight">No.</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 max-w-[280px]">
                      <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          At Price
                        </label>
                        <input
                          type="number"
                          value={atPrice}
                          onChange={(e) => setAtPrice(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                        />
                      </div>
                    </div>

                    <div className="flex-1 max-w-[280px]">
                      <div className="group relative border border-slate-300 rounded-md px-3 pr-8 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          As Of Date
                        </label>
                        <input
                          ref={dateInputRef}
                          type={isAsOfDateFocused ? "date" : "text"}
                          value={isAsOfDateFocused ? asOfDate : (asOfDate ? asOfDate.split('-').reverse().join('/') : '')}
                          onFocus={() => setIsAsOfDateFocused(true)}
                          onBlur={() => setIsAsOfDateFocused(false)}
                          onChange={(e) => setAsOfDate(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-10"
                          placeholder="DD/MM/YYYY"
                        />
                        {!isAsOfDateFocused && (
                          <Calendar
                            className="w-4 h-4 text-slate-400 absolute right-3 top-3 cursor-pointer z-20"
                            onClick={() => {
                              if (dateInputRef.current) {
                                dateInputRef.current.type = 'date';
                                try {
                                  dateInputRef.current.showPicker();
                                } catch (e) { }
                                setIsAsOfDateFocused(true);
                                dateInputRef.current.focus();
                              }
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-1 max-w-[280px]">
                      <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          Min Stock To Maintain
                        </label>
                        <input
                          type="number"
                          value={minStockAlert}
                          onChange={(e) => setMinStockAlert(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                        />
                      </div>
                    </div>

                    <div className="flex-1 max-w-[280px]">
                      <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                        <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                          Location
                        </label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-white border-t border-slate-200 p-4 flex justify-end gap-3 shrink-0">
          <button
            className="px-6 py-2.5 border border-slate-200 text-slate-600 rounded-md text-[13px] font-bold hover:bg-slate-50 transition-colors shadow-sm bg-white cursor-pointer"
          >
            Save & New
          </button>
          <button
            onClick={handleSave}
            disabled={isSaveDisabled}
            className={`px-8 py-2.5 rounded-md text-[13px] font-bold transition-all shadow-sm ${isSaveDisabled
              ? 'bg-[#a3adc2] text-white cursor-not-allowed'
              : 'bg-[#7b89d6] hover:bg-[#6c78c7] text-white cursor-pointer'
              }`}
          >
            Save
          </button>
        </div>
      </div>

      {/* Select Unit Modal */}
      {isUnitModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs">
          <div className="bg-white shadow-2xl w-full max-w-[420px] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="bg-[#e9f2fb] px-4 py-2.5 flex items-center justify-between border-b border-[#d0e1f9]">
              <h3 className="text-[13px] font-bold text-[#2e4c6b]">Select Unit</h3>
              <X className="w-4 h-4 cursor-pointer text-[#718da6] hover:text-[#2e4c6b]" onClick={() => setIsUnitModalOpen(false)} />
            </div>

            {/* Body */}
            <div className="p-5">
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-[#4e7bac] uppercase block mb-1.5">Base Unit</label>
                  <select
                    value={tempUnit}
                    onChange={(e) => setTempUnit(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-[13px] text-slate-700 outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="NONE">None</option>
                    <option value="NOS">NUMBERS (Nos)</option>
                    <option value="GM">GRAMMES (Gm)</option>
                    <option value="KGS">KGS (KGS)</option>
                    <option value="PCS">PCS (Pcs)</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-[#4e7bac] uppercase block mb-1.5">Secondary Unit</label>
                  <select
                    value={tempSecondaryUnit}
                    onChange={(e) => setTempSecondaryUnit(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-[13px] text-slate-700 outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="None">None</option>
                    <option value="NOS">NUMBERS (Nos)</option>
                    <option value="GM">GRAMMES (Gm)</option>
                    <option value="KGS">KGS (KGS)</option>
                    <option value="PCS">PCS (Pcs)</option>
                  </select>
                </div>
              </div>

              {tempSecondaryUnit !== 'None' && (
                <div>
                  <label className="text-[11px] font-bold text-[#355b85] block mb-3">Conversion Rates</label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded-full ring-1 ring-[#3b7cb7] border-[3px] border-white bg-[#3b7cb7]"></div>
                      <span className="text-[12px] font-bold text-slate-400 uppercase">1 {tempUnit} = </span>
                    </div>
                    <input
                      type="text"
                      value={tempConversionRate}
                      onChange={(e) => setTempConversionRate(e.target.value)}
                      className="w-20 border border-slate-300 rounded px-2 py-1 text-[13px] text-slate-700 outline-none text-center"
                    />
                    <span className="text-[12px] font-bold text-slate-400 uppercase">{tempSecondaryUnit}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-4 flex justify-end bg-white">
              <button
                onClick={saveUnitModal}
                className="bg-[#2995c7] hover:bg-[#2084b3] text-white px-6 py-1.5 rounded text-[13px] font-semibold transition-colors shadow-sm cursor-pointer"
              >
                SAVE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
