import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { Database } from './server/db';
import { Party, Item, SalesInvoice, Transaction } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log('Gemini AI Client initialized successfully.');
  } else {
    console.warn('GEMINI_API_KEY is not defined or is placeholder. AI Advisor will operate in offline mock mode.');
  }
} catch (e) {
  console.error('Failed to initialize Gemini Client:', e);
}

// ---------------------- API ROUTES ----------------------

// Dashboard Stats
app.get('/api/dashboard/stats', (req, res) => {
  try {
    const stats = Database.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// PROFILE API
app.get('/api/profile', (req, res) => {
  try {
    const db = Database.read();
    res.json(db.profile);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

app.put('/api/profile', (req, res) => {
  try {
    const db = Database.read();
    db.profile = { ...db.profile, ...req.body };
    Database.write(db);
    res.json(db.profile);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// PARTIES API
app.get('/api/parties', (req, res) => {
  try {
    const db = Database.read();
    res.json(db.parties);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch parties' });
  }
});

app.post('/api/parties', (req, res) => {
  try {
    const db = Database.read();
    const newParty: Party = {
      id: 'party_' + Date.now(),
      name: req.body.name,
      phone: req.body.phone || '',
      email: req.body.email || '',
      type: req.body.type || 'customer',
      balance: Number(req.body.balance) || 0,
      address: req.body.address || '',
      createdAt: new Date().toISOString()
    };
    db.parties.push(newParty);
    Database.write(db);
    res.status(201).json(newParty);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create party' });
  }
});

app.put('/api/parties/:id', (req, res) => {
  try {
    const db = Database.read();
    const index = db.parties.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Party not found' });
    }
    db.parties[index] = {
      ...db.parties[index],
      name: req.body.name || db.parties[index].name,
      phone: req.body.phone !== undefined ? req.body.phone : db.parties[index].phone,
      email: req.body.email !== undefined ? req.body.email : db.parties[index].email,
      type: req.body.type || db.parties[index].type,
      balance: req.body.balance !== undefined ? Number(req.body.balance) : db.parties[index].balance,
      address: req.body.address !== undefined ? req.body.address : db.parties[index].address,
    };
    Database.write(db);
    res.json(db.parties[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update party' });
  }
});

app.delete('/api/parties/:id', (req, res) => {
  try {
    const db = Database.read();
    const index = db.parties.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Party not found' });
    }
    db.parties.splice(index, 1);
    Database.write(db);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete party' });
  }
});

// ITEMS API
app.get('/api/items', (req, res) => {
  try {
    const db = Database.read();
    res.json(db.items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

app.post('/api/items', (req, res) => {
  try {
    const db = Database.read();
    const newItem: Item = {
      id: 'item_' + Date.now(),
      name: req.body.name,
      sku: req.body.sku || '',
      purchasePrice: Number(req.body.purchasePrice) || 0,
      salePrice: Number(req.body.salePrice) || 0,
      stock: Number(req.body.stock) || 0,
      category: req.body.category || 'General',
      minStockAlert: Number(req.body.minStockAlert) || 5,
      createdAt: new Date().toISOString()
    };
    db.items.push(newItem);
    Database.write(db);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create item' });
  }
});

app.put('/api/items/:id', (req, res) => {
  try {
    const db = Database.read();
    const index = db.items.findIndex(i => i.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }
    db.items[index] = {
      ...db.items[index],
      name: req.body.name || db.items[index].name,
      sku: req.body.sku !== undefined ? req.body.sku : db.items[index].sku,
      purchasePrice: req.body.purchasePrice !== undefined ? Number(req.body.purchasePrice) : db.items[index].purchasePrice,
      salePrice: req.body.salePrice !== undefined ? Number(req.body.salePrice) : db.items[index].salePrice,
      stock: req.body.stock !== undefined ? Number(req.body.stock) : db.items[index].stock,
      category: req.body.category || db.items[index].category,
      minStockAlert: req.body.minStockAlert !== undefined ? Number(req.body.minStockAlert) : db.items[index].minStockAlert,
    };
    Database.write(db);
    res.json(db.items[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

app.delete('/api/items/:id', (req, res) => {
  try {
    const db = Database.read();
    const index = db.items.findIndex(i => i.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }
    db.items.splice(index, 1);
    Database.write(db);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// SALES INVOICES & BILLING API
app.get('/api/sales', (req, res) => {
  try {
    const db = Database.read();
    res.json(db.invoices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
});

app.post('/api/sales', (req, res) => {
  try {
    const db = Database.read();
    const { partyId, items: invoiceItems, discount, tax, paidAmount, notes } = req.body;

    const party = db.parties.find(p => p.id === partyId);
    if (!party) {
      return res.status(400).json({ error: 'Party not found' });
    }

    // Process invoice items, update inventory stocks
    const processedItems = invoiceItems.map((item: any) => {
      const inventoryItem = db.items.find(i => i.id === item.itemId);
      if (inventoryItem) {
        // Decrease stock
        inventoryItem.stock = Math.max(0, inventoryItem.stock - item.quantity);
      }
      return {
        itemId: item.itemId,
        name: item.name,
        quantity: Number(item.quantity),
        unitPrice: Number(item.unitPrice),
        discount: Number(item.discount || 0),
        total: Number(item.total)
      };
    });

    const subtotal = processedItems.reduce((sum: number, item: any) => sum + item.total, 0);
    const flatDiscount = Number(discount) || 0;
    const taxRate = Number(tax) || 0;
    const taxAmount = parseFloat(((subtotal - flatDiscount) * (taxRate / 100)).toFixed(2));
    const total = parseFloat((subtotal - flatDiscount + taxAmount).toFixed(2));
    const paid = Number(paidAmount) || 0;
    const unpaidAmount = parseFloat((total - paid).toFixed(2));

    // Update Party Balance
    // Since it's a sales invoice, the party owes us money.
    // So the party balance increases by the unpaidAmount.
    party.balance = parseFloat((party.balance + unpaidAmount).toFixed(2));

    const invoiceNumber = 'INV-' + new Date().getFullYear() + '-' + String(db.invoices.length + 1).padStart(3, '0');
    const newInvoice: SalesInvoice = {
      id: 'inv_' + Date.now(),
      invoiceNumber,
      date: new Date().toISOString(),
      partyId,
      partyName: party.name,
      items: processedItems,
      subtotal,
      discount: flatDiscount,
      tax: taxRate,
      taxAmount,
      total,
      paidAmount: paid,
      status: paid >= total ? 'paid' : paid > 0 ? 'partial' : 'unpaid',
      notes,
      createdAt: new Date().toISOString()
    };

    db.invoices.push(newInvoice);

    // Create a transaction record for the sale
    const saleTransaction: Transaction = {
      id: 't_sale_' + Date.now(),
      type: 'sale',
      date: newInvoice.date,
      partyId,
      partyName: party.name,
      invoiceId: newInvoice.id,
      amount: total,
      description: `Invoice ${invoiceNumber} issued`,
      createdAt: new Date().toISOString()
    };
    db.transactions.push(saleTransaction);

    // Create a transaction record for payment if any paidAmount was supplied
    if (paid > 0) {
      const paymentTransaction: Transaction = {
        id: 't_pay_' + (Date.now() + 1),
        type: 'payment',
        date: newInvoice.date,
        partyId,
        partyName: party.name,
        invoiceId: newInvoice.id,
        amount: paid,
        description: `Payment received for invoice ${invoiceNumber}`,
        createdAt: new Date().toISOString()
      };
      db.transactions.push(paymentTransaction);
    }

    Database.write(db);
    res.status(201).json(newInvoice);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to process sale invoice' });
  }
});

// TRANSACTIONS API (View history, log custom payment received)
app.get('/api/transactions', (req, res) => {
  try {
    const db = Database.read();
    res.json(db.transactions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

app.post('/api/transactions/payment', (req, res) => {
  try {
    const db = Database.read();
    const { partyId, amount, description } = req.body;
    const party = db.parties.find(p => p.id === partyId);
    if (!party) {
      return res.status(404).json({ error: 'Party not found' });
    }

    const payAmount = Number(amount);
    if (isNaN(payAmount) || payAmount <= 0) {
      return res.status(400).json({ error: 'Invalid payment amount' });
    }

    // Update Party Balance
    // Customer pays us -> decreases balance (they owe us less)
    // Vendor pays us or we pay vendor -> let's assume standard payment received for customer
    // adjust party balance accordingly
    if (party.type === 'customer') {
      party.balance = parseFloat((party.balance - payAmount).toFixed(2));
    } else {
      // Vendor payment (we pay vendor, balance becomes less negative)
      party.balance = parseFloat((party.balance + payAmount).toFixed(2));
    }

    const newTx: Transaction = {
      id: 't_payment_' + Date.now(),
      type: 'payment',
      date: new Date().toISOString(),
      partyId,
      partyName: party.name,
      amount: payAmount,
      description: description || `Payment of $${payAmount} processed`,
      createdAt: new Date().toISOString()
    };

    db.transactions.push(newTx);
    Database.write(db);

    res.status(201).json(newTx);
  } catch (error) {
    res.status(500).json({ error: 'Failed to process payment' });
  }
});

// GEMINI AI ADVISOR ENDPOINT
app.post('/api/ai/advisor', async (req, res) => {
  try {
    const stats = Database.getStats();
    const db = Database.read();

    const lowStockItems = db.items.filter(i => i.stock <= i.minStockAlert).map(i => `${i.name} (Stock: ${i.stock}, Min Required: ${i.minStockAlert})`);
    const customersWithBalance = db.parties.filter(p => p.type === 'customer' && p.balance > 0).map(p => `${p.name} ($${p.balance})`);
    const vendorsWithBalance = db.parties.filter(p => p.type === 'vendor' && p.balance < 0).map(p => `${p.name} ($${Math.abs(p.balance)})`);

    const prompt = `You are an elite CFO and Business Intelligence Advisor. Evaluate the current financial health of the business and provide actionable advice.
    
    Here is the live dashboard telemetry:
    - Total Sales Revenue: $${stats.salesTotal}
    - Total Outstanding Customer Accounts Receivable (Receivable): $${stats.receivableTotal}
    - Total Supplier/Vendor Accounts Payable (Payable): $${stats.payableTotal}
    - Low-Stock Inventory Alerts: ${stats.lowStockCount} items
    - Total Active Items: ${stats.itemsCount}
    - Total Parties (Clients/Vendors): ${stats.partiesCount}
    - Total Billing Invoices Issued: ${stats.invoicesCount}
    
    Specific Warning Details:
    - Low Stock Products: [${lowStockItems.join(', ') || 'None'}]
    - Customers owing money: [${customersWithBalance.join(', ') || 'None'}]
    - Vendors we owe money to: [${vendorsWithBalance.join(', ') || 'None'}]
    
    Format your response with the following strictly organized visual headers:
    1. 📊 **Financial Health Assessment**: Overview of the sales volume vs receivables/payables.
    2. 🚨 **Critical Vulnerability Alerts**: List any alarming cash flow delays, high receivables, low stock warnings, or immediate billing actions.
    3. 💡 **Actionable CFO Recommendations**: Concrete strategic next steps to collect payments, reorder items, optimize margins, and improve profitability. Provide a sample template for a reminder email if any customer owes money.
    
    Ensure the advice is professional, concise, encouraging, and provides real value to a small-to-medium business owner. Use clean bullet points and clear formatting.`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });
      res.json({ analysis: response.text });
    } else {
      // Elegant fallback if GEMINI_API_KEY is not configured
      const fallbackAnalysis = `### 📊 **Financial Health Assessment (Demo Mode)**
The business has generated a total sales revenue of **$${stats.salesTotal}** with an outstanding Accounts Receivable of **$${stats.receivableTotal}** and Accounts Payable of **$${stats.payableTotal}**. 

### 🚨 **Critical Vulnerability Alerts**
* **Receivable Risk**: Customers owe you **$${stats.receivableTotal}** which is locking up valuable operating capital.
* **Low Stock Risk**: There are **${stats.lowStockCount}** item(s) running below their minimum alert levels, threatening potential stockouts.

### 💡 **Actionable CFO Recommendations**
1. **Accelerate Receivables**: Initiate friendly follow-up notifications to accounts with pending balances (especially **${customersWithBalance[0] || 'your active clients'}**).
2. **Replenish Inventory**: Reorder low stock items like **${lowStockItems[0] || 'key product lines'}** to avoid sales disruptions.
3. **Optimized Accounts Payable**: Schedule payments to vendors near due dates to optimize liquidity.

*Note: Please add your GEMINI_API_KEY in the Secrets panel to activate live AI-generated business consulting tailored to your exact transactions.*`;
      res.json({ analysis: fallbackAnalysis });
    }
  } catch (error) {
    console.error('AI Advisor Error:', error);
    res.status(500).json({ error: 'AI analysis failed' });
  }
});

// --------------------------------------------------------

async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
