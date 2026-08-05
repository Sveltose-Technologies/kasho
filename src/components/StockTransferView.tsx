import React, { useState } from 'react';
import { ArrowLeft, Calendar, Search, ChevronDown, Package, Save, Check } from 'lucide-react';
import { Godown, Item, StockTransfer } from '../types';

interface StockTransferViewProps {
  godowns: Godown[];
  items: Item[];
  onAddGodown: (g: Godown) => void;
  onTransfer: (t: StockTransfer) => void;
  onBack: () => void;
}

export default function StockTransferView({ godowns, items, onAddGodown, onTransfer, onBack }: StockTransferViewProps) {
  const [transferDate, setTransferDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [fromGodownId, setFromGodownId] = useState<string>('');
  const [toGodownId, setToGodownId] = useState<string>('');
  
  // Custom Dropdown State
  const [isFromDropdownOpen, setIsFromDropdownOpen] = useState(false);
  const [isToDropdownOpen, setIsToDropdownOpen] = useState(false);
  const [isItemDropdownOpen, setIsItemDropdownOpen] = useState(false);
  
  // Item Form State
  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  
  // List of items added to the transfer
  const [transferredItems, setTransferredItems] = useState<{itemId: string, itemName: string, itemCode: string, quantity: number, unit: string}[]>([]);

  const selectedItem = items.find(i => i.id === selectedItemId);
  const isFormValid = fromGodownId && toGodownId && selectedItemId && quantity && Number(quantity) > 0;

  const handleAddItem = () => {
    if (!isFormValid || !selectedItem) return;
    
    setTransferredItems([...transferredItems, {
      itemId: selectedItem.id,
      itemName: selectedItem.name,
      itemCode: selectedItem.itemCode || selectedItem.sku,
      quantity: Number(quantity),
      unit: selectedItem.unit || 'PCS'
    }]);
    
    setSelectedItemId('');
    setQuantity('');
  };

  const handleSaveTransfer = () => {
    if (transferredItems.length === 0 || !fromGodownId || !toGodownId) return;
    
    const transfer: StockTransfer = {
      id: Math.random().toString(36).substr(2, 9),
      date: transferDate,
      fromGodownId,
      toGodownId,
      items: transferredItems
    };
    
    onTransfer(transfer);
  };

  const renderGodownDropdown = (
    label: string, 
    value: string, 
    setValue: (v: string) => void, 
    isOpen: boolean, 
    setIsOpen: (v: boolean) => void,
    excludeId?: string
  ) => {
    const selected = godowns.find(g => g.id === value);
    const availableGodowns = godowns.filter(g => g.id !== excludeId);
    
    return (
      <div className="relative">
        <label className="text-[11px] font-semibold text-slate-500 mb-1 block">{label}</label>
        <div 
          className="relative w-full border border-slate-300 rounded-md bg-white cursor-pointer hover:border-slate-400 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="px-3 py-2 text-[13px] font-medium text-slate-700 flex items-center justify-between min-h-[40px]">
            <span>{selected ? selected.name : <span className="text-slate-400">Select Godown</span>}</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>
        
        {isOpen && (
          <div className="absolute top-full left-0 mt-1 w-full min-w-[250px] bg-white border border-slate-200 rounded-md shadow-xl z-50 py-2">
            <button className="w-full text-left px-4 py-2 text-[13px] font-bold text-blue-600 hover:bg-blue-50 border-b border-slate-100 flex items-center gap-2 transition-colors">
              <span className="text-lg leading-none">+</span> Add New Godown
            </button>
            <div className="max-h-60 overflow-y-auto">
              {availableGodowns.map(g => (
                <div 
                  key={g.id}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-colors"
                  onClick={() => { setValue(g.id); setIsOpen(false); }}
                >
                  <div className="flex items-center gap-2">
                    {value === g.id && <Check className="w-4 h-4 text-blue-500" />}
                    <span className={`text-[13px] ${value === g.id ? 'font-bold text-blue-600' : 'font-medium text-slate-700'}`}>{g.name}</span>
                  </div>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${g.type === 'Main Godown' ? 'bg-orange-100 text-orange-500' : 'bg-slate-100 text-slate-500'}`}>
                    {g.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.2))] -mx-4 -mt-4 md:-mx-8 md:-mt-8 bg-slate-50 relative z-0">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0 z-20 relative">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-[18px] font-bold text-slate-800">Stock Transfer</h2>
        </div>
        <button 
          onClick={onBack}
          className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-full text-[13px] font-bold transition-all cursor-pointer border border-red-200"
        >
          Manage Godowns
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 z-10 relative">
        {/* Transfer Header Form */}
        <div className="bg-white border-b border-slate-200 p-6 flex flex-wrap gap-4 items-end relative z-30">
          <div className="w-[160px]">
            <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Transfer Date</label>
            <div className="relative">
              <input 
                type="date"
                value={transferDate}
                onChange={(e) => setTransferDate(e.target.value)}
                className="w-full border border-slate-300 rounded-md pl-3 pr-10 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500"
              />
              <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          <div className="w-[200px] z-40">
            {renderGodownDropdown("From", fromGodownId, setFromGodownId, isFromDropdownOpen, setIsFromDropdownOpen)}
          </div>
          
          <div className="pb-3 text-slate-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>

          <div className="w-[200px] z-30">
            {renderGodownDropdown("To", toGodownId, setToGodownId, isToDropdownOpen, setIsToDropdownOpen, fromGodownId)}
          </div>

          <div className="w-[250px] relative z-20">
            <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Item Name</label>
            <div 
              className="relative w-full border border-slate-300 rounded-md bg-white cursor-pointer hover:border-slate-400 transition-colors"
              onClick={() => setIsItemDropdownOpen(!isItemDropdownOpen)}
            >
              <div className="px-3 py-2 text-[13px] font-medium text-slate-700 flex items-center justify-between min-h-[40px]">
                <span>{selectedItem ? selectedItem.name : <span className="text-slate-400">Select Item</span>}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isItemDropdownOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>
            
            {isItemDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-[350px] bg-white border border-slate-200 rounded-md shadow-xl py-2">
                <button className="w-full text-left px-4 py-2 text-[13px] font-bold text-blue-600 hover:bg-blue-50 border-b border-slate-100 flex items-center gap-2 transition-colors">
                  <span className="text-lg leading-none">+</span> Add New Item
                </button>
                <div className="flex px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <div className="flex-1">Items</div>
                  <div className="w-16 text-right">Stock</div>
                  <div className="w-12 text-right">Unit</div>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {items.map(i => (
                    <div 
                      key={i.id}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center cursor-pointer transition-colors"
                      onClick={() => { setSelectedItemId(i.id); setIsItemDropdownOpen(false); }}
                    >
                      <div className="flex-1 flex items-center gap-2">
                        {selectedItemId === i.id && <Check className="w-4 h-4 text-blue-500" />}
                        <span className={`text-[13px] ${selectedItemId === i.id ? 'font-bold text-blue-600' : 'font-medium text-slate-700'}`}>{i.name}</span>
                      </div>
                      <div className={`w-16 text-right text-[13px] font-medium ${i.stock < i.minStockAlert ? 'text-red-500' : 'text-green-600'}`}>
                        {i.stock}
                      </div>
                      <div className="w-12 text-right text-[11px] font-medium text-slate-500">
                        {i.unit || 'PCS'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-[150px]">
            <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Quantity To Transfer</label>
            <input 
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 25"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500 h-[40px]"
            />
          </div>

          <button 
            onClick={handleAddItem}
            disabled={!isFormValid}
            className={`px-6 py-2 rounded-full text-[13px] font-bold transition-all h-[40px] ${
              isFormValid 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm cursor-pointer' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Add Item
          </button>
        </div>

        {/* Transferred Items Table */}
        <div className="w-full overflow-x-auto bg-white min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-3 w-16">#</th>
                <th className="px-6 py-3">Item Code</th>
                <th className="px-6 py-3">Item Name</th>
                <th className="px-6 py-3">Quantity to Transfer</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transferredItems.map((item, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-3 text-[13px] font-medium text-slate-500">{index + 1}</td>
                  <td className="px-6 py-3 text-[13px] font-bold text-slate-700">{item.itemCode}</td>
                  <td className="px-6 py-3 text-[13px] font-bold text-slate-800">{item.itemName}</td>
                  <td className="px-6 py-3">
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-[13px] font-bold">
                      {item.quantity} {item.unit}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button 
                      onClick={() => setTransferredItems(transferredItems.filter((_, i) => i !== index))}
                      className="text-red-400 hover:text-red-600 text-[12px] font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {transferredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center mt-20 text-center px-4 relative z-0">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <Package className="w-12 h-12 text-blue-400" />
              </div>
              <h3 className="text-[16px] font-bold text-slate-800 mb-2">Your selected items will appear here</h3>
              <p className="text-[13px] text-slate-500 max-w-sm">Select items and transfer inventory from one godown to another easily!</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Save Bar */}
      {transferredItems.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-between items-center z-50 shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="text-[13px] font-medium text-slate-600">
            Total Items: <strong className="text-slate-800 text-[15px] ml-1">{transferredItems.length}</strong>
          </div>
          <button 
            onClick={handleSaveTransfer}
            className="flex items-center gap-2 px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full text-[14px] font-bold shadow-lg transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save Transfer
          </button>
        </div>
      )}
    </div>
  );
}
