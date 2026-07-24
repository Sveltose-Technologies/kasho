const fs = require('fs');

function replaceDollar(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  // Handle DashboardView.tsx
  content = content.replace(/>\$\{stats\.salesTotal/g, '>₹{stats.salesTotal');
  content = content.replace(/>\$\{stats\.receivableTotal/g, '>₹{stats.receivableTotal');
  content = content.replace(/>\$\{stats\.payableTotal/g, '>₹{stats.payableTotal');
  content = content.replace(/>\$\{inv\.total/g, '>₹{inv.total');
  
  // Handle TransactionsView.tsx
  content = content.replace(/: '-'}\$\{tx\.amount/g, ": '-'}₹{tx.amount");
  
  // Handle SalesView.tsx
  content = content.replace(/                \$\{totalSalesAmount/g, '                ₹{totalSalesAmount');
  content = content.replace(/Received: \$\{totalReceived/g, 'Received: ₹{totalReceived');
  content = content.replace(/Balance: \$\{totalBalance/g, 'Balance: ₹{totalBalance');
  content = content.replace(/>\$\{balance\.toFixed/g, '>₹{balance.toFixed');
  content = content.replace(/\(Ledger bal: \$\{c\.balance/g, '(Ledger bal: ₹{c.balance');
  content = content.replace(/\(Price: \$\{i\.salePrice/g, '(Price: ₹{i.salePrice');
  content = content.replace(/>\$\{itemTotal/g, '>₹{itemTotal');
  content = content.replace(/>\$\{subtotal/g, '>₹{subtotal');
  content = content.replace(/>\$\{taxAmount/g, '>₹{taxAmount');
  content = content.replace(/>\$\{total/g, '>₹{total');
  content = content.replace(/>\$\{unpaidBalance/g, '>₹{unpaidBalance');
  content = content.replace(/>\$\{it\.unitPrice/g, '>₹{it.unitPrice');
  content = content.replace(/>\$\{it\.total/g, '>₹{it.total');
  content = content.replace(/>\$\{selectedInvoice/g, '>₹{selectedInvoice');
  content = content.replace(/>-\$\{selectedInvoice/g, '>-₹{selectedInvoice');
  content = content.replace(/>\$\{\(selectedInvoice/g, '>₹{(selectedInvoice');
  content = content.replace(/>\$\{inv\.total\.toFixed/g, '>₹{inv.total.toFixed');

  fs.writeFileSync(filePath, content, 'utf8');
}

replaceDollar('c:/Users/admin/3D Objects/kasho/kasho/src/components/DashboardView.tsx');
replaceDollar('c:/Users/admin/3D Objects/kasho/kasho/src/components/TransactionsView.tsx');
replaceDollar('c:/Users/admin/3D Objects/kasho/kasho/src/components/SalesView.tsx');

console.log('Second pass replacement done.');
