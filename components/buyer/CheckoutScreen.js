import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const items = [
  { id: 1, name: 'ออ้อย', subtitle: 'ออ้อยคั้นน้ำสุพรรณบุรี50', price: '0.89', qty: 100, img: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=100' },
  { id: 2, name: 'กะหล่ำปลี', subtitle: 'สดใหม่จากฟาร์มลุงปรีดี', price: '30.50', qty: 100, img: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=100' },
];

export default function CheckoutScreen({ navigation }) {
  const [payment, setPayment] = useState('promptpay');

  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Marketplace')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            <Text style={styles.itemCount}>1 Item</Text>
          </View>
          {items.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={{ uri: item.img }} style={styles.itemImg} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={styles.qtyBtn}><Text>−</Text></TouchableOpacity>
                <Text style={styles.qtyText}>Qty: {item.qty}</Text>
                <TouchableOpacity style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Group Order */}
        <View style={[styles.section, styles.groupCard]}>
          <Text style={styles.groupNeighbors}>3 Neighbors nearby are interested!</Text>
          <Text style={styles.groupJoin}>🚚  Join group for special price.</Text>
          <TouchableOpacity style={styles.joinBtn} onPress={() => navigation.navigate('GroupCheckout')}>
            <Text style={styles.joinBtnText}>👥+  Join Group Order  ✓</Text>
          </TouchableOpacity>
          <Text style={styles.groupNote}>*Payment for Group Order is Waiting for the required number of people to arrive.</Text>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addrName}>📍  Somchai Farming Co.</Text>
            <Text style={styles.addrText}>123 Rural Road, Moo 4, Tambon Na Yao,{'\n'}Chachoengsao, 24160, Thailand</Text>
            <Text style={styles.addrPhone}>+66 81-234-5678</Text>
            <TouchableOpacity style={styles.changeBtn}><Text style={styles.changeBtnText}>Change Address</Text></TouchableOpacity>
          </View>
        </View>

        {/* Payment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {[
            { key: 'promptpay', icon: '📱', title: 'PromptPay QR', sub: 'Fast & Secure' },
            { key: 'card', icon: '💳', title: 'Credit / Debit Card', sub: 'Visa, Mastercard, JCB' },
          ].map((p) => (
            <TouchableOpacity key={p.key} style={[styles.paymentOption, payment === p.key && styles.paymentOptionActive]} onPress={() => setPayment(p.key)}>
              <Text style={styles.payIcon}>{p.icon}</Text>
              <View style={styles.payInfo}>
                <Text style={styles.payTitle}>{p.title}</Text>
                <Text style={styles.paySub}>{p.sub}</Text>
              </View>
              <View style={[styles.radio, payment === p.key && styles.radioActive]}>
                {payment === p.key && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>890.00</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Shipping Fee</Text><Text style={[styles.summaryValue, { color: GREEN }]}>FREE</Text></View>
          <View style={[styles.summaryRow, { marginTop: 8 }]}><Text style={styles.totalLabel}>Total Amount</Text><Text style={styles.totalValue}>890.00</Text></View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => navigation.navigate('OrderStatus')}>
          <Text style={styles.confirmBtnText}>Confirm Payment  🔒</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  back: { fontSize: 24, color: '#1A1A1A' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1 },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 1 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  itemCount: { color: GREEN, fontWeight: '600' },
  itemCard: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  itemImg: { width: 72, height: 72, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  itemSubtitle: { fontSize: 12, color: GRAY },
  itemPrice: { fontSize: 16, fontWeight: '700', color: GREEN, marginTop: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 13, fontWeight: '600', backgroundColor: '#F5F5F5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  groupCard: { backgroundColor: '#E8F5E9', borderWidth: 1, borderColor: '#C8E6C9' },
  groupNeighbors: { fontSize: 14, color: '#1A1A1A', marginBottom: 6 },
  groupJoin: { color: GREEN, fontWeight: '600', fontSize: 14, marginBottom: 12 },
  joinBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  joinBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  groupNote: { fontSize: 12, color: '#E53935', fontWeight: '600', lineHeight: 18 },
  addressCard: { marginTop: 10 },
  addrName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  addrText: { fontSize: 13, color: '#444', lineHeight: 20 },
  addrPhone: { fontSize: 13, color: GRAY, marginTop: 6, marginBottom: 12 },
  changeBtn: { backgroundColor: BG, borderRadius: 30, paddingVertical: 12, alignItems: 'center' },
  changeBtnText: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  paymentOption: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 14, marginBottom: 10 },
  paymentOptionActive: { borderColor: GREEN, backgroundColor: '#E8F5E9' },
  payIcon: { fontSize: 24, marginRight: 12 },
  payInfo: { flex: 1 },
  payTitle: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  paySub: { fontSize: 12, color: GRAY },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#CCC', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: GREEN },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: GREEN },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  summaryLabel: { fontSize: 14, color: GRAY },
  summaryValue: { fontSize: 14, color: '#1A1A1A' },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  totalValue: { fontSize: 16, fontWeight: '700', color: GREEN },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  confirmBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  confirmBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
