import { Unit, Product, CalculatedProduct } from '../types';

const CONVERSION_RATES: Record<Unit, number> = {
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
  ml: 1,
  l: 1000,
  fl_oz: 29.5735,
  gal: 3785.41,
  piece: 1,
};

export const getBaseUnit = (unit: Unit): string => {
  if (['g', 'kg', 'oz', 'lb'].includes(unit)) return '100g';
  if (['ml', 'l', 'fl_oz', 'gal'].includes(unit)) return '100ml';
  return 'piece';
};

export const convertToBase = (quantity: number, unit: Unit): number => {
  return quantity * CONVERSION_RATES[unit];
};

export const calculateUnitPrice = (product: Product): CalculatedProduct => {
  const baseQuantity = convertToBase(product.quantity, product.unit);
  const baseUnit = getBaseUnit(product.unit);
  
  let divisor = 1;
  if (baseUnit === '100g') divisor = 100;
  if (baseUnit === '100ml') divisor = 100;
  
  const pricePerBaseUnit = product.price / (baseQuantity / divisor);
  
  return {
    ...product,
    pricePerBaseUnit,
    baseUnit,
    baseQuantity,
  };
};

export const findBestValue = (products: Product[]): CalculatedProduct | null => {
  if (products.length === 0) return null;
  
  const calculated = products.map(calculateUnitPrice);
  return calculated.reduce((best, current) => 
    current.pricePerBaseUnit < best.pricePerBaseUnit ? current : best
  );
};