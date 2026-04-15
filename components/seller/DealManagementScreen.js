import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert, RefreshControl,
} from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const TABS = ['pending', 'to_ship', 'shipped', 'completed', 'returned'];
const TAB_LABELS = { pending: 'รอยืนยัน', to_ship: 'เตรียมส่ง', shipped: 'กำลังส่ง', completed: 'สำเร็จ', returned: 'คืน/ยกเลิก' };

const STATUS_FLOW = {
  pending:  { next: 'to_ship',  btnLabel: 'ยืนยันออเดอร์',   btnColor: '#2563EB' },
  to_ship:  { next: 'shipped',  btnLabel: 'ยืนยันจัดส่งแล้ว', btnColor: GREEN },
  shipped:  { next: 'completed', btnLabel: 'จัดส่งสำเร็จ',    btnColor: '#059669' },
};

const STATUS_BADGE = {
  pending:   { text: 'รอยืนยัน',         color: '#D97706', bg: '#FEF3C7' },
  to_ship:   { text: 'เตรียมจัดส่ง',     color: '#2563EB', bg: '#DBEAFE' },
  shipped:   { text: 'กำลังจัดส่ง',      color: '#166534', bg: '#DCFCE7' },
  returned:  { text: 'คืน/ยกเลิก',       color: '#DC2626', bg: '#FEE2E2' },
  completed: { text: 'สำเร็จ',           color: '#059669', bg: '#D1FAE5' },
};

