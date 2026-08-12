import React, { useState } from 'react';
import {
  Search,
  Plus,
  ChevronDown,
  Filter,
  MoreVertical,
  Sliders,
  XCircle,
  TrendingDown,
  TrendingUp,
  Package,
  AlertTriangle,
  Settings,
  Edit3,
  Trash2,
  FileText,
  Calculator,
  CheckSquare,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  X,
  Upload
} from 'lucide-react';
import { Item, SalesInvoice } from '../types';
import AddItemModal from './AddItemModal';
import { useUnits } from '../hooks/useUnits';

interface ItemsViewProps {
  items: Item[];
  invoices: SalesInvoice[];
  onAddItem: (item: Omit<Item, 'id' | 'createdAt'>) => Promise<boolean>;
  onUpdateItem: (id: string, item: Partial<Item>) => Promise<boolean>;
  onDeleteItem: (id: string) => Promise<boolean>;
}

export default function ItemsView({
  items,
  invoices,
  onAddItem,
  onUpdateItem,
  onDeleteItem
}: ItemsViewProps) {
  const [activeTab, setActiveTab] = useState('PRODUCTS');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [showAddUnitModal, setShowAddUnitModal] = useState(false);
  const [showAddConversionModal, setShowAddConversionModal] = useState(false);
  const [conversionRate, setConversionRate] = useState('0');
  const [secondaryUnit, setSecondaryUnit] = useState('None');
  const [showGodownDropdown, setShowGodownDropdown] = useState(false);
  const [showQuantityFilter, setShowQuantityFilter] = useState(false);
  const [filterActive, setFilterActive] = useState(true);
  const [filterInactive, setFilterInactive] = useState(false);

  // Units state
  const { units, setUnits } = useUnits();
  
  const [unitSearch, setUnitSearch] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<{ id: string; fullName: string; shortName: string } | null>(units[0] || null);
  const [newUnitFullName, setNewUnitFullName] = useState('');
  const [newUnitShortName, setNewUnitShortName] = useState('');

  // Category state
  const [categories, setCategories] = useState([
    { id: '1', name: 'Items not in any Category', itemCount: 1 }
  ]);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryItemSearch, setCategoryItemSearch] = useState('');
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [minStockAlert, setMinStockAlert] = useState('5');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);

  // Stock Adjustment state
  const [adjustmentQuantity, setAdjustmentQuantity] = useState('');
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'remove'>('add');

  const filteredItems = items.filter(item => {
    return item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());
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
    setIsAddingService(false);
  };

  const handleModalSave = async (itemData: Omit<Item, 'id' | 'createdAt'>) => {
    let success = false;
    if (editingItemId) {
      success = await onUpdateItem(editingItemId, itemData);
    } else {
      success = await onAddItem(itemData as any);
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

  const itemTransactions = selectedItem
    ? invoices.flatMap(inv =>
      inv.items.filter(i => i.itemId === selectedItem.id).map(i => ({
        id: `${inv.id}-${i.itemId}`,
        type: 'Sale',
        number: inv.invoiceNumber,
        partyName: inv.partyName,
        date: new Date(inv.date).toLocaleDateString('en-GB'),
        quantity: i.quantity,
        priceUnit: i.unitPrice,
        status: inv.status
      }))
    )
    : [];

  const TABS = ['PRODUCTS', 'SERVICES', 'CATEGORY', 'UNITS'];

  const filteredUnits = units.filter(u =>
    u.fullName.toLowerCase().includes(unitSearch.toLowerCase()) ||
    u.shortName.toLowerCase().includes(unitSearch.toLowerCase())
  );

  const handleSaveUnit = (e: React.FormEvent, saveNew: boolean) => {
    e.preventDefault();
    if (!newUnitFullName.trim() || !newUnitShortName.trim()) return;

    const newUnit = {
      id: Date.now().toString(),
      fullName: newUnitFullName.toUpperCase(),
      shortName: newUnitShortName
    };

    setUnits([...units, newUnit]);

    if (saveNew) {
      setNewUnitFullName('');
      setNewUnitShortName('');
    } else {
      setShowAddUnitModal(false);
      setNewUnitFullName('');
      setNewUnitShortName('');
      setSelectedUnit(newUnit);
    }
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    const newCat = {
      id: Date.now().toString(),
      name: newCategoryName,
      itemCount: 0
    };

    setCategories([...categories, newCat]);
    setShowAddCategoryModal(false);
    setNewCategoryName('');
    setSelectedCategory(newCat);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.2))] -mx-4 -mt-4 md:-mx-8 md:-mt-8 bg-slate-50" id="items-view-container">

      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-4 bg-white px-4 py-2 border-b border-slate-200 shrink-0">
        <div className="flex items-center flex-1">
          <Search className="w-4 h-4 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search Transactions"
            className="border-none outline-none text-sm w-full max-w-md text-slate-700 placeholder-slate-400 bg-transparent"
          />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-full text-[13px] font-bold transition-all cursor-pointer">
            <Plus className="w-4 h-4" /> Add Sale
          </button>
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full text-[13px] font-bold transition-all cursor-pointer">
            <Plus className="w-4 h-4" /> Add Purchase
          </button>
          <button className="flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full transition-all cursor-pointer">
            <Plus className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center bg-white border-b border-slate-200 shrink-0">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-3 text-[12px] font-bold tracking-wider uppercase transition-all ${activeTab === tab
              ? 'text-red-500 border-b-2 border-red-500'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Split Layout: List and Details */}
      <div className="flex flex-1 overflow-hidden">

        {activeTab === 'PRODUCTS' && (
          <>
            {/* Left Side: Items List */}
            <div className="w-1/3 min-w-[280px] max-w-[350px] bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
              <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50">
                <div className="relative flex-1 bg-white border border-slate-200 rounded-md">
                  <Search className="w-4 h-4 absolute left-2 top-2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-[13px] outline-none rounded-md"
                  />
                </div>
                <button
                  onClick={() => { resetForm(); setShowAddModal(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-400 hover:bg-orange-500 text-white rounded-md text-[13px] font-bold transition-all cursor-pointer shadow-sm shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Item <ChevronDown className="w-3 h-3 ml-0.5" />
                </button>
              </div>

              <div className="px-3 py-2 border-b border-slate-100 bg-slate-50/50 relative">
                <div
                  onClick={() => setShowGodownDropdown(!showGodownDropdown)}
                  className="flex items-center justify-between bg-blue-50/50 text-blue-600 border border-blue-100 rounded-md px-3 py-1.5 text-[12px] font-semibold cursor-pointer"
                >
                  <span>Godown: All Godowns</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>

                {showGodownDropdown && (
                  <div className="absolute top-10 left-3 right-3 bg-white border border-slate-200 rounded-md shadow-lg z-10 py-1 text-sm font-semibold text-slate-700">
                    <div className="px-4 py-2 hover:bg-slate-50 cursor-pointer">All Godowns</div>
                    <div className="px-4 py-2 hover:bg-slate-50 cursor-pointer">Main Godown</div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 tracking-wider relative">
                <div className="flex items-center gap-1 cursor-pointer hover:text-slate-800 uppercase">
                  ITEM <Filter className="w-3 h-3 text-slate-300" />
                </div>
                <div className="flex items-center gap-1 cursor-pointer uppercase relative">
                  <span className="flex items-center gap-1" onClick={() => setShowQuantityFilter(!showQuantityFilter)}>
                    <Filter className="w-3 h-3 text-red-500" /> QUANTITY
                  </span>

                  {showQuantityFilter && (
                    <div className="absolute top-6 right-0 bg-white border border-slate-200 rounded-lg shadow-xl z-20 w-48 overflow-hidden text-slate-700 font-normal normal-case">
                      <div className="px-4 py-3 border-b border-slate-100">
                        <label className="flex items-center gap-2 mb-2 cursor-pointer">
                          <input type="checkbox" className="w-3.5 h-3.5 accent-blue-500" checked={filterActive} onChange={(e) => setFilterActive(e.target.checked)} />
                          <span className="text-[13px] font-semibold">Active</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="w-3.5 h-3.5 accent-blue-500" checked={filterInactive} onChange={(e) => setFilterInactive(e.target.checked)} />
                          <span className="text-[13px] font-semibold">InActive</span>
                        </label>
                      </div>
                      <div className="px-4 py-2.5 bg-slate-50 flex items-center justify-end gap-3">
                        <button onClick={() => { setFilterActive(true); setFilterInactive(false); }} className="text-[12px] text-slate-500 hover:text-slate-700 font-semibold cursor-pointer">Clear</button>
                        <button onClick={() => setShowQuantityFilter(false)} className="text-[12px] text-white bg-red-500 hover:bg-red-600 px-4 py-1 rounded-full font-bold transition-all cursor-pointer">Apply</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`flex items-center justify-between px-4 py-3 cursor-pointer border-b border-slate-50 ${selectedItem?.id === item.id ? 'bg-blue-50/40 border-l-4 border-l-blue-500 pl-3' : 'hover:bg-slate-50 border-l-4 border-l-transparent'}`}
                  >
                    <div className="text-[13px] font-semibold text-slate-800">{item.name}</div>
                    <div className={`text-[13px] font-semibold ${item.stock <= item.minStockAlert ? 'text-red-500' : 'text-slate-600'}`}>
                      {item.stock}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Item Details & Transactions */}
            <div className="flex-1 flex flex-col bg-slate-100 h-full overflow-hidden">
              {selectedItem ? (
                <>
                  {/* Top Detail Card */}
                  <div className="bg-white m-3 mb-0 rounded-t-lg border border-slate-200 border-b-0 shrink-0">
                    <div className="flex justify-between items-start p-4">
                      <div>
                        <h2 className="text-[16px] font-bold text-slate-800 flex items-center gap-2">
                          {selectedItem.name.toUpperCase()}
                          <div className="flex items-center gap-1 ml-2">
                            <button onClick={() => handleEdit(selectedItem)} className="text-slate-400 hover:text-blue-500"><Edit3 className="w-4 h-4" /></button>
                            <button onClick={() => {
                              if (confirm(`Are you sure you want to delete ${selectedItem.name}?`)) {
                                onDeleteItem(selectedItem.id);
                                setSelectedItem(null);
                              }
                            }} className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </h2>

                        <div className="grid grid-cols-2 gap-x-16 gap-y-4 mt-4">
                          <div>
                            <div className="text-[11px] font-bold text-slate-500 mb-1">SALE PRICE: <span className="text-slate-800">₹ {selectedItem.salePrice.toFixed(2)}</span> <span className="text-slate-400 font-normal">(excl)</span></div>
                            <div className="text-[11px] font-bold text-slate-500">PURCHASE PRICE: <span className="text-slate-800">₹ {selectedItem.purchasePrice.toFixed(2)}</span> <span className="text-slate-400 font-normal">(excl)</span></div>
                          </div>
                          <div className="text-right">
                            <div className={`text-[11px] font-bold flex items-center justify-end gap-1 mb-1 ${selectedItem.stock <= selectedItem.minStockAlert ? 'text-red-500' : 'text-slate-500'}`}>
                              {selectedItem.stock <= selectedItem.minStockAlert && <AlertTriangle className="w-3.5 h-3.5" />}
                              STOCK QUANTITY: <span className="text-slate-800 ml-1">{selectedItem.stock}</span>
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">
                              STOCK VALUE: <span className="text-slate-800">₹ {(selectedItem.stock * selectedItem.purchasePrice).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAdjustClick(selectedItem)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-[12px] font-bold transition-all cursor-pointer shadow-sm"
                      >
                        <Sliders className="w-3.5 h-3.5" /> ADJUST ITEM
                      </button>
                    </div>
                  </div>

                  {/* Transactions Section */}
                  <div className="bg-white mx-3 mb-3 border border-slate-200 rounded-b-lg flex-1 flex flex-col min-h-0">
                    <div className="flex items-center justify-between p-3 border-t-4 border-slate-100">
                      <h3 className="text-[12px] font-bold text-slate-700 uppercase tracking-wider">TRANSACTIONS</h3>
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2 top-1.5 text-slate-400" />
                        <input
                          type="text"
                          className="pl-7 pr-3 py-1 border border-slate-200 rounded text-xs outline-none focus:border-blue-400 w-48"
                        />
                      </div>
                    </div>

                    <div className="flex-1 overflow-auto">
                      <table className="w-full text-left text-xs text-slate-600">
                        <thead className="bg-white border-y border-slate-200 text-[10px] text-slate-400 font-bold sticky top-0 uppercase tracking-wider">
                          <tr>
                            <th className="px-4 py-2 font-bold w-4"></th>
                            <th className="px-2 py-2 font-bold">TYPE <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 font-bold">INVOICE/REF. NO <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 font-bold">NAME</th>
                            <th className="px-2 py-2 font-bold">DATE <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 font-bold text-right">QUANTITY <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 font-bold text-right">PRICE/UNIT <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 font-bold">STATUS <Filter className="w-2.5 h-2.5 inline ml-1 text-slate-300" /></th>
                            <th className="px-2 py-2 w-8"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {itemTransactions.length > 0 ? itemTransactions.map(tx => (
                            <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                              <td className="px-4 py-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div></td>
                              <td className="px-2 py-3 text-[11px] font-semibold text-slate-700">Sale (Main Godown)</td>
                              <td className="px-2 py-3 text-[11px]">{tx.number}</td>
                              <td className="px-2 py-3 text-[11px]">{tx.partyName}</td>
                              <td className="px-2 py-3 text-[11px]">{tx.date}</td>
                              <td className="px-2 py-3 text-[11px] text-right font-medium">{tx.quantity}</td>
                              <td className="px-2 py-3 text-[11px] text-right">₹ {tx.priceUnit.toFixed(2)}</td>
                              <td className="px-2 py-3 text-[11px] capitalize">{tx.status}</td>
                              <td className="px-2 py-3 text-right"><MoreVertical className="w-3.5 h-3.5 text-slate-400 inline cursor-pointer opacity-0 group-hover:opacity-100" /></td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={9} className="text-center py-16 text-slate-400 bg-white">
                                <Package className="w-10 h-10 stroke-1 mx-auto mb-2 text-slate-300" />
                                <p>No transactions found for this item</p>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50/50">
                  <Package className="w-12 h-12 stroke-1 mb-3 text-slate-300" />
                  <p className="text-sm">Select an item to view its details</p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'SERVICES' && (
          <div className="flex-1 flex flex-col items-center justify-center bg-white p-8">
            <div className="w-48 h-48 mb-6 relative bg-blue-50/50 rounded-full flex items-center justify-center p-8">
              {/* Simplified illustration composed of icons to approximate the empty state graphic */}
              <div className="absolute top-8 left-8 text-blue-300"><FileText className="w-8 h-8" /></div>
              <div className="absolute top-12 right-12 text-yellow-400"><Calculator className="w-6 h-6" /></div>
              <div className="absolute bottom-12 left-16 text-indigo-400"><Search className="w-6 h-6" /></div>
              <div className="text-slate-700"><CheckSquare className="w-12 h-12" /></div>
            </div>
            <p className="text-[13px] text-slate-500 font-medium mb-6 text-center max-w-sm">
              Add services you provide to your customers and create Sale Invoices for them faster.
            </p>
            <button 
              onClick={() => { resetForm(); setIsAddingService(true); setShowAddModal(true); }}
              className="px-6 py-2.5 bg-orange-400 hover:bg-orange-500 text-white font-bold text-sm rounded shadow-sm transition-all cursor-pointer"
            >
              Add Your First Service
            </button>
          </div>
        )}

        {activeTab === 'CATEGORY' && (
          <>
            {/* Left Side: Category List */}
            <div className="w-1/3 min-w-[280px] max-w-[350px] bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
              <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50">
                <div className="relative flex-1 bg-white border border-slate-200 rounded-md">
                  <Search className="w-4 h-4 absolute left-2 top-2 text-slate-400" />
                  <input
                    type="text"
                    value={categorySearch}
                    onChange={(e) => setCategorySearch(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-[13px] outline-none rounded-md"
                  />
                </div>
                <button
                  onClick={() => setShowAddCategoryModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-400 hover:bg-orange-500 text-white rounded-md text-[13px] font-bold transition-all cursor-pointer shadow-sm shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Category
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 tracking-wider">
                <div className="uppercase">CATEGORY</div>
                <div className="uppercase">ITEM</div>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar">
                {categories
                  .filter(c => c.name.toLowerCase().includes(categorySearch.toLowerCase()))
                  .map((category) => (
                    <div
                      key={category.id}
                      onClick={() => setSelectedCategory(category)}
                      className={`flex items-center justify-between px-4 py-3 cursor-pointer border-b border-slate-50 ${selectedCategory?.id === category.id ? 'bg-blue-50/40 border-l-4 border-l-blue-500 pl-3' : 'hover:bg-slate-50 border-l-4 border-l-transparent'}`}
                    >
                      <div className="text-[13px] font-semibold text-slate-800">{category.name}</div>
                      <div className="flex items-center gap-2">
                        <div className="text-[13px] font-semibold text-slate-600">
                          {category.itemCount}
                        </div>
                        <MoreVertical className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Right Side: Category Items */}
            <div className="flex-1 flex flex-col bg-slate-100 h-full overflow-hidden">
              {selectedCategory && (
                <>
                  <div className="bg-white m-3 mb-0 rounded-t-lg border border-slate-200 border-b-0 shrink-0">
                    <div className="flex justify-between items-start p-4">
                      <div>
                        <h2 className="text-[14px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          {selectedCategory.name.toUpperCase()}
                        </h2>
                        <div className="text-[14px] font-semibold text-slate-700">
                          {selectedCategory.itemCount}
                        </div>
                      </div>
                      <button className="bg-blue-500 hover:bg-blue-600 text-white text-[13px] font-bold px-4 py-1.5 rounded transition-all cursor-pointer">
                        Move To This Category
                      </button>
                    </div>
                  </div>

                  <div className="bg-white mx-3 border-x border-slate-200 shrink-0">
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
                      <div className="text-[12px] font-bold text-slate-500">ITEMS</div>
                      <div className="relative border border-slate-200 rounded-md bg-slate-50">
                        <Search className="w-3.5 h-3.5 absolute left-2 top-2 text-slate-400" />
                        <input
                          type="text"
                          value={categoryItemSearch}
                          onChange={(e) => setCategoryItemSearch(e.target.value)}
                          className="pl-8 pr-2 py-1.5 text-[12px] outline-none rounded-md w-48 bg-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white mx-3 border-x border-slate-200 shrink-0">
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 border-y border-slate-100 text-[11px] font-bold text-slate-500 bg-slate-50">
                      <div className="col-span-5 flex items-center gap-1 uppercase">NAME <Filter className="w-3 h-3 ml-1 text-slate-300" /></div>
                      <div className="col-span-3 text-right flex items-center justify-end gap-1 uppercase">QUANTITY <Filter className="w-3 h-3 ml-1 text-slate-300" /></div>
                      <div className="col-span-4 text-right flex items-center justify-end gap-1 uppercase">STOCK VALUE <Filter className="w-3 h-3 ml-1 text-slate-300" /></div>
                    </div>
                  </div>

                  <div className="flex-1 bg-white mx-3 mb-3 border border-t-0 border-slate-200 rounded-b-lg overflow-y-auto no-scrollbar">
                    {items.filter(i => i.name.toLowerCase().includes(categoryItemSearch.toLowerCase())).map((item) => (
                      <div key={item.id} className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors text-[13px]">
                        <div className="col-span-5 font-semibold text-slate-700">{item.name}</div>
                        <div className={`col-span-3 text-right font-semibold ${item.stock <= item.minStockAlert ? 'text-red-500' : 'text-slate-600'}`}>
                          {item.stock}
                        </div>
                        <div className="col-span-4 text-right font-semibold text-green-500">
                          ₹ {(item.stock * (item.purchasePrice || 0)).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    {items.length === 0 && (
                      <div className="p-8 text-center text-slate-400 text-sm">
                        No items found in this category.
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {activeTab === 'UNITS' && (
          <>
            {/* Left Side: Units List */}
            <div className="w-1/3 min-w-[280px] max-w-[350px] bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
              <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50">
                <div className="relative flex-1 bg-white border border-slate-200 rounded-md">
                  <Search className="w-4 h-4 absolute left-2 top-2 text-slate-400" />
                  <input
                    type="text"
                    value={unitSearch}
                    onChange={(e) => setUnitSearch(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-[13px] outline-none rounded-md"
                  />
                </div>
                <button
                  onClick={() => setShowAddUnitModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-400 hover:bg-orange-500 text-white rounded-md text-[13px] font-bold transition-all cursor-pointer shadow-sm shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Units
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 tracking-wider">
                <div className="flex items-center gap-1 uppercase">
                  FULLNAME
                </div>
                <div className="flex items-center gap-1 uppercase mr-6">
                  SHORTNAME
                </div>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar">
                {filteredUnits.map((unit) => (
                  <div
                    key={unit.id}
                    onClick={() => setSelectedUnit(unit)}
                    className={`flex items-center justify-between px-4 py-3 cursor-pointer border-b border-slate-50 ${selectedUnit?.id === unit.id ? 'bg-blue-50/40 border-l-4 border-l-blue-500 pl-3' : 'hover:bg-slate-50 border-l-4 border-l-transparent'}`}
                  >
                    <div className="text-[13px] font-semibold text-slate-800 uppercase">{unit.fullName}</div>
                    <div className="text-[13px] font-semibold text-slate-600 flex items-center gap-2">
                      {unit.shortName}
                      <MoreVertical className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Unit Details */}
            <div className="flex-1 flex flex-col bg-slate-100 h-full overflow-hidden">
              {selectedUnit ? (
                <>
                  <div className="bg-white m-3 mb-0 rounded-t-lg border border-slate-200 border-b-0 shrink-0">
                    <div className="flex justify-between items-center p-4">
                      <h2 className="text-[14px] font-bold text-slate-800 uppercase">
                        {selectedUnit.fullName}
                      </h2>
                      <button
                        onClick={() => setShowAddConversionModal(true)}
                        className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-[12px] font-bold transition-all cursor-pointer shadow-sm"
                      >
                        Add Conversion
                      </button>
                    </div>
                  </div>

                  <div className="bg-white mx-3 mb-3 border border-slate-200 rounded-b-lg flex-1 flex flex-col min-h-0">
                    <div className="flex items-center justify-between p-3 border-t-4 border-slate-100 border-b border-slate-200">
                      <h3 className="text-[12px] font-bold text-slate-700 uppercase tracking-wider">UNITS</h3>
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2 top-1.5 text-slate-400" />
                        <input
                          type="text"
                          className="pl-7 pr-3 py-1 border border-slate-200 rounded text-xs outline-none focus:border-blue-400 w-48"
                        />
                      </div>
                    </div>

                    <div className="flex-1 overflow-auto">
                      <table className="w-full text-left text-xs text-slate-600">
                        <thead className="bg-white border-b border-slate-200 text-[10px] text-slate-400 font-bold sticky top-0 uppercase tracking-wider">
                          <tr>
                            <th className="px-4 py-2 font-bold w-1/2"></th>
                            <th className="px-4 py-2 font-bold w-1/2 border-l border-slate-200">CONVERSION</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td colSpan={2} className="text-center py-32 text-[12px] font-medium text-slate-500 bg-white">
                              No Rows To Show
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50/50">
                  <p className="text-sm">Select a unit to view details</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {showAddModal && (
        <AddItemModal
          isOpen={true}
          onClose={() => setShowAddModal(false)}
          onSave={handleModalSave}
          initialData={selectedItem && editingItemId === selectedItem.id ? selectedItem : null}
          initialIsService={isAddingService}
        />
      )}

      {/* Adjust Warehouse Stock Dialog */}
      {showAdjustModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-6">
                <h3 className="font-bold text-slate-800 text-lg">Stock Adjustment</h3>
                <div className="flex items-center gap-3 ml-4">
                  <span className={`text-[13px] font-bold ${adjustmentType === 'add' ? 'text-blue-500' : 'text-slate-500'}`}>Add Stock</span>
                  <button
                    type="button"
                    onClick={() => setAdjustmentType(adjustmentType === 'add' ? 'remove' : 'add')}
                    className="w-10 h-5 rounded-full relative bg-blue-500 cursor-pointer"
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-[2px] transition-all shadow-sm ${adjustmentType === 'add' ? 'left-[2px]' : 'left-[22px]'}`} />
                  </button>
                  <span className={`text-[13px] font-bold ${adjustmentType === 'remove' ? 'text-blue-500' : 'text-slate-500'}`}>Reduce Stock</span>
                </div>
              </div>
              <button
                onClick={() => setShowAdjustModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <form onSubmit={handleAdjustSubmit} className="p-6">
              <div className="flex gap-4 mb-6">
                <div className="flex-[2]">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] bg-slate-50 flex items-center mb-1">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 z-10">
                      Item Name
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={selectedItem.name}
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20 cursor-default"
                    />
                  </div>
                  {/* Item Section: Stock Quantity and Stock Value */}

                </div>

                <div className="flex-1 mt-1">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                      Godown
                    </label>
                    <select
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20 appearance-none cursor-pointer"
                      style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'/%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right center', backgroundSize: '12px' }}
                    >
                      <option>Main Godown</option>
                    </select>
                  </div>
                </div>

                <div className="flex-1 mt-1">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                      Adjustment Date
                    </label>
                    <input
                      type="date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-10 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mb-16">
                <div className="flex-1">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                      Total Qty
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="Total Qty"
                      value={adjustmentQuantity}
                      onChange={(e) => setAdjustmentQuantity(e.target.value)}
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                      At Price
                    </label>
                    <input
                      type="number"
                      placeholder="At Price"
                      defaultValue={selectedItem.purchasePrice}
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                    />
                  </div>
                </div>

                <div className="flex-[2]">
                  <div className="group relative border border-slate-300 rounded-md px-3 h-[42px] focus-within:border-blue-500 bg-white flex items-center">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-medium text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                      Details
                    </label>
                    <input
                      type="text"
                      placeholder="Details"
                      className="w-full outline-none text-[13px] font-medium text-slate-800 bg-transparent relative z-20"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  disabled={!adjustmentQuantity}
                  className="px-8 py-2 text-[13px] font-bold text-white bg-blue-500 hover:bg-blue-600 rounded shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Unit Modal */}
      {showAddUnitModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-xs p-4 pt-16">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-150">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-700 text-sm tracking-wide uppercase">
                NEW UNIT
              </h3>
              <button
                onClick={() => setShowAddUnitModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 pb-12">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-bold text-teal-600 mb-1 uppercase tracking-wider">UNIT NAME</label>
                  <input
                    type="text"
                    required
                    value={newUnitFullName}
                    onChange={(e) => setNewUnitFullName(e.target.value)}
                    className="w-full px-0 py-2 border-b-2 border-blue-400 focus:border-blue-500 outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-teal-600 mb-1 uppercase tracking-wider">SHORT NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="SHORTNAME"
                    value={newUnitShortName}
                    onChange={(e) => setNewUnitShortName(e.target.value)}
                    className="w-full px-0 py-2 border-b border-slate-300 focus:border-blue-500 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={(e) => handleSaveUnit(e, false)}
                  className="px-6 py-2 text-[12px] font-bold text-white bg-teal-600 hover:bg-teal-700 rounded transition-all cursor-pointer"
                >
                  SAVE
                </button>
                <button
                  type="button"
                  onClick={(e) => handleSaveUnit(e, true)}
                  className="px-6 py-2 text-[12px] font-bold text-white bg-blue-500 hover:bg-blue-600 rounded transition-all cursor-pointer"
                >
                  SAVE NEW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Conversion Modal */}
      {showAddConversionModal && selectedUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-sm shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-700 text-sm">
                Add Conversion
              </h3>
              <button
                onClick={() => setShowAddConversionModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-end gap-3 mb-6">
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-blue-500 mb-1 uppercase tracking-wider">BASE UNIT</label>
                  <select
                    className="w-full px-3 py-2 text-sm border-2 border-orange-400 rounded outline-none bg-white text-slate-700"
                    disabled
                  >
                    <option>1{selectedUnit.fullName} ({selectedUnit.shortName})</option>
                  </select>
                </div>

                <div className="text-slate-400 font-bold mb-2">=</div>

                <div className="w-20">
                  <label className="block text-[10px] font-bold text-blue-500 mb-1 uppercase tracking-wider">RATE</label>
                  <input
                    type="number"
                    value={conversionRate}
                    onChange={(e) => setConversionRate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded outline-none focus:border-blue-500 transition-all text-slate-700"
                  />
                </div>

                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-blue-500 mb-1 uppercase tracking-wider">SECONDARY UNIT</label>
                  <select
                    value={secondaryUnit}
                    onChange={(e) => setSecondaryUnit(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded outline-none focus:border-blue-500 transition-all bg-white text-slate-700"
                  >
                    <option value="None">None</option>
                    {units.filter(u => u.id !== selectedUnit.id).map(u => (
                      <option key={u.id} value={u.fullName}>{u.fullName} ({u.shortName})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddConversionModal(false)}
                  className="px-5 py-1.5 text-xs font-bold text-white bg-blue-500 hover:bg-blue-600 rounded transition-all cursor-pointer"
                >
                  SAVE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConversionRate('0');
                    setSecondaryUnit('None');
                  }}
                  className="px-5 py-1.5 text-xs font-bold text-white bg-blue-500 hover:bg-blue-600 rounded transition-all cursor-pointer"
                >
                  SAVE & NEW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h2 className="text-[16px] font-bold text-slate-800">Add Category</h2>
              <button
                onClick={() => {
                  setShowAddCategoryModal(false);
                  setNewCategoryName('');
                }}
                className="text-slate-400 hover:text-slate-600 cursor-pointer p-1"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="p-5 flex flex-col gap-5">
              <div>
                <label className="block text-[12px] font-medium text-slate-500 mb-2">Enter Category Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grocery"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="w-full px-3 py-2 border border-blue-400 focus:border-blue-500 rounded outline-none text-[13px] shadow-sm shadow-blue-100"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 text-[14px] font-bold text-white bg-red-500 hover:bg-red-600 rounded-full shadow-sm transition-all cursor-pointer"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
