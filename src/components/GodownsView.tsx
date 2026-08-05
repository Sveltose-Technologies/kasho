import React, { useState } from 'react';
import { Plus, ArrowRightLeft, Store, Edit3, X, ChevronDown } from 'lucide-react';
import { Godown } from '../types';

interface GodownsViewProps {
  godowns: Godown[];
  setGodowns: React.Dispatch<React.SetStateAction<Godown[]>>;
  onTransferStock: () => void;
}

export default function GodownsView({ godowns, setGodowns, onTransferStock }: GodownsViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  
  const defaultForm = { name: '', type: 'Other Godown', phone: '', email: '', gstin: '', pincode: '', address: '' };
  const [formData, setFormData] = useState<any>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(defaultForm);
    setShowAddModal(true);
  };

  const openEditModal = (g: any) => {
    setEditingId(g.id);
    setFormData({ ...defaultForm, ...g });
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (editingId) {
      setGodowns(godowns.map(g => g.id === editingId ? { ...g, ...formData } : g));
    } else {
      setGodowns([...godowns, { 
        id: Math.random().toString(36).substr(2, 9), 
        ...formData,
        name: formData.name || 'New Godown'
      }]);
    }
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.2))] -mx-4 -mt-4 md:-mx-8 md:-mt-8 bg-slate-50 relative">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
        <h2 className="text-[18px] font-bold text-slate-800">Manage Godowns</h2>
        <div className="flex items-center gap-3">
          <button onClick={onTransferStock} className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-500 hover:bg-red-100 rounded-full text-[13px] font-bold transition-all cursor-pointer">
            <ArrowRightLeft className="w-4 h-4" /> Transfer Stock
          </button>
          <button 
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-[13px] font-bold transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Godown
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-slate-50 flex flex-col items-center">
        
        {/* Godowns List Table */}
        <div className="w-full bg-white mt-4 border-y border-slate-200">
          <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-slate-50">
            <h3 className="text-[13px] font-bold text-slate-700">Your Godowns ({godowns.length})</h3>
          </div>
          
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-3 font-semibold">Godown Name</th>
                  <th className="px-6 py-3 font-semibold">Godown Type</th>
                  <th className="px-6 py-3 font-semibold">Contact Details</th>
                  <th className="px-6 py-3 font-semibold">Location</th>
                  <th className="px-6 py-3 font-semibold w-24 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {godowns.map((g, index) => (
                  <tr key={g.id} className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                          <Store className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-bold text-slate-800">{g.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wider ${g.type === 'Main Godown' ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-600'}`}>
                        {g.type}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className="text-[13px] text-slate-600">{g.phone || '--'}</span>
                    </td>
                    <td className="px-6 py-3">
                      <span className="text-[13px] text-slate-600">{g.address || '--'}</span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button 
                        onClick={() => openEditModal(g)}
                        className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                        title="Edit Godown"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State Graphic */}
        {godowns.length <= 1 && (
          <div className="flex flex-col items-center justify-center mt-20 max-w-sm text-center">
            <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
               <Store className="w-16 h-16 text-blue-400" />
               <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                  <Store className="w-4 h-4 text-blue-400" />
               </div>
            </div>
            <h3 className="text-[15px] font-bold text-slate-800 mb-2">Your godown list will appear here!</h3>
            <p className="text-[13px] text-slate-500 mb-6">Add your godowns and start transferring stock from one godown to another.</p>
            <button 
              onClick={openAddModal}
              className="flex items-center gap-1.5 px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-[13px] font-bold shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add your first Godown
            </button>
          </div>
        )}
      </div>

      {/* Edit/Add Godown Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <h2 className="text-lg font-bold text-slate-800">{editingId ? 'Edit Godown' : 'Add Godown'}</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Type <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select 
                      className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none appearance-none bg-transparent focus:border-blue-500"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="Main Godown">Main Godown</option>
                      <option value="Other Godown">Other Godown</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Name <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter Godown Name"
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" 
                  />
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Phone No <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" 
                  />
                </div>

                <div className="relative">
                  <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Email ID</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" 
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 mt-2">More Information</h3>
                <div className="grid grid-cols-2 gap-6 items-start">
                  <div className="space-y-6">
                    <div className="relative">
                      <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">GSTIN</label>
                      <input 
                        type="text" 
                        value={formData.gstin}
                        onChange={(e) => setFormData({...formData, gstin: e.target.value})}
                        className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" 
                      />
                    </div>
                    <div className="relative">
                      <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Pincode</label>
                      <input 
                        type="text" 
                        value={formData.pincode}
                        onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                        className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500" 
                      />
                    </div>
                  </div>
                  
                  <div className="relative h-full min-h-[96px]">
                    <label className="text-[11px] font-semibold text-slate-500 absolute -top-2 left-2 bg-white px-1">Godown Address</label>
                    <textarea 
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="w-full h-full min-h-[110px] border border-slate-300 rounded-md px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500 resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 px-6 py-4 bg-white flex justify-end gap-4 shrink-0">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-8 py-2 text-[13px] font-bold text-slate-500 hover:bg-slate-50 rounded-md transition-colors cursor-pointer border border-transparent hover:border-slate-200"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-2 bg-red-500 hover:bg-red-600 text-white text-[13px] font-bold rounded-md shadow-sm transition-colors cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
