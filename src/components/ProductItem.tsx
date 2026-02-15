import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ClayCard } from './ClayCard';
import { CalculatedProduct } from '../types';
import { COLORS, FONTS } from '../constants/theme';

interface Props {
  product: CalculatedProduct;
  isBestValue?: boolean;
  onDelete?: () => void;
}

export const ProductItem: React.FC<Props> = ({ product, isBestValue, onDelete }) => {
  return (
    <ClayCard style={isBestValue ? styles.bestValue : undefined}>
      <View style={styles.container}>
        <View style={styles.info}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.details}>
            {product.quantity} {product.unit} • ${product.price.toFixed(2)}
          </Text>
          <Text style={styles.unitPrice}>
            ${product.pricePerBaseUnit.toFixed(3)} / {product.baseUnit}
          </Text>
        </View>
        <View style={styles.right}>
          {isBestValue && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEST</Text>
            </View>
          )}
          {onDelete && (
            <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
              <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ClayCard>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  unitPrice: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
  right: {
    alignItems: 'flex-end',
    gap: 8,
  },
  badge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontFamily: FONTS.bold,
  },
  deleteBtn: {
    padding: 8,
  },
  bestValue: {
    borderColor: COLORS.success,
    borderWidth: 2,
  },
});