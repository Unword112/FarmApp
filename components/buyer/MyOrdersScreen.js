import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const TABS = ['All', 'To Ship', 'To Receive', 'Completed'];

const orders = [
  {
    id: 1, farm: 'Green Valley Farm', farmIcon: '🚜',
    status: 'Wait Group Order', statusColor: '#333', statusBg: '#E0E0E0',
    product: 'ออ้อย', subtitle: 'ออ้อยคั้นน้ำสุพรรณบุรี50',
    date: 'Jul 1, 2026', price: '$840.00',
    img: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=100',
    actions: ['Cancel', 'View'],
  },
  {
    id: 2, farm: 'Meadow Brook Dairy', farmIcon: '🚜',
    status: 'Processing', statusColor: '#E65100', statusBg: '#FFF3E0',
    product: 'Fresh Whole Milk (4pk)', subtitle: '',
    date: 'Oct 14, 2023', price: '$18.50',
    img: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=100',
    actions: ['Confirm Receipt', 'Track'],
  },
  {
    id: 3, farm: 'Sunnyside Apiary', farmIcon: '🐝',
    status: 'Delivered', statusColor: GREEN, statusBg: '#E8F5E9',
    product: 'Raw Wildflower Honey', subtitle: '',
    date: 'Oct 10, 2023', price: '$12.00',
    img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=100',
    actions: ['Order Again'],
  },
];

export default function MyOrdersScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} style={styles.tabItem} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {orders.map((order) => (
          <TouchableOpacity key={order.id} style={styles.orderCard} onPress={() => navigation.navigate('OrderDetails')}>
            {/* Farm header */}
            <View style={styles.orderHeader}>
              <Text style={styles.farmIcon}>{order.farmIcon}</Text>
              <Text style={styles.farmName}>{order.farm}</Text>
              <View style={[styles.statusBadge, { backgroundColor: order.statusBg }]}>
                <Text style={[styles.statusText, { color: order.statusColor }]}>{order.status}</Text>
              </View>
            </View>

            {/* Product */}
            <View style={styles.productRow}>
              <Image source={{ uri: order.img }} style={styles.productImg} />
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{order.product}</Text>
                {order.subtitle ? <Text style={styles.productSub}>{order.subtitle}</Text> : null}
                <Text style={styles.orderDate}>Ordered: {order.date}</Text>
                <Text style={styles.orderPrice}>{order.price}</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsRow}>
              {order.actions.map((action, i) => (
                <TouchableOpacity
                  key={action}
                  style={[
                    styles.actionBtn,
                    action === 'Cancel' && styles.cancelBtn,
                    i === 0 && order.actions.length === 1 && styles.fullBtn,
                  ]}
                >
                  <Text style={[
                    styles.actionText,
                    action === 'Cancel' && styles.cancelText,
                    action === 'Confirm Receipt' && styles.confirmText,
                  ]}>{action}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>

      <BuyerBottomNav navigation={navigation} activeTab="Orders" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingTop: 44, paddingBottom: 12, paddingHorizontal: 16, backgroundColor: '#fff', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabText: { fontSize: 13, color: GRAY },
  tabTextActive: { color: GREEN, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: GREEN },
  scroll: { flex: 1 },
  orderCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  orderHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  farmIcon: { fontSize: 18, marginRight: 6 },
  farmName: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  statusBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  statusText: { fontSize: 12, fontWeight: '700' },
  productRow: { flexDirection: 'row', marginBottom: 14 },
  productImg: { width: 80, height: 80, borderRadius: 10, marginRight: 12 },
  productInfo: { flex: 1 },
  productName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  productSub: { fontSize: 12, color: GRAY, marginTop: 2 },
  orderDate: { fontSize: 12, color: GRAY, marginTop: 4 },
  orderPrice: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginTop: 4 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  actionBtn: { flex: 1, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 30, paddingVertical: 12, alignItems: 'center', backgroundColor: '#fff' },
  cancelBtn: { backgroundColor: '#E53935', borderColor: '#E53935' },
  fullBtn: { flex: 1, backgroundColor: BG },
  actionText: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  cancelText: { color: '#fff' },
  confirmText: { color: GREEN },
});
