import fs from 'fs';
import path from 'path';
import { Party, Item, SalesInvoice, Transaction, DashboardStats, BusinessProfile } from '../src/types';

const DB_FILE = path.join(process.cwd(), 'server', 'data.json');

interface Schema {
  parties: Party[];
  items: Item[];
  invoices: SalesInvoice[];
  transactions: Transaction[];
  profile: BusinessProfile;
}

const DEFAULT_DATA: Schema = {
  profile: {
    businessName: 'Jewellery',
    phone: '9201041255',
    gstin: '',
    email: '',
    businessType: '',
    businessCategory: '',
    state: '',
    pincode: '',
    address: ''
  },
  parties: [
    {
      id: 'p1',
      name: 'Acme Corporates',
      phone: '+1 (555) 019-2834',
      email: 'billing@acme.com',
      type: 'customer',
      balance: 1420, // customer owes us $1420
      address: '128 Industrial Parkway, Suite A, New York, NY',
      createdAt: '2026-06-01T10:00:00.000Z'
    },
    {
      id: 'p2',
      name: 'Nexus Retailers',
      phone: '+1 (555) 024-9182',
      email: 'nexus.retail@example.com',
      type: 'customer',
      balance: 0,
      address: '452 Broadway Ave, Seattle, WA',
      createdAt: '2026-06-05T14:30:00.000Z'
    },
    {
      id: 'p3',
      name: 'Zenith Global Solutions',
      phone: '+1 (555) 031-4829',
      email: 'vendor@zenithglobal.com',
      type: 'vendor',
      balance: -750, // we owe Zenith $750
      address: '89 Logistics Way, Chicago, IL',
      createdAt: '2026-06-02T09:15:00.000Z'
    },
    {
      id: 'p4',
      name: 'Pristine Tech Distributing',
      phone: '+1 (555) 048-2831',
      email: 'sales@pristinetech.com',
      type: 'vendor',
      balance: 0,
      address: '100 Tech Drive, San Jose, CA',
      createdAt: '2026-06-10T11:00:00.000Z'
    }
  ],
  items: [
    {
      id: 'i1',
      name: 'Pro Wireless Mouse M300',
      sku: 'MS-W300-BLK',
      purchasePrice: 15.00,
      salePrice: 35.00,
      stock: 42,
      category: 'Peripherals',
      minStockAlert: 10,
      createdAt: '2026-06-01T10:00:00.000Z'
    },
    {
      id: 'i2',
      name: 'Mechanical Backlit Keyboard K800',
      sku: 'KB-M800-RGB',
      purchasePrice: 40.00,
      salePrice: 85.00,
      stock: 18,
      category: 'Peripherals',
      minStockAlert: 5,
      createdAt: '2026-06-01T10:15:00.000Z'
    },
    {
      id: 'i3',
      name: 'UltraWide Curved Monitor 34"',
      sku: 'MN-C34-IPS',
      purchasePrice: 180.00,
      salePrice: 349.99,
      stock: 4, // low stock (min is 5)
      category: 'Monitors',
      minStockAlert: 5,
      createdAt: '2026-06-02T16:20:00.000Z'
    },
    {
      id: 'i4',
      name: 'USB-C Multiport Adapter 8-in-1',
      sku: 'HUB-C8-SLV',
      purchasePrice: 12.50,
      salePrice: 29.99,
      stock: 65,
      category: 'Adapters',
      minStockAlert: 15,
      createdAt: '2026-06-05T11:00:00.000Z'
    },
    {
      id: 'i5',
      name: 'Thunderbolt 4 Pro Cable 2m',
      sku: 'CBL-TB4-2M',
      purchasePrice: 8.00,
      salePrice: 19.99,
      stock: 8, // low stock (min is 10)
      category: 'Cables',
      minStockAlert: 10,
      createdAt: '2026-06-08T13:45:00.000Z'
    }
  ],
  invoices: [
    {
      id: 'inv1',
      invoiceNumber: 'INV-2026-001',
      date: '2026-06-15T14:00:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      items: [
        {
          itemId: 'i1',
          name: 'Pro Wireless Mouse M300',
          quantity: 10,
          unitPrice: 35.00,
          discount: 10, // 10% discount
          total: 315.00
        },
        {
          itemId: 'i2',
          name: 'Mechanical Backlit Keyboard K800',
          quantity: 5,
          unitPrice: 85.00,
          discount: 0,
          total: 425.00
        }
      ],
      subtotal: 740.00,
      discount: 20.00, // flat discount
      tax: 8.25, // NY sales tax approx
      taxAmount: 59.40, // (740 - 20) * 8.25%
      total: 779.40,
      paidAmount: 779.40,
      status: 'paid',
      notes: 'Thank you for your bulk purchase!',
      createdAt: '2026-06-15T14:00:00.000Z'
    },
    {
      id: 'inv2',
      invoiceNumber: 'INV-2026-002',
      date: '2026-06-22T11:30:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      items: [
        {
          itemId: 'i3',
          name: 'UltraWide Curved Monitor 34"',
          quantity: 4,
          unitPrice: 349.99,
          discount: 5, // 5% discount
          total: 1329.96
        }
      ],
      subtotal: 1329.96,
      discount: 0.00,
      tax: 8.25,
      taxAmount: 109.72,
      total: 1439.68,
      paidAmount: 19.68, // partially paid, balance remaining is $1420
      status: 'partial',
      notes: 'Delivery scheduled for Wednesday.',
      createdAt: '2026-06-22T11:30:00.000Z'
    }
  ],
  transactions: [
    {
      id: 't1',
      type: 'sale',
      date: '2026-06-15T14:00:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      invoiceId: 'inv1',
      amount: 779.40,
      description: 'Invoice INV-2026-001 issued',
      createdAt: '2026-06-15T14:00:00.000Z'
    },
    {
      id: 't2',
      type: 'payment',
      date: '2026-06-15T14:15:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      invoiceId: 'inv1',
      amount: 779.40,
      description: 'Received full payment for INV-2026-001',
      createdAt: '2026-06-15T14:15:00.000Z'
    },
    {
      id: 't3',
      type: 'sale',
      date: '2026-06-22T11:30:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      invoiceId: 'inv2',
      amount: 1439.68,
      description: 'Invoice INV-2026-002 issued',
      createdAt: '2026-06-22T11:30:00.000Z'
    },
    {
      id: 't4',
      type: 'payment',
      date: '2026-06-22T11:45:00.000Z',
      partyId: 'p1',
      partyName: 'Acme Corporates',
      invoiceId: 'inv2',
      amount: 19.68,
      description: 'Partial payment received for INV-2026-002',
      createdAt: '2026-06-22T11:45:00.000Z'
    }
  ]
};

