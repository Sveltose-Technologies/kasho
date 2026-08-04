import { useState, useEffect } from 'react';

export interface TaxRate {
  name: string;
  rate: number;
  type: string;
}

export interface TaxGroup {
  name: string;
  details: string;
}

const DEFAULT_TAX_RATES: TaxRate[] = [
  { name: 'IGST@0%', rate: 0, type: 'IGST' },
  { name: 'SGST@0%', rate: 0, type: 'SGST' },
  { name: 'CGST@0%', rate: 0, type: 'CGST' },
  { name: 'IGST@0.25%', rate: 0.25, type: 'IGST' },
  { name: 'SGST@0.125%', rate: 0.125, type: 'SGST' },
  { name: 'CGST@0.125%', rate: 0.125, type: 'CGST' },
  { name: 'IGST@3%', rate: 3, type: 'IGST' },
  { name: 'SGST@1.5%', rate: 1.5, type: 'SGST' },
  { name: 'CGST@1.5%', rate: 1.5, type: 'CGST' },
  { name: 'IGST@5%', rate: 5, type: 'IGST' },
  { name: 'SGST@2.5%', rate: 2.5, type: 'SGST' },
  { name: 'CGST@2.5%', rate: 2.5, type: 'CGST' },
  { name: 'IGST@12%', rate: 12, type: 'IGST' },
  { name: 'SGST@6%', rate: 6, type: 'SGST' },
  { name: 'CGST@6%', rate: 6, type: 'CGST' },
  { name: 'IGST@18%', rate: 18, type: 'IGST' },
  { name: 'SGST@9%', rate: 9, type: 'SGST' },
  { name: 'CGST@9%', rate: 9, type: 'CGST' },
  { name: 'IGST@28%', rate: 28, type: 'IGST' },
  { name: 'SGST@14%', rate: 14, type: 'SGST' },
  { name: 'CGST@14%', rate: 14, type: 'CGST' },
  { name: 'Exempt', rate: 0, type: 'Other' },
  { name: 'IGST@40%', rate: 40, type: 'IGST' },
  { name: 'SGST@20%', rate: 20, type: 'SGST' },
  { name: 'CGST@20%', rate: 20, type: 'CGST' },
];

const DEFAULT_TAX_GROUPS: TaxGroup[] = [
  { name: 'GST@0%', details: 'SGST@0% CGST@0%' },
  { name: 'GST@0.25%', details: 'SGST@0.125% CGST@0.125%' },
  { name: 'GST@3%', details: 'SGST@1.5% CGST@1.5%' },
  { name: 'GST@5%', details: 'SGST@2.5% CGST@2.5%' },
  { name: 'GST@12%', details: 'SGST@6% CGST@6%' },
  { name: 'GST@18%', details: 'SGST@9% CGST@9%' },
  { name: 'GST@28%', details: 'SGST@14% CGST@14%' },
  { name: 'GST@40%', details: 'SGST@20% CGST@20%' },
];

export function useTaxes() {
  const [taxRates, setTaxRatesState] = useState<TaxRate[]>(() => {
    const saved = localStorage.getItem('kasho_tax_rates');
    return saved ? JSON.parse(saved) : DEFAULT_TAX_RATES;
  });

  const [taxGroups, setTaxGroupsState] = useState<TaxGroup[]>(() => {
    const saved = localStorage.getItem('kasho_tax_groups');
    return saved ? JSON.parse(saved) : DEFAULT_TAX_GROUPS;
  });

  const setTaxRates = (newRates: TaxRate[]) => {
    setTaxRatesState(newRates);
    localStorage.setItem('kasho_tax_rates', JSON.stringify(newRates));
    window.dispatchEvent(new Event('kasho_taxes_changed'));
  };

  const setTaxGroups = (newGroups: TaxGroup[]) => {
    setTaxGroupsState(newGroups);
    localStorage.setItem('kasho_tax_groups', JSON.stringify(newGroups));
    window.dispatchEvent(new Event('kasho_taxes_changed'));
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const savedRates = localStorage.getItem('kasho_tax_rates');
      if (savedRates) {
        setTaxRatesState(JSON.parse(savedRates));
      }
      const savedGroups = localStorage.getItem('kasho_tax_groups');
      if (savedGroups) {
        setTaxGroupsState(JSON.parse(savedGroups));
      }
    };
    window.addEventListener('kasho_taxes_changed', handleStorageChange);
    return () => window.removeEventListener('kasho_taxes_changed', handleStorageChange);
  }, []);

  return { taxRates, setTaxRates, taxGroups, setTaxGroups };
}
