export type PartyType = 'customer' | 'vendor';

export interface Party {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: PartyType;
  balance: number; // Positive = Receivable (for customer), Negative = Payable (for vendor)
  address: string;
  gstin?: string;
  partyGroup?: string;
  gstType?: string;
  state?: string;
  shippingAddress?: string;
  asOfDate?: string;
  creditLimit?: number;
  additionalFields?: Record<string, string>;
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
  itemHsn?: string;
  itemCode?: string;
  unit?: string;
  secondaryUnit?: string;
  conversionRate?: number;
  mrp?: number;
  salePriceTaxType?: 'Without Tax' | 'With Tax';
  discountOnSalePrice?: number;
  discountType?: 'Percentage' | 'Amount';
  wholesalePrice?: number;
  wholesalePriceTaxType?: 'Without Tax' | 'With Tax';
  minimumWholesaleQty?: number;
  atPrice?: number;
  asOfDate?: string;
  location?: string;
  images?: string[];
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
  paymentTypes?: { type: string; amount: number; referenceNo?: string }[];
  receiptNo?: string;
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
export interface Godown {
  id: string;
  name: string;
  type: string;
  phone?: string;
  email?: string;
  gstin?: string;
  pincode?: string;
  address?: string;
}

export interface StockTransfer {
  id: string;
  date: string;
  fromGodownId: string;
  toGodownId: string;
  items: {
    itemId: string;
    itemName: string;
    itemCode: string;
    quantity: number;
    unit: string;
  }[];
}