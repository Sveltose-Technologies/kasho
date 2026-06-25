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
      console.error(err);
      setError(err.message || 'Failed to connect to the business API.');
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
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
      alert(err.message);
      return false;
    }
  };

  const recordPayment = async (paymentData: {
    partyId: string;
    amount: number;
    description: string;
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
      alert(err.message);
      return false;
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
