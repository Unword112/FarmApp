import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const pickupPoints = [
  { id: 1, name: '7-Eleven Village Branch', addr: '12/4 Moo 3, Sukhumvit Road', count: '5 nearby', selected: true },
  { id: 2, name: 'Community Center', addr: 'Main Hall, District 5', count: '2 nearby', selected: false },
];

export default function GroupCheckoutScreen({ navigation }) {
  const [selectedPoint, setSelectedPoint] = useState(1);
  const [payment, setPayment] = useState('promptpay');

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Group Checkout</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>🏷  Group Discount Applied</Text>
          </View>
          <View style={styles.itemRow}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=100' }} style={styles.itemImg} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>ออ้อย</Text>
              <Text style={styles.itemSub}>ออ้อยคั้นน้ำสุพรรณบุรี50</Text>
              <Text style={styles.itemQty}>Qty : 100</Text>
            </View>
            <View>
              <Text style={styles.itemPrice}>840.00</Text>
              <Text style={styles.savedText}>Saved  40</Text>
            </View>
          </View>
        </View>

        {/* Pickup Points */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Pickup Points</Text>
            <TouchableOpacity><Text style={styles.viewMap}>🗺  View Map</Text></TouchableOpacity>
          </View>
          {pickupPoints.map((p) => (
            <TouchableOpacity key={p.id} style={[styles.pickupCard, selectedPoint === p.id && styles.pickupCardActive]} onPress={() => setSelectedPoint(p.id)}>
              <View style={styles.pickupHeader}>
                <Text style={styles.pickupName}>{p.name}</Text>
                <View style={styles.nearbyBadge}><Text style={styles.nearbyText}>👥 {p.count}</Text></View>
              </View>
              <Text style={styles.pickupAddr}>{p.addr}</Text>
              <View style={styles.pickupFooter}>
                <View style={[styles.selectBtn, selectedPoint === p.id && styles.selectBtnActive]}>
                  <Text style={[styles.selectBtnText, selectedPoint === p.id && styles.selectBtnTextActive]}>
                    {selectedPoint === p.id ? 'Selected' : 'Select this point'}
                  </Text>
                </View>
                <View style={styles.infoBtn}>
                  <Text style={{ color: GRAY }}>→</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {[
            { key: 'promptpay', icon: '🟦', title: 'PromptPay QR', sub: 'Instant confirmation' },
            { key: 'card', icon: '💳', title: 'Credit / Debit Card', sub: 'Visa, Mastercard, JCB' },
          ].map((p) => (
            <TouchableOpacity key={p.key} style={[styles.payOpt, payment === p.key && styles.payOptActive]} onPress={() => setPayment(p.key)}>
              <View style={[styles.payIconBox, { backgroundColor: p.key === 'promptpay' ? '#1565C0' : '#78909C' }]}>
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 11 }}>{p.key === 'promptpay' ? 'PP' : '💳'}</Text>
              </View>
              <View style={styles.payInfo}><Text style={styles.payTitle}>{p.title}</Text><Text style={styles.paySub}>{p.sub}</Text></View>
              <View style={[styles.radio, payment === p.key && styles.radioActive]}>
                {payment === p.key && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Total */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <View style={styles.totalRow}>
            <Text style={styles.totalAmount}>840.00</Text>
            <View style={styles.savedBadge}><Text style={styles.savedBadgeText}>Saved  50 total</Text></View>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => navigation.navigate('GroupOrderStatus')}>
          <Text style={styles.confirmBtnText}>Confirm & Join Group  →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  back: { fontSize: 24 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  scroll: { flex: 1 },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  discountBadge: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, alignSelf: 'flex-start', marginBottom: 12 },
  discountText: { color: GREEN, fontWeight: '700', fontSize: 13 },
  itemRow: { flexDirection: 'row', alignItems: 'center' },
  itemImg: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  itemSub: { fontSize: 12, color: GRAY },
  itemQty: { fontSize: 13, color: GRAY, marginTop: 4 },
  itemPrice: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', textAlign: 'right' },
  savedText: { fontSize: 12, color: GREEN, textAlign: 'right' },
  viewMap: { color: GREEN, fontWeight: '600', fontSize: 13 },
  pickupCard: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 14, marginBottom: 10 },
  pickupCardActive: { borderColor: GREEN, backgroundColor: '#E8F5E9' },
  pickupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  pickupName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  nearbyBadge: { backgroundColor: '#E8F5E9', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3 },
  nearbyText: { color: GREEN, fontSize: 12, fontWeight: '600' },
  pickupAddr: { fontSize: 13, color: GRAY, marginBottom: 12 },
  pickupFooter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  selectBtn: { flex: 1, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 30, paddingVertical: 10, alignItems: 'center', backgroundColor: '#fff' },
  selectBtnActive: { backgroundColor: GREEN, borderColor: GREEN },
  selectBtnText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  selectBtnTextActive: { color: '#fff', fontWeight: '700' },
  infoBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' },
  payOpt: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 14, marginBottom: 10 },
  payOptActive: { borderColor: GREEN, backgroundColor: '#E8F5E9' },
  payIconBox: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  payInfo: { flex: 1 },
  payTitle: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  paySub: { fontSize: 12, color: GRAY },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#CCC', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: GREEN },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: GREEN },
  totalSection: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 1 },
  totalLabel: { fontSize: 14, color: GRAY, marginBottom: 4 },
  totalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalAmount: { fontSize: 28, fontWeight: '800', color: '#1A1A1A' },
  savedBadge: { backgroundColor: '#E8F5E9', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5 },
  savedBadgeText: { color: GREEN, fontWeight: '600', fontSize: 13 },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  confirmBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  confirmBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
