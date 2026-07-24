const fs = require('fs');

let content = fs.readFileSync('c:/Users/admin/3D Objects/kasho/kasho/src/App.tsx', 'utf8');

// 1. Add imports
const importsToAdd = `import PurchaseBillsView from './components/PurchaseBillsView';
import PaymentOutView from './components/PaymentOutView';
import ExpensesView from './components/ExpensesView';
import PurchaseOrderView from './components/PurchaseOrderView';
import PurchaseReturnView from './components/PurchaseReturnView';`;

content = content.replace(
  "import CreditNoteView from './components/CreditNoteView';",
  "import CreditNoteView from './components/CreditNoteView';\n" + importsToAdd
);

// 2. Update sidebarItems
const oldSidebar = `{ id: 'purchase-menu', label: 'Purchase & Expense', icon: ShoppingCart, subItems: [{ id: 'purchase', label: 'Purchase List' }] },`;
const newSidebar = `{ id: 'purchase-menu', label: 'Purchase & Expense', icon: ShoppingCart, subItems: [
        { id: 'purchase-bills', label: 'Purchase Bills', actionIcon: Plus },
        { id: 'payment-out', label: 'Payment-Out', actionIcon: Plus },
        { id: 'expenses', label: 'Expenses', actionIcon: Plus },
        { id: 'purchase-order', label: 'Purchase Order', actionIcon: Plus },
        { id: 'purchase-return', label: 'Purchase Return/ Dr. Note', actionIcon: Plus }
      ] },`;

content = content.replace(oldSidebar, newSidebar);

// 3. Update renderMainContent switch case
const oldSwitchEnd = `      case 'credit-note':
        return <CreditNoteView />;`;
const newSwitchCases = `      case 'credit-note':
        return <CreditNoteView />;
      case 'purchase-bills':
        return <PurchaseBillsView />;
      case 'payment-out':
        return <PaymentOutView />;
      case 'expenses':
        return <ExpensesView />;
      case 'purchase-order':
        return <PurchaseOrderView />;
      case 'purchase-return':
        return <PurchaseReturnView />;`;

content = content.replace(oldSwitchEnd, newSwitchCases);

fs.writeFileSync('c:/Users/admin/3D Objects/kasho/kasho/src/App.tsx', content, 'utf8');
