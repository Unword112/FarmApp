import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function OrderDetailsScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.navigate('MyOrders')}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Order ID */}
        <View style={styles.section}>
          <View style={styles.orderIdRow}>
            <View style={styles.orderIcon}>
              <Entypo name="box" size={24} color="black" />
            </View>
            <View style={styles.orderIdInfo}>
              <Text style={styles.orderIdLabel}>Order ID</Text>
              <Text style={styles.orderId}>#AG-88291</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>In Transit</Text>
            </View>
          </View>
          <Text style={styles.estArrival}>Est. Arrival: Oct 24</Text>
        </View>

        {/* Delivery Address */}
        <Text style={styles.sectionLabel}>Delivery Address</Text>
        <View style={styles.section}>
          <View style={styles.addrRow}>
            <View style={styles.addrIcon}>
              <Entypo name="address" size={24} color="#17cf26" />
            </View>
            <View style={styles.addrInfo}>
              <Text style={styles.addrName}>Home (Chiang Mai)</Text>
              <Text style={styles.addrText}>123 Rice Field Lane, Mae Rim District, Chiang Mai, 50180, Thailand</Text>
            </View>
          </View>
        </View>

        {/* Items */}
        <Text style={styles.sectionLabel}>Items Ordered</Text>
        <View style={styles.section}>
          {[
            { name: 'Organic Jasmine Rice', farm: 'Green Valley Farm', qty: '5kg', price: '450.00', img: 'https://images.unsplash.com/photo-1568493355665-c6f56b9b2c42?w=100' },
            { name: 'Fresh Root Carrots', farm: 'Sunrise Organic Hub', qty: '2kg', price: '80.00', img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=100' },
          ].map((item) => (
            <View key={item.name} style={styles.itemRow}>
              <Image source={{ uri: item.img }} style={styles.itemImg} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemFarm}>{item.farm}</Text>
                <Text style={styles.itemQty}>Qty: {item.qty}</Text>
              </View>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        {/* Payment Summary */}
        <Text style={styles.sectionLabel}>Payment Summary</Text>
        <View style={styles.section}>
          {[
            { label: 'Subtotal', value: '530.00' },
            { label: 'Delivery Fee', value: '45.00' },
            { label: 'Tax (7%)', value: '37.10' },
          ].map((row) => (
            <View key={row.label} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text style={styles.summaryValue}>{row.value}</Text>
            </View>
          ))}
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>612.10</Text>
          </View>
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionLabel}>Payment Method</Text>
        <View style={styles.section}>
          <View style={styles.payRow}>
            <FontAwesome name="bank" size={24} color="#17cf26" style={{ marginRight: 12 }} />
            <View style={styles.payInfo}>
              <Text style={styles.payTitle}>PromptPay</Text>
              <Text style={styles.paySub}>Ref: 291-882-00</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color="#17cf26" />
          </View>
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  scroll: { flex: 1 },
  section: { backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 4, borderRadius: 16, padding: 16, elevation: 1 },
  sectionLabel: { fontSize: 14, color: GRAY, marginHorizontal: 16, marginTop: 16, marginBottom: 6 },
  orderIdRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  orderIcon: { width: 60, height: 60, borderRadius: 10, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  orderIdInfo: { flex: 1 },
  orderIdLabel: { fontSize: 12, color: GRAY },
  orderId: { fontSize: 20, fontWeight: '800', color: '#1A1A1A' },
  statusBadge: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  statusText: { color: GREEN, fontWeight: '700', fontSize: 13 },
  estArrival: { fontSize: 13, color: GRAY },
  addrRow: { flexDirection: 'row', alignItems: 'flex-start' },
  addrIcon: { marginRight: 10 },
  addrInfo: { flex: 1 },
  addrName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  addrText: { fontSize: 13, color: GRAY, lineHeight: 20 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  itemImg: { width: 72, height: 72, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  itemFarm: { fontSize: 12, color: GREEN, marginTop: 2 },
  itemQty: { fontSize: 12, color: GRAY, marginTop: 4 },
  itemPrice: { fontSize: 16, fontWeight: '700', color: GREEN },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14, color: GRAY },
  summaryValue: { fontSize: 14, color: '#1A1A1A' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E0E0E0', paddingTop: 8, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  totalValue: { fontSize: 16, fontWeight: '700', color: GREEN },
  payRow: { flexDirection: 'row', alignItems: 'center' },
  payInfo: { flex: 1 },
  payTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  paySub: { fontSize: 12, color: GRAY },
});
