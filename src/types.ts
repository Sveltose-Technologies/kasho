export type PartyType = 'customer' | 'vendor';

export interface Party {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: PartyType;
  balance: number; // Positive = Receivable (for customer), Negative = Payable (for vendor)
  address: string;
  createdAt: string;
}

export interface Item {
  id: string;
  name: string;
  sku: string;
  purchasePrice: number;
  salePrice: number;
  stock: number;
  category: string;
  minStockAlert: number;
  createdAt: string;
}

export interface SalesInvoiceItem {
  itemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  discount: number; // Percentage discount on this item
  total: number;
}

export type InvoiceStatus = 'paid' | 'unpaid' | 'partial';

export interface SalesInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  partyId: string;
  partyName: string; // denormalized for convenience
  items: SalesInvoiceItem[];
  subtotal: number;
  discount: number; // Flat or discount on overall invoice
  tax: number; // Tax percentage
  taxAmount: number;
  total: number;
  paidAmount: number;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'sale' | 'payment' | 'purchase';
  date: string;
  partyId: string;
  partyName: string;
  invoiceId?: string;
  amount: number;
  description: string;
  createdAt: string;
}

export interface DashboardStats {
  salesTotal: number;
  receivableTotal: number;
  payableTotal: number;
  lowStockCount: number;
  itemsCount: number;
  partiesCount: number;
  invoicesCount: number;
  recentInvoices: SalesInvoice[];
  salesTrend: { date: string; amount: number }[];
  categoryBreakdown: { category: string; value: number }[];
}

export interface BusinessProfile {
  businessName: string;
  phone: string;
  gstin: string;
  email: string;
  businessType: string;
  businessCategory: string;
  state: string;
  pincode: string;
  address: string;
}