export default function DealManagementScreen({ navigation }) {
  const { currentUser } = useUser();
  const [activeTab, setActiveTab] = useState('pending');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [farmId, setFarmId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null); // track which order is being updated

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

  const fetchOrders = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      // ดึง product IDs ของฟาร์มนี้ก่อน เพื่อ filter orders
      const { data: productData } = await supabase
        .from('products')
        .select('id')
        .eq('farm_id', farmId);

      const productIds = productData?.map((p) => p.id) || [];

      if (productIds.length === 0) {
        setOrders([]);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select(`
          id, quantity, total_price, status, created_at,
          products!fk_orders_product (name, image_url, price_unit),
          users!fk_orders_buyer (full_name, avatar_url)
        `)
        .eq('status', activeTab)
        .in('product_id', productIds)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data?.filter((o) => o.products) || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
      Alert.alert('ข้อผิดพลาด', 'โหลดออเดอร์ไม่สำเร็จ');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleUpdateStatus = (order) => {
    const flow = STATUS_FLOW[order.status];
    if (!flow) return;

    const nextBadge = STATUS_BADGE[flow.next];
    Alert.alert(
      'ยืนยันการเปลี่ยนสถานะ',
      `เปลี่ยนสถานะออเดอร์ #${order.id.slice(0, 8).toUpperCase()} เป็น "${nextBadge?.text || flow.next}" ?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ยืนยัน',
          onPress: () => updateStatus(order.id, flow.next),
        },
      ]
    );
  };

  const handleCancelOrder = (order) => {
    Alert.alert(
      'ยกเลิกออเดอร์',
      `ต้องการยกเลิกออเดอร์ #${order.id.slice(0, 8).toUpperCase()} ?`,
      [
        { text: 'ไม่ยกเลิก', style: 'cancel' },
        { text: 'ยืนยันยกเลิก', style: 'destructive', onPress: () => updateStatus(order.id, 'returned') },
      ]
    );
  };

  const updateStatus = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      await fetchOrders();
    } catch (err) {
      console.error('Error updating status:', err);
      Alert.alert('ข้อผิดพลาด', 'อัปเดตสถานะไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setUpdatingId(null);
    }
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
        <p><b>สถานะ:</b> ${TAB_LABELS[order.status] || order.status}</p>
        <p><b>วันที่:</b> ${new Date(order.created_at).toLocaleDateString('th-TH')}</p>
      </body></html>
    `;
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
  };

  const timeAgo = (dateStr) => {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 60000);
    if (diff < 60) return `${diff} นาทีที่แล้ว`;
    if (diff < 1440) return `${Math.floor(diff / 60)} ชม.ที่แล้ว`;
    return `${Math.floor(diff / 1440)} วันที่แล้ว`;
  };

  const badge = (status) => STATUS_BADGE[status] || { text: status, color: GRAY, bg: '#F3F4F6' };

  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>จัดการออเดอร์</Text>
        <TouchableOpacity onPress={() => fetchOrders()}>
          <Feather name="refresh-cw" size={22} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} style={styles.tabItem} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {TAB_LABELS[tab]}
            </Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => fetchOrders(true)} colors={[GREEN]} />
        }
      >
        {loading ? (
          <ActivityIndicator size="large" color={GREEN} style={{ marginTop: 60 }} />
        ) : orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={60} color="#E5E7EB" />
            <Text style={styles.emptyText}>ไม่มีออเดอร์ในหมวดนี้</Text>
          </View>
        ) : (
          orders.map((order) => {
            const flow = STATUS_FLOW[order.status];
            const b = badge(order.status);
            const isUpdating = updatingId === order.id;

            return (
              <View key={order.id} style={styles.orderCard}>
                {/* Card Header */}
                <View style={styles.orderHeader}>
                  <Image
                    source={{ uri: order.users?.avatar_url || 'https://i.pravatar.cc/50' }}
                    style={styles.orderAvatar}
                  />
                  <View style={styles.orderInfo}>
                    <Text style={styles.orderName}>{order.users?.full_name || 'ไม่ระบุชื่อ'}</Text>
                    <Text style={styles.orderMeta}>
                      #{order.id.slice(0, 8).toUpperCase()} • {timeAgo(order.created_at)}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: b.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: b.color }]}>{b.text}</Text>
                  </View>
                </View>

                {/* Product Row */}
                <View style={styles.productRow}>
                  {order.products?.image_url ? (
                    <Image source={{ uri: order.products.image_url }} style={styles.productImg} />
                  ) : (
                    <Entypo name="box" size={32} color={GRAY} style={styles.productImg} />
                  )}
                  <View style={{ flex: 1 }}>
                    <Text style={styles.productName}>{order.products?.name || '-'}</Text>
                    <Text style={styles.productQty}>
                      จำนวน: {order.quantity} {order.products?.price_unit || ''}
                    </Text>
                  </View>
                  <Text style={styles.orderPrice}>฿{parseFloat(order.total_price).toFixed(2)}</Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.orderActions}>
                  {/* Cancel button (only for pending & to_ship) */}
                  {(order.status === 'pending' || order.status === 'to_ship') && (
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      onPress={() => handleCancelOrder(order)}
                      disabled={isUpdating}
                    >
                      <Text style={styles.cancelBtnText}>ยกเลิก</Text>
                    </TouchableOpacity>
                  )}

                  {/* Main action button */}
                  {flow && (
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: flow.btnColor }, isUpdating && { opacity: 0.6 }]}
                      onPress={() => handleUpdateStatus(order)}
                      disabled={isUpdating}
                    >
                      {isUpdating ? (
                        <ActivityIndicator color="#fff" size="small" />
                      ) : (
                        <Text style={styles.actionBtnText}>{flow.btnLabel}</Text>
                      )}
                    </TouchableOpacity>
                  )}

                  {/* Print button */}
                  <TouchableOpacity
                    style={styles.printBtn}
                    onPress={() => printOrder(order)}
                    disabled={isUpdating}
                  >
                    <AntDesign name="printer" size={20} color="#333" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
        <View style={{ height: 20 }} />
      </ScrollView>

      <SellerBottomNav activeTab="DealManagement" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 50, paddingBottom: 14,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabText: { fontSize: 13, color: GRAY, fontWeight: '500' },
  tabTextActive: { color: GREEN, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: GREEN },
  scroll: { flex: 1 },
  emptyContainer: { alignItems: 'center', marginTop: 70 },
  emptyText: { color: GRAY, marginTop: 12, fontSize: 14 },
  orderCard: {
    backgroundColor: '#fff', marginHorizontal: 12, marginTop: 12,
    borderRadius: 16, padding: 14, elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8,
  },
  orderHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  orderAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F5F5F5', marginRight: 10 },
  orderInfo: { flex: 1 },
  orderName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  orderMeta: { fontSize: 12, color: GRAY, marginTop: 2 },
  statusBadge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  statusBadgeText: { fontSize: 11, fontWeight: '700' },
  productRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: BG, borderRadius: 10, padding: 10, marginBottom: 12,
  },
  productImg: { width: 44, height: 44, borderRadius: 8, marginRight: 10 },
  productName: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  productQty: { fontSize: 12, color: GRAY, marginTop: 2 },
  orderPrice: { fontSize: 16, fontWeight: '800', color: GREEN },
  orderActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  cancelBtn: {
    borderWidth: 1, borderColor: '#EF4444', borderRadius: 20,
    paddingVertical: 10, paddingHorizontal: 16, alignItems: 'center',
  },
  cancelBtnText: { color: '#EF4444', fontWeight: '700', fontSize: 13 },
  actionBtn: { flex: 1, borderRadius: 20, paddingVertical: 12, alignItems: 'center' },
  actionBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  printBtn: {
    width: 44, height: 44, borderRadius: 10, borderWidth: 1,
    borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff',
  },
});
