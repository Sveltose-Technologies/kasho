import { useState, useEffect } from 'react';

export interface Unit {
  id: string;
  fullName: string;
  shortName: string;
}

const DEFAULT_UNITS: Unit[] = [
  { id: '1', fullName: 'BAGS', shortName: 'BAG' },
  { id: '2', fullName: 'BOTTLES', shortName: 'BTL' },
  { id: '3', fullName: 'BOX', shortName: 'BOX' },
  { id: '4', fullName: 'BUNDLES', shortName: 'BDL' },
  { id: '5', fullName: 'CANS', shortName: 'CAN' },
  { id: '6', fullName: 'CARTONS', shortName: 'CTN' },
  { id: '7', fullName: 'DOZENS', shortName: 'DZN' },
  { id: '8', fullName: 'GRAMMES', shortName: 'GM' },
  { id: '9', fullName: 'KILOGRAMS', shortName: 'KG' },
  { id: '10', fullName: 'LITRE', shortName: 'LTR' },
  { id: '11', fullName: 'METERS', shortName: 'MTR' },
  { id: '12', fullName: 'MILILITRE', shortName: 'ML' },
  { id: '13', fullName: 'NUMBERS', shortName: 'NOS' },
  { id: '14', fullName: 'PACKS', shortName: 'PAC' },
  { id: '15', fullName: 'PAIRS', shortName: 'PRS' },
  { id: '16', fullName: 'PIECES', shortName: 'PCS' },
  { id: '17', fullName: 'QUINTAL', shortName: 'QTL' },
  { id: '18', fullName: 'ROLLS', shortName: 'ROL' },
  { id: '19', fullName: 'SQUARE FEET', shortName: 'SQF' },
  { id: '20', fullName: 'SQUARE METERS', shortName: 'SQM' },
  { id: '21', fullName: 'TABLETS', shortName: 'TBS' },
];

export function useUnits() {
  const [units, setUnitsState] = useState<Unit[]>(() => {
    const saved = localStorage.getItem('kasho_units');
    return saved ? JSON.parse(saved) : DEFAULT_UNITS;
  });

  const setUnits = (newUnits: Unit[]) => {
    setUnitsState(newUnits);
    localStorage.setItem('kasho_units', JSON.stringify(newUnits));
    
    // Dispatch custom event to notify other components in case they are mounted
    window.dispatchEvent(new Event('kasho_units_changed'));
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('kasho_units');
      if (saved) {
        setUnitsState(JSON.parse(saved));
      }
    };
    window.addEventListener('kasho_units_changed', handleStorageChange);
    return () => window.removeEventListener('kasho_units_changed', handleStorageChange);
  }, []);

  return { units, setUnits };
}
