import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ClayCard } from '../components/ClayCard';
import { ProductItem } from '../components/ProductItem';
import { loadProducts, saveProducts } from '../utils/storage';
import { calculateUnitPrice, findBestValue } from '../utils/calculations';
import { Product, CalculatedProduct } from '../types';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

const DEMO_PRODUCTS: Product[] = [
  { id: '1', name: 'Organic Milk', price: 3.49, quantity: 1, unit: 'l', dateAdded: Date.now() },
  { id: '2', name: 'Organic Milk', price: 5.99, quantity: 2, unit: 'l', dateAdded: Date.now() - 1000 },
  { id: '3', name: 'Basmati Rice', price: 4.50, quantity: 500, unit: 'g', dateAdded: Date.now() - 2000 },
  { id: '4', name: 'Basmati Rice', price: 7.99, quantity: 1, unit: 'kg', dateAdded: Date.now() - 3000 },
  { id: '5', name: 'Olive Oil', price: 6.99, quantity: 250, unit: 'ml', dateAdded: Date.now() - 4000 },
  { id: '6', name: 'Olive Oil', price: 11.49, quantity: 500, unit: 'ml', dateAdded: Date.now() - 5000 },
  { id: '7', name: 'Corn Flakes', price: 3.29, quantity: 350, unit: 'g', dateAdded: Date.now() - 6000 },
  { id: '8', name: 'Corn Flakes', price: 5.49, quantity: 750, unit: 'g', dateAdded: Date.now() - 7000 },
  { id: '9', name: 'Ground Coffee', price: 8.99, quantity: 250, unit: 'g', dateAdded: Date.now() - 8000 },
  { id: '10', name: 'Ground Coffee', price: 24.99, quantity: 1, unit: 'kg', dateAdded: Date.now() - 9000 },
];

export const HomeScreen = ({ navigation }: any) => {
  const [products, setProducts] = useState<CalculatedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const data = await loadProducts();
      if (data.length === 0) {
        await saveProducts(DEMO_PRODUCTS);
        const calculated = DEMO_PRODUCTS.map(calculateUnitPrice);
        setProducts(calculated);
      } else {
        const calculated = data.map(calculateUnitPrice);
        setProducts(calculated);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Product', 'Are you sure you want to delete this product?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = products.filter(p => p.id !== id).map(p => ({
            id: p.id,
            name: p.name,
            price: p.price,
            quantity: p.quantity,
            unit: p.unit,
            dateAdded: p.dateAdded,
            barcode: p.barcode,
          })) as Product[];
          await saveProducts(updated);
          setProducts(updated.map(calculateUnitPrice));
        },
      },
    ]);
  };

  const bestValue = findBestValue(products.map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    quantity: p.quantity,
    unit: p.unit,
    dateAdded: p.dateAdded,
    barcode: p.barcode,
  })));

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  return (
    <LinearGradient colors={COLORS.background} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Price Compare</Text>
        <Text style={styles.subtitle}>Find the best value while shopping</Text>
      </View>

      {products.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="basket-outline" size={64} color={COLORS.accent} />
          <Text style={styles.emptyText}>No products yet</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddProduct')}
          >
            <Text style={styles.addButtonText}>Add your first product</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />
          }
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(index * 50)}>
              <ProductItem
                product={item}
                isBestValue={bestValue?.id === item.id}
                onDelete={() => handleDelete(item.id)}
              />
            </Animated.View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddProduct')}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background[0],
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
    marginTop: 4,
  },
  list: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textLight,
    marginTop: 16,
    marginBottom: 24,
  },
  addButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    ...SHADOWS.button,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: FONTS.semiBold,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.fab,
  },
});