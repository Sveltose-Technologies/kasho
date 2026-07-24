import React, { useState } from 'react';
import { ShoppingCart, Search, Plus, MoreVertical } from 'lucide-react';
import AddPurchaseOrderComponent from './AddPurchaseOrderComponent';
import PreviewPurchaseOrderComponent from './PreviewPurchaseOrderComponent';

interface PurchaseOrderViewProps {
  onOpenItemSettings?: () => void;
}

export default function PurchaseOrderView({ onOpenItemSettings }: PurchaseOrderViewProps = {}) {
  const [viewState, setViewState] = useState<'empty' | 'list' | 'add' | 'preview'>('empty');
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([]);
  const [currentOrder, setCurrentOrder] = useState<any>(null);

  const handleSaveOrder = (orderData: any) => {
    setPurchaseOrders([...purchaseOrders, orderData]);
    setCurrentOrder(orderData);
    setViewState('preview');
  };

  const handleClosePreview = () => {
    setViewState('list');
    setCurrentOrder(null);
  };

  if (viewState === 'add') {
    return (
      <AddPurchaseOrderComponent 
        onClose={() => setViewState(purchaseOrders.length > 0 ? 'list' : 'empty')} 
        onMoreSettings={onOpenItemSettings} 
        onSave={handleSaveOrder}
        parties={[
          { id: '1', name: 'Burger King', phone: '0001212', type: 'vendor' },
          { id: '2', name: 'Dominos', phone: '987654321', type: 'vendor' }
        ]}
      />
    );
  }

  if (viewState === 'preview') {
    return (
      <PreviewPurchaseOrderComponent 
        orderData={currentOrder} 
        onClose={handleClosePreview} 
      />
    );
  }

  // List View Mode
  if (viewState === 'list' && purchaseOrders.length > 0) {
    return (
      <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col text-sm relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-3 border-b border-slate-200 gap-4">
          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search Transactions"
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border-none rounded-md outline-none text-sm text-slate-600 placeholder-slate-400"
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 md:pb-0">
            <button onClick={() => setViewState('add')} className="flex items-center gap-1.5 bg-red-50 text-red-500 hover:bg-red-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add Purchase Order
            </button>
            <button className="flex items-center gap-1.5 bg-blue-50 text-blue-500 hover:bg-blue-100 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add Purchase
            </button>
            <button onClick={() => setViewState('add')} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-blue-500 font-semibold transition-colors">
              <Plus className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:bg-slate-50 transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase">
                <th className="py-3 px-4 font-semibold">PARTY</th>
                <th className="py-3 px-4 font-semibold text-center">NO.</th>
                <th className="py-3 px-4 font-semibold text-center">DATE</th>
                <th className="py-3 px-4 font-semibold text-center">DUE DATE</th>
                <th className="py-3 px-4 font-semibold text-right">TOTAL AMOUNT</th>
                <th className="py-3 px-4 font-semibold text-right">BALANCE</th>
                <th className="py-3 px-4 font-semibold text-center">TYPE</th>
                <th className="py-3 px-4 font-semibold text-center">STATUS</th>
                <th className="py-3 px-4 font-semibold text-center">ACTION</th>
                <th className="py-3 px-4 font-semibold text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {purchaseOrders.map((order, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-800">{order.partyName}</td>
                  <td className="py-3 px-4 text-slate-600 text-center">{order.orderNumber}</td>
                  <td className="py-3 px-4 text-slate-600 text-center">{order.orderDate}</td>
                  <td className="py-3 px-4 text-slate-600 text-center">{order.dueDate}</td>
                  <td className="py-3 px-4 text-slate-800 text-right font-medium">₹ {Number(order.totalAmount || 0).toFixed(2)}</td>
                  <td className="py-3 px-4 text-slate-800 text-right font-medium">₹ {Number(order.totalAmount || 0).toFixed(2)}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">Purchase Order</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-red-50 text-red-500 px-2 py-1 rounded text-xs font-medium">Order Overdue</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="text-blue-500 hover:text-blue-600 font-semibold text-xs border border-blue-500 rounded px-3 py-1">
                      CONVERT TO PURCHASE
                    </button>
                  </td>
                  <td className="py-3 px-4 text-center text-slate-400">
                    <MoreVertical className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Empty State (Default)
  return (
    <div className="bg-white min-h-[calc(100vh-80px)] rounded-md shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      <div className="bg-slate-50/50 px-4 py-3 border-b border-slate-200 text-center">
        <h2 className="text-[11px] font-bold text-slate-500 tracking-[0.2em] uppercase">ORDERS</h2>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        <div className="bg-blue-50 w-32 h-32 rounded-full flex items-center justify-center mb-6 relative">
          <ShoppingCart className="w-16 h-16 text-blue-500" />
          <div className="absolute right-0 bottom-4 bg-white p-1 rounded-sm shadow-sm border border-slate-100">
            <div className="w-6 h-8 bg-slate-50 border border-slate-200 flex flex-col gap-1 p-1">
              <div className="w-full h-0.5 bg-slate-300"></div>
              <div className="w-3/4 h-0.5 bg-slate-300"></div>
              <div className="w-full h-0.5 bg-slate-300"></div>
            </div>
          </div>
        </div>
        <p className="text-slate-500 text-xs font-medium mb-6 text-center max-w-sm leading-relaxed">
          Make & share purchase orders with your parties & convert them to purchase bill instantly.
        </p>
        <button 
          onClick={() => setViewState('add')}
          className="bg-[#f29033] hover:bg-orange-500 text-white px-6 py-2.5 rounded-md font-semibold text-xs transition-colors shadow-sm"
        >
          Add Your First Purchase Order
        </button>
      </div>
    </div>
  );
}
