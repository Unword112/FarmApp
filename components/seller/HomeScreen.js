import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import { Ionicons } from '@expo/vector-icons';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useUser } from '../../context/UserContext';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

const shipments = [
  { id: 1, name: 'Fresh Romaine Lettuce', buyer: 'Sarah K.', qty: '5kg', status: 'To Ship', img: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=100' },
  { id: 2, name: 'Organic Baby Carrots', buyer: 'Mike R.', qty: '2kg', status: 'To Ship', img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=100' },
  { id: 3, name: 'Red Bell Peppers', buyer: 'Elena G.', qty: '10kg', status: 'Tracking', img: 'https://images.unsplash.com/photo-1526470498-9ae73c665de8?w=100' },
];

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const heights = [30, 60, 100, 70, 50, 40, 20];

export default function SellerHomeScreen({ navigation }) {
  const { currentUser, unreadCount } = useUser();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: currentUser?.avatar_url || 'https://i.pravatar.cc/150?img=52' }} style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.name}>Farmer {currentUser?.full_name || 'John Jidee'}!</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity style={styles.bell} onPress={() => navigation.navigate('Conversations')}>
              <Ionicons name="chatbubble-ellipses" size={24} color="gray" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.bell} onPress={() => navigation.navigate('Notifications')}>
              <Ionicons name="notifications" size={24} color="gray" />
              {unreadCount > 0 && (
                <View style={styles.bellBadge}>
                  <Text style={styles.bellBadgeText}>{unreadCount > 99 ? '99+' : unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Sales Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Today's Sales Summary</Text>
          <View style={styles.summaryRow}>
            <View>
              <View style={styles.revenueRow}>
                <Text style={styles.revenue}>1,500</Text>
                <View style={styles.growthBadge}><Text style={styles.growthText}>↑12%</Text></View>
              </View>
              <Text style={styles.revenueLabel}>Revenue Today</Text>
            </View>
            <View style={styles.ordersBlock}>
              <Text style={styles.ordersCount}>8</Text>
              <Text style={styles.ordersLabel}>Active Orders</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.analyticsBtn}>
            <Text style={styles.analyticsText}>View Analytics Details</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionPrimary} onPress={() => navigation.navigate('SellProduce')}>
            <Entypo name="circle-with-plus" size={24} color="white" />
            <Text style={styles.actionPrimaryText}>List New Product</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionSecondary}>
            <MaterialIcons name="monitor" size={24} color="#1e95d4" />
            <Text style={styles.actionSecondaryText}>Market Prices</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Revenue Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Weekly Revenue</Text>
            <Text style={styles.chartSub}>Last 7 Days</Text>
          </View>
          <View style={styles.chart}>
            {days.map((day, i) => (
              <View key={i} style={styles.barWrapper}>
                <View style={[styles.bar, { height: heights[i], backgroundColor: i === 2 ? GREEN : '#78cede' }]} />
                <Text style={[styles.barLabel, i === 2 && { fontWeight: '700', color: '#1A1A1A' }]}>{day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pending Shipments */}
        <View style={styles.shipmentsHeader}>
          <Text style={styles.shipmentsTitle}>Pending Shipments</Text>
          <View style={styles.newBadge}><Text style={styles.newBadgeText}>3 New</Text></View>
        </View>
        {shipments.map((s) => (
          <TouchableOpacity key={s.id} style={styles.shipmentCard} onPress={() => navigation.navigate('DealManagement')}>
            <Image source={{ uri: s.img }} style={styles.shipmentImg} />
            <View style={styles.shipmentInfo}>
              <Text style={styles.shipmentName}>{s.name}</Text>
              <Text style={styles.shipmentBuyer}>Buyer: {s.buyer}</Text>
              <Text style={styles.shipmentQty}>Qty: {s.qty}</Text>
            </View>
            <Text style={styles.shipmentStatus}>{s.status}  ›</Text>
          </TouchableOpacity>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
      <SellerBottomNav activeTab="SellerHome" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff' },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 10 },
  greeting: { fontSize: 13, color: GRAY },
  name: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  bell: { width: 44, height: 44, borderRadius: 22, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' },
  bellBadge: { position: 'absolute', top: -2, right: -2, backgroundColor: '#FF3B30', borderRadius: 10, minWidth: 18, height: 18, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  bellBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  summaryCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 2 },
  summaryTitle: { fontSize: 14, color: GRAY, marginBottom: 10, textAlign: 'center' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  revenueRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  revenue: { fontSize: 32, fontWeight: '800', color: '#1A1A1A' },
  growthBadge: { backgroundColor: '#b1e4e7', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4 },
  growthText: { color: GREEN, fontWeight: '700', fontSize: 12 },
  revenueLabel: { color: GRAY, fontSize: 13, marginTop: 4 },
  ordersBlock: { alignItems: 'flex-end' },
  ordersCount: { fontSize: 32, fontWeight: '800', color: '#1A1A1A' },
  ordersLabel: { color: GRAY, fontSize: 13 },
  analyticsBtn: { backgroundColor: '#b1e4e7', borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  analyticsText: { color: GREEN, fontWeight: '700', fontSize: 14 },
  actionRow: { flexDirection: 'row', marginHorizontal: 12, gap: 10, marginBottom: 4 },
  actionPrimary: { flex: 1, backgroundColor: GREEN, borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center' },
  actionSecondary: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: GREEN },
  actionIcon: { fontSize: 26, marginBottom: 6 },
  actionPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  actionSecondaryText: { color: GREEN, fontWeight: '700', fontSize: 15 },
  chartCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 1 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  chartTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  chartSub: { fontSize: 13, color: GREEN, fontWeight: '600' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 120 },
  barWrapper: { alignItems: 'center' },
  bar: { width: 24, borderRadius: 6, marginBottom: 6 },
  barLabel: { fontSize: 12, color: GRAY },
  shipmentsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginVertical: 8 },
  shipmentsTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  newBadge: { backgroundColor: '#FFF3E0', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  newBadgeText: { color: '#E65100', fontWeight: '700', fontSize: 13 },
  shipmentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 8, borderRadius: 14, padding: 12, elevation: 1 },
  shipmentImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  shipmentInfo: { flex: 1 },
  shipmentName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  shipmentBuyer: { fontSize: 12, color: GRAY, marginTop: 2 },
  shipmentQty: { fontSize: 13, color: GREEN, fontWeight: '600', marginTop: 2 },
  shipmentStatus: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
});
