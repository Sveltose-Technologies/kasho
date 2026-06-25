import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle, 
  Trash2, 
  Edit3, 
  Tag, 
  Layers, 
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Sliders,
  CheckCircle2,
  PackageCheck,
  XCircle
} from 'lucide-react';
import { Item } from '../types';

interface ItemsViewProps {
  items: Item[];
  onAddItem: (item: Omit<Item, 'id' | 'createdAt'>) => Promise<boolean>;
  onUpdateItem: (id: string, item: Partial<Item>) => Promise<boolean>;
  onDeleteItem: (id: string) => Promise<boolean>;
}

export default function ItemsView({
  items,
  onAddItem,
  onUpdateItem,
  onDeleteItem
}: ItemsViewProps) {
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'instock'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [minStockAlert, setMinStockAlert] = useState('5');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Stock Adjustment state
  const [adjustmentQuantity, setAdjustmentQuantity] = useState('');
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'remove'>('add');

  // Categories list
  const categories = ['All', ...Array.from(new Set(items.map(i => i.category))).filter(Boolean)];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.sku.toLowerCase().includes(search.toLowerCase());
    const isLowStock = item.stock <= item.minStockAlert;
    const matchesStock = stockFilter === 'all' || 
                         (stockFilter === 'low' && isLowStock) || 
                         (stockFilter === 'instock' && !isLowStock);
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesStock && matchesCategory;
  });

  const resetForm = () => {
    setName('');
    setSku('');
    setPurchasePrice('');
    setSalePrice('');
    setStock('');
    setCategory('');
    setMinStockAlert('5');
    setEditingItemId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const itemData = {
      name,
      sku: sku.trim() || 'SKU-' + Date.now().toString().slice(-6),
      purchasePrice: Number(purchasePrice) || 0,
      salePrice: Number(salePrice) || 0,
      stock: Number(stock) || 0,
      category: category.trim() || 'General',
      minStockAlert: Number(minStockAlert) || 5
    };

    let success = false;
    if (editingItemId) {
      success = await onUpdateItem(editingItemId, itemData);
    } else {
      success = await onAddItem(itemData);
    }

    if (success) {
      setShowAddModal(false);
      resetForm();
    }
  };

  const handleEdit = (item: Item) => {
    setEditingItemId(item.id);
    setName(item.name);
    setSku(item.sku);
    setPurchasePrice(String(item.purchasePrice));
    setSalePrice(String(item.salePrice));
    setStock(String(item.stock));
    setCategory(item.category);
    setMinStockAlert(String(item.minStockAlert));
    setShowAddModal(true);
  };

  const handleAdjustClick = (item: Item) => {
    setSelectedItem(item);
    setAdjustmentQuantity('');
    setAdjustmentType('add');
    setShowAdjustModal(true);
  };

  const handleAdjustSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !adjustmentQuantity) return;

    const qty = Number(adjustmentQuantity);
    if (isNaN(qty) || qty <= 0) return;

    const currentStock = selectedItem.stock;
    const newStock = adjustmentType === 'add' ? currentStock + qty : Math.max(0, currentStock - qty);

    const success = await onUpdateItem(selectedItem.id, { stock: newStock });
    if (success) {
      setShowAdjustModal(false);
      setSelectedItem(null);
    }
  };

  return (
    <div className="space-y-6" id="items-view-container">
      {/* Filters and Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between bg-white p-5 rounded-2xl shadow-2xs border border-slate-100">
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search items by product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 rounded-xl text-sm transition-all outline-none"
            id="item-search-input"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600">
            <Layers className="w-3.5 h-3.5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-700 capitalize pr-2"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Stock Filter Buttons */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['all', 'low', 'instock'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setStockFilter(mode)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                  stockFilter === mode 
                    ? 'bg-white text-slate-800 shadow-3xs' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {mode === 'low' ? 'Low Stock 🚨' : mode === 'instock' ? 'In Stock' : 'All Goods'}
              </button>
            ))}
          </div>

          <button
            onClick={() => { resetForm(); setShowAddModal(true); }}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-all cursor-pointer"
            id="add-item-btn"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>
      </div>

      {/* Grid List of Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="items-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const isLowStock = item.stock <= item.minStockAlert;
            return (
              <div 
                key={item.id}
                className={`bg-white rounded-2xl border transition-all flex flex-col justify-between overflow-hidden ${
                  isLowStock ? 'border-rose-200 hover:border-rose-300 ring-1 ring-rose-50/20' : 'border-slate-100 hover:border-teal-100'
                } shadow-2xs hover:shadow-xs`}
              >
                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${
                        isLowStock ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-teal-50 text-teal-600'
                      }`}>
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm md:text-base leading-tight">{item.name}</h3>
                        <span className="text-[10px] text-slate-400 font-mono tracking-wider mt-1 block uppercase">SKU: {item.sku}</span>
                      </div>
                    </div>
                    
                    {/* Item action controls */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(item)}
                        className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg transition-all cursor-pointer"
                        title="Edit Item"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${item.name}?`)) {
                            onDeleteItem(item.id);
                          }
                        }}
                        className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-all cursor-pointer"
                        title="Delete Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Pricing Matrix */}
                  <div className="grid grid-cols-2 gap-4 mt-5 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Purchase Cost</span>
                      <span className="text-sm font-bold text-slate-600 flex items-center gap-0.5 mt-0.5">
                        <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
                        ${item.purchasePrice.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Sale Price</span>
                      <span className="text-sm font-bold text-teal-600 flex items-center gap-0.5 mt-0.5">
                        <TrendingUp className="w-3.5 h-3.5 text-teal-500" />
                        ${item.salePrice.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Category Details */}
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                      <Tag className="w-3 h-3 text-slate-400" />
                      {item.category}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="flex items-center gap-1">
                      Alert Level: {item.minStockAlert}
                    </span>
                  </div>
                </div>

                {/* Footer Stock Ledger Bar */}
                <div className={`px-5 py-3.5 flex items-center justify-between border-t ${
                  isLowStock ? 'bg-rose-50/50 border-rose-100' : 'bg-slate-50 border-slate-100'
                }`}>
                  <div>
                    <span className="text-[9px] font-semibold text-slate-400 block uppercase">Warehouse Stock</span>
                    <span className={`text-sm font-bold flex items-center gap-1.5 mt-0.5 ${
                      isLowStock ? 'text-rose-600' : 'text-slate-700'
                    }`}>
                      {isLowStock ? (
                        <>
                          <AlertTriangle className="w-4 h-4 text-rose-500 animate-bounce" />
                          {item.stock} units (Critical)
                        </>
                      ) : (
                        <>
                          <PackageCheck className="w-4 h-4 text-teal-600" />
                          {item.stock} units (Healthy)
                        </>
                      )}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdjustClick(item)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:text-white bg-teal-50 hover:bg-teal-600 border border-teal-200 hover:border-teal-600 rounded-lg transition-all cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    Adjust
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-200">
            <Package className="w-12 h-12 stroke-1 mx-auto text-slate-400 mb-2" />
            <h3 className="font-semibold text-slate-800">No products found</h3>
            <p className="text-sm text-slate-500 mt-1">Refine your search parameters or register a new inventory item.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Product Drawer Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-semibold text-slate-800 text-base">
                {editingItemId ? 'Update Product Catalog' : 'Register New Inventory Item'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Backlit Mechanical Keyboard"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl outline-none text-sm transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Product SKU / Barcode</label>
                  <input
                    type="text"
                    placeholder="e.g. KB-M800-RGB"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Category / Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Peripherals"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Purchase Cost ($) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Retail Sale Price ($) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Initial Warehouse Stock</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Min Alert Quantity</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="5"
                    value={minStockAlert}
                    onChange={(e) => setMinStockAlert(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 rounded-xl outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  {editingItemId ? 'Save Changes' : 'Create Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Adjust Warehouse Stock Dialog */}
      {showAdjustModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800 text-base">Adjust Inventory Level</h3>
                <p className="text-xs text-slate-500 mt-0.5">{selectedItem.name}</p>
              </div>
              <button 
                onClick={() => setShowAdjustModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustSubmit} className="p-6 space-y-4">
              <div className="bg-teal-50 p-4 rounded-xl border border-teal-100 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Current Warehouse Stock:</span>
                  <span className="font-bold text-slate-800">{selectedItem.stock} units</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">Adjustment Operation</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setAdjustmentType('add')}
                    className={`py-2 px-3 text-xs font-bold border rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
                      adjustmentType === 'add' 
                        ? 'bg-teal-50 text-teal-700 border-teal-400' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Plus className="w-4 h-4" /> Add Quantity
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjustmentType('remove')}
                    className={`py-2 px-3 text-xs font-bold border rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
                      adjustmentType === 'remove' 
                        ? 'bg-rose-50 text-rose-700 border-rose-400' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" /> Deduct Quantity
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Adjust Quantity *</label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="e.g. 10"
                  value={adjustmentQuantity}
                  onChange={(e) => setAdjustmentQuantity(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl outline-none text-sm transition-all"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAdjustModal(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  Apply Stock adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
