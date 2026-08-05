import os
import re

file_path = r"c:\Users\admin\3D Objects\kasho\kasho\src\components\DebitNoteForm.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace interface and component name
content = content.replace("interface AddSaleComponentProps {", "interface DebitNoteFormProps {")
content = content.replace("export default function AddSaleComponent({", "export default function DebitNoteForm({")
content = content.replace("}: AddSaleComponentProps) {", "}: DebitNoteFormProps) {")

# Add onCreateDebitNote to props
content = content.replace("onCreateInvoice: (invoiceData: any) => Promise<boolean>;", "onCreateDebitNote?: (invoiceData: any) => Promise<boolean>;")
content = content.replace("  onCreateInvoice,", "  onCreateDebitNote,")

# Replace states
content = content.replace("const [invoicePrefix, setInvoicePrefix] = useState('SBS/26-27');", "const [returnNo, setReturnNo] = useState('1');")
content = content.replace("const [invoiceNumber, setInvoiceNumber] = useState('588');", "const [billNumber, setBillNumber] = useState('');")
content = content.replace("const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);", "const [billDate, setBillDate] = useState('');")
content = content.replace("const [paymentTerms, setPaymentTerms] = useState('Net 15');", "const [date, setDate] = useState(new Date().toISOString().split('T')[0]);")
content = content.replace("const [dueDate, setDueDate] = useState('');", "")

# Replace resetForm
content = content.replace("setInvoicePrefix('SBS/26-27');", "setReturnNo('1');")
content = content.replace("setInvoiceNumber('588');", "setBillNumber('');")
content = content.replace("setInvoiceDate(new Date().toISOString().split('T')[0]);", "setBillDate('');")
content = content.replace("setPaymentTerms('Net 15');", "setDate(new Date().toISOString().split('T')[0]);")
content = content.replace("setDueDate('');", "")

# Title
content = content.replace("!isTabbed && <span className=\"font-bold text-slate-800 text-[15px]\">Sale</span>", "!isTabbed && <span className=\"font-bold text-slate-800 text-[15px]\">Debit Note</span>")

# Customers to Parties (Debit Note is for Purchase Return, so Party)
# In image it says "Party *". I will change "Customer *" to "Party *"
content = content.replace("Customer <span className=\"text-red-500\">*</span>", "Party <span className=\"text-red-500\">*</span>")
content = content.replace("placeholder=\"Select Customer\"", "placeholder=\"Select Party\"")
content = content.replace("const customers = localParties.filter(p => p.type === 'customer');", "const customers = localParties; // Assuming parties can be any or filter as needed")

# Remove Billing Name
content = re.sub(r'<div className="w-full md:w-\[220px\] relative mt-2 md:mt-0">\s*<label className="text-\[11px\].*?Billing Name\(Optional\).*?</label>\s*<input[^>]*value=\{billingName\}[^>]*/>\s*</div>', '', content, flags=re.DOTALL)

# Remove Billing Address
content = re.sub(r'<div className="w-full md:w-\[220px\] relative mt-2">\s*<textarea[^>]*placeholder="Billing Address"[^>]*value=\{billingAddress\}[^>]*/>\s*</div>', '', content, flags=re.DOTALL)

# Replace top right fields
right_form = """          <div className="col-span-1 lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Return No.</span>
              <input type="text" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={returnNo} onChange={(e) => setReturnNo(e.target.value)} />
            </div>
            
            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Bill Number</span>
              <input type="text" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={billNumber} onChange={(e) => setBillNumber(e.target.value)} />
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Bill Date</span>
              <div className="relative">
                <input type="date" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={billDate} onChange={(e) => setBillDate(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">Date</span>
              <div className="relative">
                <input type="date" className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="text-xs text-slate-500 w-24 text-right">State of supply</span>
              <select className="border border-slate-300 rounded text-xs px-2 py-1 outline-none w-[140px]" value={stateOfSupply} onChange={(e) => setStateOfSupply(e.target.value)}>
                {INDIAN_STATES.map(state => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>"""

content = re.sub(r'<div className="col-span-1 lg:col-span-4 flex flex-col gap-3">.*?</div>\s*</div>', right_form + '\n        </div>', content, flags=re.DOTALL)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
