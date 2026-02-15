import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

const STORAGE_KEY = '@unit_price_products';

export const saveProducts = async (products: Product[]): Promise<void> => {
  try {
    const json = JSON.stringify(products);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (e) {
    console.error('Error saving products', e);
    throw e;
  }
};

export const loadProducts = async (): Promise<Product[]> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Error loading products', e);
    return [];
  }
};

export const clearProducts = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing products', e);
    throw e;
  }
};