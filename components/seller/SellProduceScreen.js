import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';
import AntDesign from '@expo/vector-icons/AntDesign';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function SellProduceScreen({ navigation }) {
  const [vegType, setVegType] = useState('');
  const [qty, setQty] = useState('');
  const [harvestDate, setHarvestDate] = useState('');
  const [price, setPrice] = useState('0.00');

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sell Your Produce</Text>
      </View>

      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Product Details</Text>

        {/* Vegetable Type */}
        <Text style={styles.label}>Vegetable Type</Text>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Select vegetable"
            placeholderTextColor={GRAY}
            value={vegType}
            onChangeText={setVegType}
            style={styles.input}
          />
        </View>

        {/* Quantity + Harvest Date */}
        <View style={styles.twoCol}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Quantity (kg)</Text>
            <View style={styles.inputBox}>
              <TextInput placeholder="e.g. 50" placeholderTextColor={GRAY} value={qty} onChangeText={setQty} keyboardType="numeric" style={styles.input} />
            </View>
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Harvest Date</Text>
            <View style={styles.inputBox}>
              <TextInput placeholder="e.g. 50" placeholderTextColor={GRAY} value={harvestDate} onChangeText={setHarvestDate} style={styles.input} />
            </View>
          </View>
        </View>

        {/* Price */}
        <Text style={styles.label}>Price per kg</Text>
        <View style={styles.inputBox}>
          <TextInput placeholder="0.00" placeholderTextColor={GRAY} value={price} onChangeText={setPrice} keyboardType="decimal-pad" style={styles.input} />
        </View>

        {/* Drop Photo */}
        <View style={styles.dropBox}>
          <View style={styles.dropInner}>
            <View style={styles.dropIconCircle}>
              <AntDesign name="download" size={24} color="white" />
            </View>
            <Text style={styles.dropLabel}>Drop Photo</Text>
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.navigate('SaleConfirmed')}>
          <Text style={styles.submitBtnText}>List Produce for Sale  →</Text>
        </TouchableOpacity>
        <Text style={styles.secureNote}>  Secure transaction guaranteed</Text>

        <View style={{ height: 20 }} />
      </ScrollView>

      <SellerBottomNav activeTab="SellProduce" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingTop: 44, paddingBottom: 12, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 20, marginTop: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  inputBox: { backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  input: { fontSize: 15, color: '#1A1A1A' },
  twoCol: { flexDirection: 'row', gap: 10 },
  halfField: { flex: 1 },
  dropBox: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1.5, borderColor: GREEN, borderStyle: 'dashed', marginBottom: 20, padding: 20 },
  dropInner: { backgroundColor: BG, borderRadius: 12, height: 140, alignItems: 'center', justifyContent: 'center' },
  dropIconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  dropIcon: { fontSize: 28, color: '#fff' },
  dropLabel: { fontSize: 15, color: '#444', fontWeight: '500' },
  submitBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, alignItems: 'center', marginBottom: 10 },
  submitBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secureNote: { textAlign: 'center', color: GRAY, fontSize: 13 },
});
