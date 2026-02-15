import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ClayCard } from '../components/ClayCard';
import { loadProducts, saveProducts } from '../utils/storage';
import { Product, Unit } from '../types';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

const UNITS: { label: string; value: Unit; category: string }[] = [
  { label: 'Grams (g)', value: 'g', category: 'Weight' },
  { label: 'Kilograms (kg)', value: 'kg', category: 'Weight' },
  { label: 'Ounces (oz)', value: 'oz', category: 'Weight' },
  { label: 'Pounds (lb)', value: 'lb', category: 'Weight' },
  { label: 'Milliliters (ml)', value: 'ml', category: 'Volume' },
  { label: 'Liters (l)', value: 'l', category: 'Volume' },
  { label: 'Fluid Ounces (fl oz)', value: 'fl_oz', category: 'Volume' },
  { label: 'Gallons (gal)', value: 'gal', category: 'Volume' },
  { label: 'Pieces', value: 'piece', category: 'Count' },
];

export const AddProductScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<Unit>('g');
  const [loading, setLoading] = useState(false);
  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleSave = async () => {
    if (!name || !price || !quantity) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    const priceNum = parseFloat(price);
    const qtyNum = parseFloat(quantity);

    if (isNaN(priceNum) || isNaN(qtyNum) || priceNum <= 0 || qtyNum <= 0) {
      Alert.alert('Invalid Input', 'Please enter valid positive numbers');
      return;
    }

    setLoading(true);
    try {
      const existing = await loadProducts();
      const newProduct: Product = {
        id: Date.now().toString(),
        name: name.trim(),
        price: priceNum,
        quantity: qtyNum,
        unit,
        dateAdded: Date.now(),
      };
      
      await saveProducts([...existing, newProduct]);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const simulateBarcodeScan = () => {
    setScanning(true);
    setTimeout(() => {
      const products = ['Whole Milk', 'Brown Rice', 'Olive Oil', 'Honey', 'Almonds'];
      const random = products[Math.floor(Math.random() * products.length)];
      setName(random);
      setScanning(false);
      Alert.alert('Barcode Scanned', `Detected: ${random}`);
    }, 1500);
  };

  return (
    <LinearGradient colors={COLORS.background} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInUp}>
          <Text style={styles.title}>Add Product</Text>
          
          <ClayCard style={styles.formCard}>
            <TouchableOpacity
              style={[styles.scanButton, scanning && styles.scanningButton]}
              onPress={simulateBarcodeScan}
              disabled={scanning}
            >
              {scanning ? (
                <ActivityIndicator color={COLORS.accent} />
              ) : (
                <>
                  <Ionicons name="barcode-outline" size={24} color={COLORS.accent} />
                  <Text style={styles.scanText}>Scan Barcode</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Product Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Organic Milk"
                placeholderTextColor={COLORS.textLight}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Price ($)</Text>
                <TextInput
                  style={styles.input}
                  value={price}
                  onChangeText={setPrice}
                  placeholder="4.50"
                  keyboardType="decimal-pad"
                  placeholderTextColor={COLORS.textLight}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput
                  style={styles.input}
                  value={quantity}
                  onChangeText={setQuantity}
                  placeholder="250"
                  keyboardType="decimal-pad"
                  placeholderTextColor={COLORS.textLight}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Unit</Text>
              <TouchableOpacity
                style={styles.unitButton}
                onPress={() => setShowUnitPicker(!showUnitPicker)}
              >
                <Text style={styles.unitText}>
                  {UNITS.find(u => u.value === unit)?.label}
                </Text>
                <Ionicons name={showUnitPicker ? "chevron-up" : "chevron-down"} size={20} color={COLORS.text} />
              </TouchableOpacity>
              
              {showUnitPicker && (
                <View style={styles.unitList}>
                  {UNITS.map((u) => (
                    <TouchableOpacity
                      key={u.value}
                      style={[
                        styles.unitItem,
                        unit === u.value && styles.unitItemActive,
                      ]}
                      onPress={() => {
                        setUnit(u.value);
                        setShowUnitPicker(false);
                      }}
                    >
                      <Text style={[
                        styles.unitItemText,
                        unit === u.value && styles.unitItemTextActive,
                      ]}>
                        {u.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </ClayCard>

          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.saveButtonText}>Save Product</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: 16,
    paddingTop: 100,
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 24,
  },
  formCard: {
    marginBottom: 24,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: COLORS.accent,
    borderStyle: 'dashed',
  },
  scanningButton: {
    opacity: 0.7,
  },
  scanText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
  },
  unitButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  unitText: {
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.text,
  },
  unitList: {
    marginTop: 8,
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  unitItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  unitItemActive: {
    backgroundColor: '#eef2ff',
  },
  unitItemText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.text,
  },
  unitItemTextActive: {
    color: COLORS.accent,
    fontFamily: FONTS.semiBold,
  },
  saveButton: {
    backgroundColor: COLORS.accent,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    ...SHADOWS.button,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: FONTS.bold,
  },
});