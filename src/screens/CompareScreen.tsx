import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ClayCard } from '../components/ClayCard';
import { loadProducts, clearProducts } from '../utils/storage';
import { calculateUnitPrice, findBestValue } from '../utils/calculations';
import { Product, CalculatedProduct } from '../types';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

export const CompareScreen = ({ navigation }: any) => {
  const [groups, setGroups] = useState<Record<string, CalculatedProduct[]>>({});
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    const data = await loadProducts();
    const calculated = data.map(calculateUnitPrice);
    
    const grouped: Record<string, CalculatedProduct[]> = {};
    calculated.forEach(product => {
      const key = product.name.toLowerCase().trim();
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(product);
    });
    
    setGroups(grouped);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all products?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearProducts();
            setGroups({});
          },
        },
      ]
    );
  };

  const renderComparison = ({ item, index }: { item: [string, CalculatedProduct[]], index: number }) => {
    const [name, products] = item;
    const best = findBestValue(products);
    
    return (
      <Animated.View entering={FadeInUp.delay(index * 100)}>
        <ClayCard style={styles.comparisonCard}>
          <Text style={styles.groupTitle}>{name}</Text>
          {products.sort((a, b) => a.pricePerBaseUnit - b.pricePerBaseUnit).map((product) => (
            <View key={product.id} style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productSize}>
                  {product.quantity} {product.unit}
                </Text>
                <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
              </View>
              <View style={styles.valueContainer}>
                <Text style={[
                  styles.unitPrice,
                  best?.id === product.id && styles.bestPrice
                ]}>
                  ${product.pricePerBaseUnit.toFixed(3)}/{product.baseUnit}
                </Text>
                {best?.id === product.id && (
                  <View style={styles.bestBadge}>
                    <Text style={styles.bestText}>BEST VALUE</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </ClayCard>
      </Animated.View>
    );
  };

  const groupArray = Object.entries(groups).filter(([_, products]) => products.length > 1);

  return (
    <LinearGradient colors={COLORS.background} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Comparisons</Text>
        <Text style={styles.subtitle}>Grouped by product name</Text>
      </View>

      <FlatList
        data={groupArray}
        keyExtractor={([key]) => key}
        contentContainerStyle={styles.list}
        renderItem={renderComparison}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="analytics-outline" size={64} color={COLORS.accent} />
            <Text style={styles.emptyText}>No comparisons yet</Text>
            <Text style={styles.emptySubtext}>
              Add multiple sizes of the same product to see comparisons
            </Text>
          </View>
        }
      />

      {groupArray.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
          <Text style={styles.clearText}>Clear All Data</Text>
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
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
  comparisonCard: {
    marginBottom: 16,
  },
  groupTitle: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  productInfo: {
    flex: 1,
  },
  productSize: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
  },
  productPrice: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
    marginTop: 2,
  },
  valueContainer: {
    alignItems: 'flex-end',
  },
  unitPrice: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
  },
  bestPrice: {
    color: COLORS.success,
  },
  bestBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
  },
  bestText: {
    color: 'white',
    fontSize: 10,
    fontFamily: FONTS.bold,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textLight,
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  clearButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: COLORS.danger,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    ...SHADOWS.button,
  },
  clearText: {
    color: 'white',
    fontSize: 16,
    fontFamily: FONTS.semiBold,
  },
});