import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const TABS = ['pending', 'to_ship', 'shipped', 'returned'];
const TAB_LABELS = { pending: 'Pending', to_ship: 'To Ship', shipped: 'Shipped', returned: 'Returns' };

const STATUS_NEXT = { pending: 'to_ship', to_ship: 'shipped', shipped: 'returned' };
const STATUS_BTN_LABEL = { pending: 'ยืนยันออเดอร์', to_ship: 'ยืนยันจัดส่ง', shipped: 'สิ้นสุด / คืนสินค้า' };

export default function DealManagementScreen({ navigation }) {
  const { currentUser } = useUser();
  const [activeTab, setActiveTab] = useState('to_ship');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [farmId, setFarmId] = useState(null);

  useEffect(() => {
    if (currentUser?.id) fetchFarmId(currentUser.id);
  }, [currentUser]);

  useEffect(() => {
    if (farmId) fetchOrders();
  }, [farmId, activeTab]);

  const fetchFarmId = async (userId) => {
    const { data } = await supabase
      .from('farms')
      .select('id')
      .eq('seller_id', userId)
      .maybeSingle();
    if (data) setFarmId(data.id);
  };

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select(`
        id, quantity, total_price, status, created_at,
        products(name, image_url, price_unit),
        users(full_name, avatar_url)
      `)
      .eq('status', activeTab)
      .eq('products.farm_id', farmId)
      .order('created_at', { ascending: false });
    if (!error && data) setOrders(data.filter(o => o.products));
    setLoading(false);
  };

  const updateStatus = async (orderId, newStatus) => {
    await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
    fetchOrders();
  };

  const printOrder = async (order) => {
    const html = `
      <html><body style="font-family:sans-serif;padding:24px;">
        <h2 style="color:#4CAF50;">ใบสั่งซื้อ</h2>
        <p><b>เลขออเดอร์:</b> ${order.id.slice(0, 8).toUpperCase()}</p>
        <p><b>ผู้ซื้อ:</b> ${order.users?.full_name || '-'}</p>
        <hr/>
        <p><b>สินค้า:</b> ${order.products?.name || '-'}</p>
        <p><b>ปริมาณ:</b> ${order.quantity} ${order.products?.price_unit || ''}</p>
        <p><b>ราคารวม:</b> ฿${order.total_price}</p>
        <hr/>
        <p><b>สถานะ:</b> ${TAB_LABELS[order.status]}</p>
        <p><b>วันที่:</b> ${new Date(order.created_at).toLocaleDateString('th-TH')}</p>
      </body></html>
    `;
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
  };

  const timeAgo = (dateStr) => {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 60000);
    if (diff < 60) return `${diff} mins ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)} hr ago`;
    return `${Math.floor(diff / 1440)} days ago`;
  };

  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Deal Management</Text>
        <TouchableOpacity><Feather name="search" size={24} color="black" /></TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} style={styles.tabItem} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{TAB_LABELS[tab]}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color={GREEN} style={{ marginTop: 50 }} />
        ) : orders.length === 0 ? (
          <Text style={styles.emptyText}>ไม่มีออเดอร์ในหมวดนี้</Text>
        ) : (
          orders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Image
                  source={{ uri: order.users?.avatar_url || 'https://i.pravatar.cc/50' }}
                  style={styles.orderAvatar}
                />
                <View style={styles.orderInfo}>
                  <Text style={styles.orderName}>{order.users?.full_name || '-'}</Text>
                  <Text style={styles.orderMeta}>#{order.id.slice(0, 8)} • {timeAgo(order.created_at)}</Text>
                </View>
                <Text style={styles.orderPrice}>฿{order.total_price}</Text>
              </View>

              <View style={styles.productRow}>
                {order.products?.image_url ? (
                  <Image source={{ uri: order.products.image_url }} style={styles.productImg} />
                ) : (
                  <Entypo name="box" size={16} color="black" style={{ marginRight: 8 }} />
                )}
                <Text style={styles.productText}>
                  {order.products?.name} x{order.quantity} {order.products?.price_unit}
                </Text>
              </View>

              <View style={styles.orderActions}>
                {STATUS_NEXT[activeTab] && (
                  <TouchableOpacity
                    style={styles.arrangeBtn}
                    onPress={() => updateStatus(order.id, STATUS_NEXT[activeTab])}
                  >
                    <Text style={styles.arrangeBtnText}>
                      {STATUS_BTN_LABEL[activeTab]}
                    </Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.printBtn} onPress={() => printOrder(order)}>
                  <AntDesign name="printer" size={24} color="black" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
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
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabText: { fontSize: 14, color: GRAY },
  tabTextActive: { color: GREEN, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: GREEN },
  scroll: { flex: 1 },
  emptyText: { textAlign: 'center', color: GRAY, marginTop: 60, fontSize: 15 },
  orderCard: { backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 8, borderRadius: 16, padding: 14, elevation: 1 },
  orderHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  orderAvatar: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#F5F5F5', marginRight: 10 },
  orderInfo: { flex: 1 },
  orderName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  orderMeta: { fontSize: 12, color: GRAY },
  orderPrice: { fontSize: 16, fontWeight: '700', color: GREEN },
  productRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: BG, borderRadius: 8, padding: 10, marginBottom: 12 },
  productImg: { width: 32, height: 32, borderRadius: 6, marginRight: 8 },
  productText: { fontSize: 14, color: '#444', flex: 1 },
  orderActions: { flexDirection: 'row', gap: 10 },
  arrangeBtn: { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, alignItems: 'center' },
  arrangeBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  printBtn: { width: 48, height: 48, borderRadius: 10, borderWidth: 1, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
});