export class Database {
  private static ensureDirExists() {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  static read(): Schema {
    this.ensureDirExists();
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf-8');
      return DEFAULT_DATA;
    }
    try {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(content) as Schema;
      if (!data.profile) {
        data.profile = DEFAULT_DATA.profile;
        this.write(data);
      }
      return data;
    } catch (e) {
      console.error('Error reading DB, resetting to default:', e);
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf-8');
      return DEFAULT_DATA;
    }
  }

  static write(data: Schema) {
    this.ensureDirExists();
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  }

  static getStats(): DashboardStats {
    const db = this.read();
    
    // Total Sales
    const salesTotal = db.invoices.reduce((sum, inv) => sum + inv.total, 0);
    
    // Total Receivable (parties with positive balance)
    const receivableTotal = db.parties
      .filter(p => p.type === 'customer' && p.balance > 0)
      .reduce((sum, p) => sum + p.balance, 0);
      
    // Total Payable (parties with negative balance)
    const payableTotal = db.parties
      .filter(p => p.type === 'vendor' && p.balance < 0)
      .reduce((sum, p) => sum + Math.abs(p.balance), 0);

    // Low stock items
    const lowStockCount = db.items.filter(item => item.stock <= item.minStockAlert).length;
    
    // Sort recent invoices (limit 5)
    const recentInvoices = [...db.invoices]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    // Sales Trend Grouped by date (last 7 entries)
    // We can group sales by YYYY-MM-DD
    const trendMap: Record<string, number> = {};
    
    // Prefill last 7 days with 0 so the chart looks nice
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      trendMap[dateStr] = 0;
    }

    db.invoices.forEach(inv => {
      const dateObj = new Date(inv.date);
      const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (dateStr in trendMap) {
        trendMap[dateStr] += inv.total;
      } else {
        // also keep it if it falls inside our timeframe
        trendMap[dateStr] = (trendMap[dateStr] || 0) + inv.total;
      }
    });

    const salesTrend = Object.entries(trendMap).map(([date, amount]) => ({
      date,
      amount: parseFloat(amount.toFixed(2))
    }));

    // Category breakdown
    const categoryMap: Record<string, number> = {};
    db.items.forEach(item => {
      categoryMap[item.category] = (categoryMap[item.category] || 0) + item.stock;
    });

    const categoryBreakdown = Object.entries(categoryMap).map(([category, value]) => ({
      category,
      value
    }));

    return {
      salesTotal: parseFloat(salesTotal.toFixed(2)),
      receivableTotal: parseFloat(receivableTotal.toFixed(2)),
      payableTotal: parseFloat(payableTotal.toFixed(2)),
      lowStockCount,
      itemsCount: db.items.length,
      partiesCount: db.parties.length,
      invoicesCount: db.invoices.length,
      recentInvoices,
      salesTrend,
      categoryBreakdown
    };
  }
}
