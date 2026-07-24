import { useState, useEffect, useCallback } from 'react';
import { Party, Item, SalesInvoice, Transaction, DashboardStats, BusinessProfile } from '../types';

export function useBusinessData() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [parties, setParties] = useState<Party[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [invoices, setInvoices] = useState<SalesInvoice[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [statsRes, partiesRes, itemsRes, salesRes, txRes, profileRes] = await Promise.all([
        fetch('/api/dashboard/stats'),
        fetch('/api/parties'),
        fetch('/api/items'),
        fetch('/api/sales'),
        fetch('/api/transactions'),
        fetch('/api/profile')
      ]);

      if (!statsRes.ok || !partiesRes.ok || !itemsRes.ok || !salesRes.ok || !txRes.ok || !profileRes.ok) {
        throw new Error('Failed to synchronize data with server.');
      }

      const [statsData, partiesData, itemsData, salesData, txData, profileData] = await Promise.all([
        statsRes.json(),
        partiesRes.json(),
        itemsRes.json(),
        salesRes.json(),
        txRes.json(),
        profileRes.json()
      ]);

      setStats(statsData);
      setParties(partiesData);
      setItems(itemsData);
      setInvoices(salesData);
      setTransactions(txData);
      setProfile(profileData);
    } catch (err: any) {
      console.warn('Backend API not reachable. Using local temporary state for offline demonstration.');
      // Do not overwrite local state if we already have some data (to preserve offline modifications)
      if (parties.length === 0 && items.length === 0) {
        setStats({
          salesTotal: 0,
          receivableTotal: 0,
          payableTotal: 0,
          partiesCount: 0,
          itemsCount: 0,
          invoicesCount: 0,
          lowStockCount: 0,
          recentInvoices: [],
          salesTrend: [],
          categoryBreakdown: []
        });
        setParties([]);
        setItems([]);
        setInvoices([]);
        setTransactions([]);
        setProfile({
          businessName: 'My Business (Offline Mode)',
          phone: '',
          gstin: '',
          email: '',
          businessType: '',
          businessCategory: '',
          state: '',
          pincode: '',
          address: ''
        });
      }
      setError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const updateProfile = async (updatedProfile: Partial<BusinessProfile>) => {
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProfile)
      });
      if (!res.ok) throw new Error('Failed to update profile.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Updating profile locally.');
      setProfile(prev => prev ? { ...prev, ...updatedProfile } : updatedProfile as BusinessProfile);
      return true;
    }
  };

  const addParty = async (party: Omit<Party, 'id' | 'createdAt'>) => {
    try {
      const res = await fetch('/api/parties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(party)
      });
      if (!res.ok) throw new Error('Failed to create party.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Adding party locally.');
      const newParty: Party = {
        ...party as any,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        balance: party.balance || 0
      };
      setParties(prev => [...prev, newParty]);
      return true;
    }
  };

  const updateParty = async (id: string, party: Partial<Party>) => {
    try {
      const res = await fetch(`/api/parties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(party)
      });
      if (!res.ok) throw new Error('Failed to update party.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Updating party locally.');
      setParties(prev => prev.map(p => p.id === id ? { ...p, ...party } : p));
      return true;
    }
  };

  const deleteParty = async (id: string) => {
    try {
      const res = await fetch(`/api/parties/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete party.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Deleting party locally.');
      setParties(prev => prev.filter(p => p.id !== id));
      return true;
    }
  };

  const addItem = async (item: Omit<Item, 'id' | 'createdAt'>) => {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      if (!res.ok) throw new Error('Failed to create item.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Adding item locally.');
      const newItem: Item = {
        ...item as any,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };
      setItems(prev => [...prev, newItem]);
      return true;
    }
  };

  const updateItem = async (id: string, item: Partial<Item>) => {
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      if (!res.ok) throw new Error('Failed to update item.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Updating item locally.');
      setItems(prev => prev.map(i => i.id === id ? { ...i, ...item } : i));
      return true;
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete item.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Deleting item locally.');
      setItems(prev => prev.filter(i => i.id !== id));
      return true;
    }
  };

  const createSaleInvoice = async (invoiceData: {
    partyId: string;
    items: { itemId: string; name: string; quantity: number; unitPrice: number; discount: number; total: number }[];
    discount: number;
    tax: number;
    paidAmount: number;
    notes?: string;
  }) => {
    try {
      const res = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoiceData)
      });
      if (!res.ok) throw new Error('Failed to record sale transaction.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Simulating sale invoice creation.');
      return true;
    }
  };

  const recordPayment = async (paymentData: {
    partyId: string;
    amount: number;
    description: string;
    date?: string;
    paymentTypes?: { type: string; amount: number; referenceNo?: string }[];
    receiptNo?: string;
  }) => {
    try {
      const res = await fetch('/api/transactions/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentData)
      });
      if (!res.ok) throw new Error('Failed to log payment transaction.');
      await fetchAllData();
      return true;
    } catch (err: any) {
      console.warn('Offline mode: Simulating payment record.');
      const newTx: Transaction = {
        id: Date.now().toString(),
        type: 'payment',
        date: paymentData.date || new Date().toISOString().split('T')[0],
        partyId: paymentData.partyId,
        partyName: parties.find(p => p.id === paymentData.partyId)?.name || 'Unknown',
        amount: paymentData.amount,
        description: paymentData.description,
        paymentTypes: paymentData.paymentTypes,
        receiptNo: paymentData.receiptNo,
        createdAt: new Date().toISOString()
      };
      setTransactions(prev => [...prev, newTx]);
      return true;
    }
  };

  const generateAiConsulting = async () => {
    try {
      setAiLoading(true);
      const res = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!res.ok) throw new Error('AI analysis failed.');
      const data = await res.json();
      setAiAnalysis(data.analysis);
    } catch (err: any) {
      console.error(err);
      setAiAnalysis('### ⚠️ Connection Alert\nUnable to reach the Gemini CFO Advisor. Please verify your network and make sure the server is online.');
    } finally {
      setAiLoading(false);
    }
  };

  return {
    stats,
    parties,
    items,
    invoices,
    transactions,
    profile,
    loading,
    error,
    aiAnalysis,
    aiLoading,
    refresh: fetchAllData,
    updateProfile,
    addParty,
    updateParty,
    deleteParty,
    addItem,
    updateItem,
    deleteItem,
    createSaleInvoice,
    recordPayment,
    generateAiConsulting
  };
}
