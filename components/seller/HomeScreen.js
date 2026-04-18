import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import { Ionicons } from '@expo/vector-icons';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

const days = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];

export default function SellerHomeScreen({ navigation }) {
  const { currentUser, unreadCount } = useUser();

  const [pendingOrders, setPendingOrders] = useState([]);
  const [weeklyRevenue, setWeeklyRevenue] = useState(0);
  const [weeklyBars, setWeeklyBars] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [activeOrders, setActiveOrders] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser?.id) {
      fetchDashboard();
    }
  }, [currentUser]);

  const fetchDashboard = async () => {
    setLoading(true);
    // ดึง farm ของ seller ก่อน
    const { data: farmData } = await supabase
      .from('farms')
      .select('id')
      .eq('seller_id', currentUser.id)
      .maybeSingle();

    if (!farmData) { setLoading(false); return; }

    // ดึง product ids
    const { data: productData } = await supabase
      .from('products')
      .select('id')
      .eq('farm_id', farmData.id);

    const productIds = productData?.map(p => p.id) || [];
    if (productIds.length === 0) { setLoading(false); return; }

    await Promise.all([
      fetchPendingShipments(productIds),
      fetchWeeklyRevenue(productIds),
    ]);
    setLoading(false);
  };

  const fetchPendingShipments = async (productIds) => {
    const { data } = await supabase
      .from('orders')
      .select(`
        id, quantity, total_price, status, created_at,
        product_name, product_image, product_unit,
        products!fk_orders_product ( name, image_url ),
        users!fk_orders_buyer ( full_name )
      `)
      .in('product_id', productIds)
      .in('status', ['pending', 'to_ship'])
      .order('created_at', { ascending: false })
      .limit(5);

    if (data) {
      setPendingOrders(data);
      setActiveOrders(data.length);
    }
  };

  const fetchWeeklyRevenue = async (productIds) => {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    monday.setHours(0, 0, 0, 0);

    const { data } = await supabase
      .from('orders')
      .select('total_price, created_at')
      .in('product_id', productIds)
      .eq('status', 'completed')
      .gte('created_at', monday.toISOString());

    if (data) {
      const bars = [0, 0, 0, 0, 0, 0, 0];
      let total = 0;
      data.forEach(o => {
        const dayIdx = (new Date(o.created_at).getDay() + 6) % 7;
        bars[dayIdx] += parseFloat(o.total_price);
        total += parseFloat(o.total_price);
      });
      setWeeklyBars(bars);
      setWeeklyRevenue(total);
    }
  };

  const maxBar = Math.max(...weeklyBars, 1);
  const todayIdx = (new Date().getDay() + 6) % 7;

  const getStatusLabel = (status) => {
    if (status === 'pending') return 'รอยืนยัน';
    if (status === 'to_ship') return 'ต้องจัดส่ง';
    return status;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: currentUser?.avatar_url || `https://api.dicebear.com/7.x/initials/png?seed=${encodeURIComponent(currentUser?.full_name || 'U')}&backgroundColor=1e95d4&backgroundType=solid&fontSize=40&fontWeight=700` }} style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>ยินดีต้อนรับกลับ,</Text>
              <Text style={styles.name}>เกษตรกร {currentUser?.full_name || 'ผู้ขาย'}!</Text>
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
          <Text style={styles.summaryTitle}>รายได้รายสัปดาห์</Text>
          {loading ? <ActivityIndicator color={GREEN} /> : (
            <View style={styles.summaryRow}>
              <View>
                <View style={styles.revenueRow}>
                  <Text style={styles.revenue}>{weeklyRevenue.toFixed(0)}</Text>
                  <Text style={styles.revenueCurrency}> ฿</Text>
                </View>
                <Text style={styles.revenueLabel}>รายได้สัปดาห์นี้</Text>
              </View>
              <View style={styles.ordersBlock}>
                <Text style={styles.ordersCount}>{activeOrders}</Text>
                <Text style={styles.ordersLabel}>คำสั่งซื้อรอดำเนินการ</Text>
              </View>
            </View>
          )}
          <TouchableOpacity style={styles.analyticsBtn} onPress={() => navigation.navigate('DealManagement')}>
            <Text style={styles.analyticsText}>ดูรายละเอียดคำสั่งซื้อ</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionPrimary} onPress={() => navigation.navigate('SellProduce')}>
            <Entypo name="circle-with-plus" size={24} color="white" />
            <Text style={styles.actionPrimaryText}>ลงขายสินค้า</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionSecondary} onPress={() => navigation.navigate('DealManagement')}>
            <MaterialIcons name="monitor" size={24} color="#1e95d4" />
            <Text style={styles.actionSecondaryText}>จัดการคำสั่งซื้อ</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Revenue Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>รายได้รายสัปดาห์</Text>
            <Text style={styles.chartSub}>7 วันที่ผ่านมา</Text>
          </View>
          <View style={styles.chart}>
            {days.map((day, i) => {
              const val = weeklyBars[i];
              const label = val >= 1000
                ? `${(val / 1000).toFixed(1)}K`
                : val > 0 ? val.toFixed(0) : '';
              return (
                <View key={i} style={styles.barWrapper}>
                  <Text style={[styles.barValue, i === todayIdx && { color: GREEN, fontWeight: '700' }]}>
                    {label}
                  </Text>
                  <View style={[
                    styles.bar,
                    {
                      height: Math.max((val / maxBar) * 100, 4),
                      backgroundColor: i === todayIdx ? GREEN : '#78cede',
                    }
                  ]} />
                  <Text style={[styles.barLabel, i === todayIdx && { fontWeight: '700', color: '#1A1A1A' }]}>{day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Pending Shipments */}
        <View style={styles.shipmentsHeader}>
          <Text style={styles.shipmentsTitle}>รอจัดส่ง</Text>
          {pendingOrders.length > 0 && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>{pendingOrders.length} รายการ</Text>
            </View>
          )}
        </View>

        {loading ? (
          <ActivityIndicator color={GREEN} style={{ marginTop: 20 }} />
        ) : pendingOrders.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="checkmark-circle-outline" size={40} color="#E5E7EB" />
            <Text style={styles.emptyText}>ไม่มีคำสั่งซื้อค้างอยู่</Text>
          </View>
        ) : (
          pendingOrders.map((o) => (
            <TouchableOpacity key={o.id} style={styles.shipmentCard} onPress={() => navigation.navigate('DealManagement')}>
              <Image
                source={{ uri: o.products?.image_url || o.product_image || 'https://via.placeholder.com/64' }}
                style={styles.shipmentImg}
              />
              <View style={styles.shipmentInfo}>
                <Text style={styles.shipmentName} numberOfLines={1}>
                  {o.products?.name || o.product_name || 'สินค้า'}
                </Text>
                <Text style={styles.shipmentBuyer}>
                  ผู้ซื้อ: {o.users?.full_name || 'ลูกค้า'}
                </Text>
                <Text style={styles.shipmentQty}>จำนวน: {o.quantity} {o.product_unit || ''}</Text>
              </View>
              <Text style={styles.shipmentStatus}>{getStatusLabel(o.status)}  ›</Text>
            </TouchableOpacity>
          ))
        )}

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
  revenueRow: { flexDirection: 'row', alignItems: 'flex-end' },
  revenue: { fontSize: 32, fontWeight: '800', color: '#1A1A1A' },
  revenueCurrency: { fontSize: 20, fontWeight: '700', color: GRAY, marginBottom: 4 },
  revenueLabel: { color: GRAY, fontSize: 13, marginTop: 4 },
  ordersBlock: { alignItems: 'flex-end' },
  ordersCount: { fontSize: 32, fontWeight: '800', color: '#1A1A1A' },
  ordersLabel: { color: GRAY, fontSize: 12, textAlign: 'right', maxWidth: 100 },
  analyticsBtn: { backgroundColor: '#b1e4e7', borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  analyticsText: { color: GREEN, fontWeight: '700', fontSize: 14 },

  actionRow: { flexDirection: 'row', marginHorizontal: 12, gap: 10, marginBottom: 4 },
  actionPrimary: { flex: 1, backgroundColor: GREEN, borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center' },
  actionSecondary: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: GREEN },
  actionPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15, marginTop: 4 },
  actionSecondaryText: { color: GREEN, fontWeight: '700', fontSize: 15, marginTop: 4 },

  chartCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, elevation: 1 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  chartTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  chartSub: { fontSize: 13, color: GREEN, fontWeight: '600' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 140 },
  barWrapper: { alignItems: 'center' },
  barValue: { fontSize: 10, color: GRAY, marginBottom: 4, minHeight: 14 },
  bar: { width: 24, borderRadius: 6, marginBottom: 6 },
  barLabel: { fontSize: 12, color: GRAY },

  shipmentsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginVertical: 8 },
  shipmentsTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  newBadge: { backgroundColor: '#FFF3E0', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  newBadgeText: { color: '#E65100', fontWeight: '700', fontSize: 13 },

  shipmentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 8, borderRadius: 14, padding: 12, elevation: 1 },
  shipmentImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12, backgroundColor: '#F3F4F6' },
  shipmentInfo: { flex: 1 },
  shipmentName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  shipmentBuyer: { fontSize: 12, color: GRAY, marginTop: 2 },
  shipmentQty: { fontSize: 13, color: GREEN, fontWeight: '600', marginTop: 2 },
  shipmentStatus: { fontSize: 12, fontWeight: '700', color: '#1A1A1A' },

  emptyBox: { alignItems: 'center', paddingVertical: 30 },
  emptyText: { color: GRAY, marginTop: 8, fontSize: 14 },
});
