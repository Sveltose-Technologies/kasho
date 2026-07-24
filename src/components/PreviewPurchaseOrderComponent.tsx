import React from 'react';
import { ChevronDown, X } from 'lucide-react';

interface PreviewPurchaseOrderComponentProps {
  orderData?: any;
  onClose?: () => void;
}

export default function PreviewPurchaseOrderComponent({ orderData, onClose = () => {} }: PreviewPurchaseOrderComponentProps) {
  return (
    <div className="bg-slate-100 min-h-[calc(100vh-80px)] overflow-hidden flex flex-col z-50 absolute inset-0 text-sm font-sans">
      {/* Top Navigation */}
      <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2 border border-slate-200 rounded px-3 py-1.5 w-64">
          <span className="font-bold text-slate-700">{orderData?.partyName || 'ABC'}</span>
          <button className="ml-auto text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center text-xs text-slate-500 cursor-pointer">
            <input type="checkbox" className="mr-2 w-4 h-4 rounded border-slate-300 accent-blue-500" />
            Do not show invoice preview again
          </label>
          <button onClick={onClose} className="text-blue-600 font-semibold hover:bg-blue-50 px-3 py-1.5 rounded transition-colors">
            Save & Close
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Themes */}
        <div className="w-64 bg-white border-r border-slate-200 overflow-y-auto flex-shrink-0 flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-700 text-lg">Preview</h3>
          </div>
          
          <div className="p-4 bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold text-xs uppercase tracking-wider">
            Select Theme
          </div>
          
          <div className="py-2">
            <div className="px-4 py-2.5 flex items-center justify-between text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              Classic Themes <ChevronDown className="w-4 h-4" />
            </div>
            <div className="bg-[#eaf4fc] border-l-4 border-blue-500 px-4 py-2.5 text-slate-700 font-medium cursor-pointer">
              Tally Theme
            </div>
            <div className="px-4 py-2.5 text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              GST Theme 1
            </div>
            <div className="px-4 py-2.5 text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              GST Theme 3
            </div>
            <div className="px-4 py-2.5 text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              Double Divine
            </div>
            <div className="px-4 py-2.5 text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              French Elite
            </div>
            
            <div className="px-4 py-2.5 mt-2 flex items-center justify-between text-slate-600 font-medium cursor-pointer hover:bg-slate-50">
              Vintage Themes <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          
          <div className="mt-auto p-4 bg-yellow-50/50 border-t border-yellow-100 flex gap-3 text-xs text-yellow-800">
            <div className="text-yellow-500 font-bold">💡</div>
            Use this theme for a clean and professional look
          </div>
        </div>

        {/* Center - Preview Canvas */}
        <div className="flex-1 overflow-auto p-8 bg-slate-100 flex justify-center">
          <div className="bg-white shadow-lg w-[800px] min-h-[1000px] border border-slate-300 relative">
            <button className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 border border-slate-200 rounded">
              <span className="text-lg">⤢</span>
            </button>
            
            <div className="p-12">
              <h2 className="text-center font-bold text-2xl text-slate-800 mb-8 tracking-wide">Purchase Order</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-28 h-28 bg-slate-400 flex items-center justify-center text-white font-bold text-xl tracking-wider">
                  LOGO
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 mb-2">Burger King</h1>
                  <p className="text-slate-600 text-sm">Phone: <span className="font-medium text-slate-800">0001212</span></p>
                  <p className="text-slate-600 text-sm mt-1">Email: <span className="font-medium text-slate-800">burgerking@gmail.com</span></p>
                </div>
              </div>
              
              <div className="border border-slate-800 mb-6">
                <div className="grid grid-cols-2">
                  <div className="border-r border-slate-800 p-3 bg-slate-50/50 font-bold text-sm text-slate-800">
                    Order To:
                  </div>
                  <div className="p-3 bg-slate-50/50 font-bold text-sm text-slate-800">
                    Order Details:
                  </div>
                </div>
                <div className="grid grid-cols-2 border-t border-slate-800 text-sm">
                  <div className="border-r border-slate-800 p-3 leading-relaxed">
                    <div className="font-bold text-slate-800 mb-1">{orderData?.partyName || 'ABC'}</div>
                    <div className="text-slate-700">Contact No: {orderData?.partyPhone || '8520345847'}</div>
                  </div>
                  <div className="p-3 leading-relaxed text-slate-700">
                    <div>Order No.: <span className="font-bold text-slate-800">{orderData?.orderNumber || '1'}</span></div>
                    <div>Date: <span className="font-bold text-slate-800">{orderData?.orderDate || '20/07/2026'}</span></div>
                    <div>Due Date: <span className="font-bold text-slate-800">{orderData?.dueDate || '20/07/2026'}</span></div>
                  </div>
                </div>
              </div>
              
              <table className="w-full border-collapse border border-slate-800 text-sm text-slate-800 mb-0">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="border-r border-slate-800 p-2 text-left font-bold w-12">#</th>
                    <th className="border-r border-slate-800 p-2 text-left font-bold">Item name</th>
                    <th className="border-r border-slate-800 p-2 text-center font-bold w-24">HSN/ SAC</th>
                    <th className="border-r border-slate-800 p-2 text-center font-bold w-20">Quantity</th>
                    <th className="border-r border-slate-800 p-2 text-center font-bold w-20">Unit</th>
                    <th className="border-r border-slate-800 p-2 text-right font-bold w-24">Price/ Unit(₹)</th>
                    <th className="p-2 text-right font-bold w-28">Amount(₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {(orderData?.rows || [{ itemId: 'burger', qty: 1, unit: 'Bag', priceUnit: 100, amount: 100 }]).map((row: any, i: number) => (
                    <tr key={i} className="border-b border-slate-200">
                      <td className="border-r border-slate-800 p-2 text-left align-top">{i + 1}</td>
                      <td className="border-r border-slate-800 p-2 text-left align-top">{row.itemId || 'Item'}</td>
                      <td className="border-r border-slate-800 p-2 text-center align-top"></td>
                      <td className="border-r border-slate-800 p-2 text-center align-top">{row.qty || 1}</td>
                      <td className="border-r border-slate-800 p-2 text-center align-top">{row.unit || 'NONE'}</td>
                      <td className="border-r border-slate-800 p-2 text-right align-top">₹ {Number(row.priceUnit || 0).toFixed(2)}</td>
                      <td className="p-2 text-right align-top font-medium">₹ {Number(row.amount || 0).toFixed(2)}</td>
                    </tr>
                  ))}
                  {/* Empty rows filler to push totals to bottom */}
                  <tr className="h-48 border-b border-slate-800">
                    <td className="border-r border-slate-800"></td><td className="border-r border-slate-800"></td><td className="border-r border-slate-800"></td><td className="border-r border-slate-800"></td><td className="border-r border-slate-800"></td><td className="border-r border-slate-800"></td><td></td>
                  </tr>
                  
                  <tr className="font-bold border-b border-slate-800">
                    <td className="border-r border-slate-800 p-2" colSpan={3}>Total</td>
                    <td className="border-r border-slate-800 p-2 text-center">{orderData?.rows ? orderData.rows.reduce((s: number, r: any) => s + (Number(r.qty)||0), 0) : '1'}</td>
                    <td className="border-r border-slate-800 p-2"></td>
                    <td className="border-r border-slate-800 p-2"></td>
                    <td className="p-2 text-right">₹ {Number(orderData?.totalAmount || 100).toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
              
              <div className="border border-t-0 border-slate-800 text-sm">
                <div className="flex justify-between p-2 border-b border-slate-800 text-slate-600">
                  <span>Sub Total</span>
                  <span className="mr-8">:</span>
                  <span className="font-medium text-slate-800">₹ {Number(orderData?.totalAmount || 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-2 border-b border-slate-800 text-slate-600 font-bold">
                  <span className="text-slate-800">Total</span>
                  <span className="mr-8 text-slate-800">:</span>
                  <span className="text-slate-800">₹ {Number(orderData?.totalAmount || 100).toFixed(2)}</span>
                </div>
                <div className="p-2 border-b border-slate-800 bg-slate-50/50">
                  <span className="font-bold text-slate-800 text-xs block mb-1">Order Amount In Words:</span>
                  <span className="text-slate-700 italic">One Hundred Rupees only</span>
                </div>
                <div className="flex justify-between p-2 border-b border-slate-200 text-slate-600">
                  <span>Advance</span>
                  <span className="mr-8">:</span>
                  <span className="font-medium text-slate-800">₹ 0.00</span>
                </div>
                <div className="flex justify-between p-2 border-b border-slate-800 text-slate-600">
                  <span>Balance</span>
                  <span className="mr-8">:</span>
                  <span className="font-medium text-slate-800">₹ {Number(orderData?.totalAmount || 100).toFixed(2)}</span>
                </div>
                
                <div className="p-2 flex justify-end min-h-[120px] bg-white">
                  <div className="w-72 border border-slate-800 p-2 flex flex-col">
                    <div className="font-bold text-slate-800 text-xs mb-auto">For Burger King:</div>
                    <div className="text-center text-slate-500 text-xs mt-12">Authorized Signatory</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Share options */}
        <div className="w-72 bg-white border-l border-slate-200 overflow-y-auto flex-shrink-0 p-4">
          {/* WhatsApp Banner */}
          <div className="bg-[#e6f7ef] rounded-xl p-6 text-center border border-green-100 mb-8 shadow-sm">
            <div className="w-16 h-16 bg-[#25D366] rounded-full mx-auto flex items-center justify-center mb-4 text-white">
               {/* simple whatsapp logo shape */}
               <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </div>
            <h3 className="text-slate-800 font-bold text-xl mb-3 leading-tight">Explore WhatsApp!</h3>
            <p className="text-slate-600 text-xs font-medium mb-6 leading-relaxed">
              Now send invoices automatically through your WhatsApp number!
            </p>
            <button className="w-full bg-[#ef4444] hover:bg-red-600 text-white rounded-full py-2.5 font-bold shadow-md transition-colors text-sm">
              Connect WhatsApp
            </button>
          </div>
          
          <h3 className="font-bold text-slate-800 mb-4 px-2">Share Invoice</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all gap-3 group">
              <div className="w-10 h-10 bg-green-100 text-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <span className="text-xs font-bold text-slate-600">WhatsApp</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all gap-3 group">
              <div className="w-10 h-10 bg-red-100 text-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform font-bold text-lg">
                M
              </div>
              <span className="text-xs font-bold text-slate-600">Gmail</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all gap-3 group">
              <div className="w-10 h-10 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
              </div>
              <span className="text-xs font-bold text-slate-600">Message</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
