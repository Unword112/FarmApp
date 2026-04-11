import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function ReviewOrderScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Order</Text>
        <TouchableOpacity><Text style={{ fontSize: 22 }}>🛒</Text></TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🧺</Text>
            <Text style={styles.sectionTitle}>Order Summary</Text>
          </View>
          {[
            { name: 'ออ้อย', sub: 'ออ้อยคั้นน้ำสุพรรณบุรี50', price: '890.00', qty: 'Qty: 100', img: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=100' },
            { name: 'กะหล่ำปลี', sub: '100kg', price: '2,300.00', qty: 'Qty: 100', img: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=100', negotiated: true },
          ].map((item) => (
            <View key={item.name} style={styles.itemRow}>
              <Image source={{ uri: item.img }} style={styles.itemImg} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSub}>{item.sub}</Text>
                <View style={styles.itemPriceRow}>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                  {item.negotiated && <Text style={{ fontSize: 16 }}>🤝</Text>}
                </View>
              </View>
              <View style={styles.qtyBadge}><Text style={styles.qtyText}>{item.qty}</Text></View>
            </View>
          ))}
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🚚</Text>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
          </View>
          <View style={styles.addressCard}>
            <View style={styles.addrRow}>
              <Text style={styles.addrIcon}>📍</Text>
              <View style={styles.addrInfo}>
                <Text style={styles.addrName}>Somchai Garden Farm</Text>
                <Text style={styles.addrText}>123 Moo 4, T. Nong Ya, A. Mueang,{'\n'}Kanchanaburi, 71000</Text>
              </View>
              <TouchableOpacity><Text style={styles.editText}>Edit</Text></TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>💰</Text>
            <Text style={styles.sectionTitle}>Payment Method</Text>
          </View>
          <View style={styles.paymentRow}>
            <View style={styles.ppBadge}><Text style={styles.ppText}>Prompt Pay</Text></View>
            <Text style={styles.paymentTitle}>QR Payment</Text>
            <Text style={{ color: GREEN, fontSize: 22 }}>✓</Text>
          </View>
          <View style={styles.qrBox}>
            <View style={styles.qrPlaceholder}>
              <Text style={{ fontSize: 40 }}>📷</Text>
              <Text style={styles.qrLabel}>Scan to Pay</Text>
            </View>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>3,190.00</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Delivery Fee</Text><Text style={[styles.summaryValue, { color: GREEN }]}>FREE</Text></View>
          <View style={[styles.summaryRow, { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#E0E0E0' }]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>1,395.00</Text>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => navigation.navigate('OrderStatus')}>
          <Text style={styles.confirmText}>Confirm Order  →</Text>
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
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  sectionIcon: { fontSize: 20, marginRight: 8 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  itemImg: { width: 72, height: 72, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  itemSub: { fontSize: 12, color: GRAY },
  itemPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  itemPrice: { fontSize: 16, fontWeight: '700', color: GREEN },
  qtyBadge: { backgroundColor: '#F5F5F5', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  qtyText: { fontSize: 13, fontWeight: '600' },
  addressCard: {},
  addrRow: { flexDirection: 'row', alignItems: 'flex-start' },
  addrIcon: { fontSize: 20, marginRight: 8 },
  addrInfo: { flex: 1 },
  addrName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  addrText: { fontSize: 13, color: GRAY, lineHeight: 20 },
  editText: { color: GREEN, fontWeight: '700', fontSize: 14 },
  paymentRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  ppBadge: { backgroundColor: '#1565C0', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  ppText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  paymentTitle: { fontSize: 15, fontWeight: '600', flex: 1 },
  qrBox: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 20, alignItems: 'center' },
  qrPlaceholder: { alignItems: 'center' },
  qrLabel: { color: GRAY, fontSize: 13, marginTop: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14, color: GRAY },
  summaryValue: { fontSize: 14, color: '#1A1A1A' },
  totalLabel: { fontSize: 16, fontWeight: '700' },
  totalValue: { fontSize: 16, fontWeight: '700', color: GREEN },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  confirmBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  confirmText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
