import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const TABS = ['To Ship', 'Pending Shipment', 'Shipped', 'Returns'];

const orders = [
  { id: 1, name: 'John Doe', orderId: '#ORD-9921', time: '2 mins ago', price: '$25.00', paid: true, product: '5kg Organic Fertilizer (x1)', avatar: 'https://i.pravatar.cc/50?img=8' },
  { id: 2, name: 'Sarah Miller', orderId: '#ORD-9918', time: '15 mins ago', price: '$42.50', paid: true, product: 'Garden Tool Set (x1)', avatar: 'https://i.pravatar.cc/50?img=5' },
  { id: 3, name: 'Robert Chen', orderId: '#ORD-9915', time: '1 hr ago', price: '$18.20', paid: true, product: 'Hybrid Tomato Seeds (x3)', avatar: 'https://i.pravatar.cc/50?img=15' },
];

export default function DealManagementScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('To Ship');

  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Deal Management</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity><Feather name="search" size={24} color="black" /></TouchableOpacity>
          <TouchableOpacity><MaterialIcons name="settings" size={24} color="black" /></TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll}>
        <View style={styles.tabs}>
          {TABS.map((tab) => (
            <TouchableOpacity key={tab} style={styles.tabItem} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Group Order Card */}
        <View style={styles.groupCard}>
          <View style={styles.groupHeader}>
            <View style={styles.groupIcon}><Text style={{ fontSize: 20 }}>🌿</Text></View>
            <View style={styles.groupInfo}>
              <Text style={styles.groupProduct}>Premium Organic Fertilizer</Text>
              <Text style={styles.groupOrderId}>Order #GB-9821</Text>
              <View style={styles.groupBadge}><Text style={styles.groupBadgeText}>Group Order: Area A</Text></View>
            </View>
          </View>
          <View style={styles.progressSection}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>4/5 Participants joined</Text>
              <Text style={styles.progressPct}>80%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>
          <View style={styles.waitingBtn}>
            <Text style={styles.waitingText}>Arrange Shipment (Waiting for members)</Text>
          </View>
        </View>

        {/* Individual Orders */}
        {orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Image source={{ uri: order.avatar }} style={styles.orderAvatar} />
              <View style={styles.orderInfo}>
                <Text style={styles.orderName}>{order.name}</Text>
                <Text style={styles.orderMeta}>ID: {order.orderId} • {order.time}</Text>
              </View>
              <View>
                <Text style={styles.orderPrice}>{order.price}</Text>
                {order.paid && <Text style={styles.prepaidBadge}>Prepaid</Text>}
              </View>
            </View>
            <View style={styles.productRow}>
              <Entypo name="box" size={16} color="black" />
              <Text style={styles.productText}>{order.product}</Text>
            </View>
            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.arrangeBtn}>
                <Text style={styles.arrangeBtnText}>Arrange Shipment</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.printBtn}>
                <AntDesign name="printer" size={24} color="black" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>

      <SellerBottomNav activeTab="DealManagement" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, backgroundColor: '#fff' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  headerIcons: { flexDirection: 'row', gap: 14 },
  tabsScroll: { backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0', maxHeight: 48 },
  tabs: { flexDirection: 'row', paddingHorizontal: 8 },
  tabItem: { paddingHorizontal: 14, paddingVertical: 12, position: 'relative' },
  tabText: { fontSize: 14, color: GRAY },
  tabTextActive: { color: GREEN, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 14, right: 14, height: 2, backgroundColor: GREEN },
  scroll: { flex: 1 },
  groupCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 2 },
  groupHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  groupIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#2E4A30', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  groupInfo: { flex: 1 },
  groupProduct: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  groupOrderId: { fontSize: 12, color: GRAY, marginTop: 2 },
  groupBadge: { backgroundColor: '#E3F2FD', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start', marginTop: 6 },
  groupBadgeText: { color: '#1565C0', fontSize: 12, fontWeight: '600' },
  progressSection: { marginBottom: 12 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 13, color: '#444' },
  progressPct: { fontSize: 13, fontWeight: '700', color: '#1565C0' },
  progressBar: { height: 8, backgroundColor: '#E0E0E0', borderRadius: 4 },
  progressFill: { width: '80%', height: '100%', backgroundColor: '#1565C0', borderRadius: 4 },
  waitingBtn: { backgroundColor: BG, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  waitingText: { color: GRAY, fontSize: 14, fontStyle: 'italic' },
  orderCard: { backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 8, borderRadius: 16, padding: 14, elevation: 1 },
  orderHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  orderAvatar: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#F5F5F5', marginRight: 10 },
  orderInfo: { flex: 1 },
  orderName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  orderMeta: { fontSize: 12, color: GRAY },
  orderPrice: { fontSize: 16, fontWeight: '700', color: GREEN, textAlign: 'right' },
  prepaidBadge: { fontSize: 11, color: GRAY, textAlign: 'right' },
  productRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: BG, borderRadius: 8, padding: 10, marginBottom: 12 },
  productIcon: { fontSize: 18, marginRight: 8 },
  productText: { fontSize: 14, color: '#444' },
  orderActions: { flexDirection: 'row', gap: 10 },
  arrangeBtn: { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, alignItems: 'center' },
  arrangeBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  printBtn: { width: 48, height: 48, borderRadius: 10, borderWidth: 1, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
});
