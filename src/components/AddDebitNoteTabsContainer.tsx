import React, { useState } from 'react';
import DebitNoteForm from './DebitNoteForm';
import { Party, Item } from '../types';
import { Plus, X } from 'lucide-react';

interface AddDebitNoteTabsContainerProps {
  onClose: () => void;
  parties: Party[];
  items: Item[];
  onCreateDebitNote?: (invoiceData: any) => Promise<boolean>;
  onAddParty: (party: Omit<Party, 'id' | 'createdAt' | 'balance'>) => Promise<boolean>;
}

export default function AddDebitNoteTabsContainer(props: AddDebitNoteTabsContainerProps) {
  const [tabs, setTabs] = useState([{ id: 1 }]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [nextId, setNextId] = useState(2);

  const handleAddTab = () => {
    setTabs([...tabs, { id: nextId }]);
    setActiveTabId(nextId);
    setNextId(nextId + 1);
  };

  const handleCloseTab = (id: number) => {
    const newTabs = tabs.filter(t => t.id !== id);
    if (newTabs.length === 0) {
      props.onClose();
    } else {
      setTabs(newTabs);
      if (activeTabId === id) {
        setActiveTabId(newTabs[newTabs.length - 1].id);
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] overflow-hidden text-sm font-sans flex flex-col z-50 absolute inset-0">
      <div className="bg-slate-200 flex items-end pt-2 px-2 gap-1 overflow-x-auto border-b border-slate-300">
        {tabs.map((tab, idx) => (
          <div
            key={tab.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg cursor-pointer transition-colors ${
              activeTabId === tab.id
                ? 'bg-white text-blue-600 font-bold border-t-2 border-blue-600'
                : 'bg-slate-100 text-slate-600 hover:bg-white/60'
            }`}
            onClick={() => setActiveTabId(tab.id)}
          >
            <span>Debit Note #{idx + 1}</span>
            <X 
              className="w-3.5 h-3.5 hover:text-red-500 hover:bg-red-50 rounded" 
              onClick={(e) => { 
                e.stopPropagation(); 
                handleCloseTab(tab.id); 
              }} 
            />
          </div>
        ))}
        <div className="ml-2 pb-2">
          <button onClick={handleAddTab} className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="ml-auto flex items-center pr-2 mb-1">
           <button onClick={props.onClose} className="p-1 hover:bg-slate-300 rounded text-slate-500 font-bold">
             <X className="w-5 h-5" />
           </button>
        </div>
      </div>
      
      <div className="flex-1 relative bg-white">
        {tabs.map(tab => (
          <div key={tab.id} className="absolute inset-0" style={{ display: activeTabId === tab.id ? 'block' : 'none' }}>
            <DebitNoteForm 
              {...props} 
              isTabbed={true}
              onClose={() => handleCloseTab(tab.id)} 
            />
          </div>
        ))}
      </div>
    </div>
  );
}
