export type Unit = 'g' | 'kg' | 'oz' | 'lb' | 'ml' | 'l' | 'fl_oz' | 'gal' | 'piece';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: Unit;
  barcode?: string;
  dateAdded: number;
}

export interface CalculatedProduct extends Product {
  pricePerBaseUnit: number;
  baseUnit: string;
  baseQuantity: number;
}