import React, { useState, useEffect } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

const TABS = ['pending', 'to_ship', 'shipped', 'completed', 'returned'];
const TAB_LABELS = { pending: 'รอยืนยัน', to_ship: 'เตรียมส่ง', shipped: 'กำลังส่ง', completed: 'สำเร็จ', returned: 'คืน/ยกเลิก' };

const STATUS_FLOW = {
  pending: { next: 'to_ship',   btnLabel: 'ยืนยันออเดอร์',    btnColor: '#2563EB' },
  to_ship: { next: 'shipped',   btnLabel: 'ยืนยันจัดส่งแล้ว', btnColor: GREEN },
  shipped: { next: 'completed', btnLabel: 'จัดส่งสำเร็จ',     btnColor: '#1478b0' },
};

const STATUS_BADGE = {
  pending:   { text: 'รอยืนยัน',     color: '#D97706', bg: '#FEF3C7' },
  to_ship:   { text: 'เตรียมจัดส่ง', color: '#2563EB', bg: '#DBEAFE' },
  shipped:   { text: 'กำลังจัดส่ง',  color: '#0e6d9c', bg: '#ddf3fb' },
  returned:  { text: 'คืน/ยกเลิก',   color: '#DC2626', bg: '#FEE2E2' },
  completed: { text: 'สำเร็จ',       color: '#1478b0', bg: '#ddf3fb' },
};

export default function DealManagementScreen({ navigation }) {
  const { currentUser } = useUser();
  const [activeTab, setActiveTab] = useState('pending');
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [farmId, setFarmId] = useState(null);
  const [updatingKey, setUpdatingKey] = useState(null);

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
      const { data: productData } = await supabase
        .from('products')
        .select('id')
        .eq('farm_id', farmId);

      const productIds = productData?.map((p) => p.id) || [];
      if (productIds.length === 0) {
        setGroups([]);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select(`
          id, quantity, total_price, status, created_at, group_id,
          product_name, product_price, product_image, product_unit,
          products!fk_orders_product (name, image_url, price_unit),
          users!fk_orders_buyer (id, full_name, avatar_url)
        `)
        .eq('status', activeTab)
        .in('product_id', productIds)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // จัดกลุ่มตาม group_id + buyer — ต่าง buyer ต้องแยกการ์ด
      const groupMap = new Map();
      (data || []).forEach(o => {
        const buyerId = o.users?.id || 'unknown';
        const key = o.group_id ? `${o.group_id}_${buyerId}` : o.id;

        if (!groupMap.has(key)) {
          groupMap.set(key, {
            groupKey: key,
            firstId: o.id,
            status: o.status,
            createdAt: o.created_at,
            buyer: o.users,
            totalPrice: 0,
            items: [],
          });
        }
        const g = groupMap.get(key);
        g.items.push({
          id: o.id,
          name: o.products?.name || o.product_name || '-',
          image_url: o.products?.image_url || o.product_image,
          price_unit: o.products?.price_unit || o.product_unit || '',
          quantity: o.quantity,
          total_price: parseFloat(o.total_price),
        });
        g.totalPrice += parseFloat(o.total_price);
      });

      setGroups(Array.from(groupMap.values()));
    } catch (err) {
      console.error('Error fetching orders:', err);
      Alert.alert('ข้อผิดพลาด', 'โหลดออเดอร์ไม่สำเร็จ');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleUpdateStatus = (group) => {
    const flow = STATUS_FLOW[group.status];
    if (!flow) return;
    const nextBadge = STATUS_BADGE[flow.next];
    Alert.alert(
      'ยืนยันการเปลี่ยนสถานะ',
      `เปลี่ยนสถานะออเดอร์ของ "${group.buyer?.full_name || 'ผู้ซื้อ'}" เป็น "${nextBadge?.text}" ?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        { text: 'ยืนยัน', onPress: () => updateGroupStatus(group, flow.next) },
      ]
    );
  };

  const handleCancelOrder = (group) => {
    Alert.alert(
      'ยกเลิกออเดอร์',
      `ต้องการยกเลิกออเดอร์ของ "${group.buyer?.full_name || 'ผู้ซื้อ'}" จำนวน ${group.items.length} รายการ?`,
      [
        { text: 'ไม่ยกเลิก', style: 'cancel' },
        { text: 'ยืนยันยกเลิก', style: 'destructive', onPress: () => updateGroupStatus(group, 'returned') },
      ]
    );
  };

  const updateGroupStatus = async (group, newStatus) => {
    setUpdatingKey(group.groupKey);
    try {
      const ids = group.items.map((i) => i.id);
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .in('id', ids);
      if (error) throw error;
      await fetchOrders();
    } catch (err) {
      console.error('Error updating status:', err);
      Alert.alert('ข้อผิดพลาด', 'อัปเดตสถานะไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setUpdatingKey(null);
    }
  };

  const printOrder = async (group) => {
    const itemsHtml = group.items.map(i =>
      `<tr>
        <td>${i.name}</td>
        <td style="text-align:center">${i.quantity} ${i.price_unit}</td>
        <td style="text-align:right">฿${i.total_price.toFixed(2)}</td>
      </tr>`
    ).join('');

    const html = `
      <html><body style="font-family:sans-serif;padding:24px;">
        <h2 style="color:#1e95d4;">ใบสั่งซื้อ</h2>
        <p><b>ผู้ซื้อ:</b> ${group.buyer?.full_name || '-'}</p>
        <p><b>วันที่:</b> ${new Date(group.createdAt).toLocaleDateString('th-TH')}</p>
        <p><b>สถานะ:</b> ${TAB_LABELS[group.status] || group.status}</p>
        <hr/>
        <table width="100%" cellpadding="6" style="border-collapse:collapse">
          <thead>
            <tr style="background:#f5f5f5">
              <th style="text-align:left">สินค้า</th>
              <th style="text-align:center">จำนวน</th>
              <th style="text-align:right">ราคา</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <hr/>
        <p style="text-align:right;font-size:18px"><b>รวม: ฿${group.totalPrice.toFixed(2)}</b></p>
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

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>จัดการออเดอร์</Text>
        <TouchableOpacity onPress={() => fetchOrders()}>
          <Feather name="refresh-cw" size={22} color="#333" />
        </TouchableOpacity>
      </View>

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
        ) : groups.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={60} color="#E5E7EB" />
            <Text style={styles.emptyText}>ไม่มีออเดอร์ในหมวดนี้</Text>
          </View>
        ) : (
          groups.map((group) => {
            const flow = STATUS_FLOW[group.status];
            const b = STATUS_BADGE[group.status] || { text: group.status, color: GRAY, bg: '#F3F4F6' };
            const isUpdating = updatingKey === group.groupKey;

            return (
              <View key={group.groupKey} style={styles.orderCard}>
                {/* Buyer Header */}
                <View style={styles.orderHeader}>
                  <Image
                    source={{ uri: group.buyer?.avatar_url || 'https://i.pravatar.cc/50' }}
                    style={styles.orderAvatar}
                  />
                  <View style={styles.orderInfo}>
                    <Text style={styles.orderName}>{group.buyer?.full_name || 'ไม่ระบุชื่อ'}</Text>
                    <Text style={styles.orderMeta}>
                      {group.items.length} รายการ • {timeAgo(group.createdAt)}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: b.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: b.color }]}>{b.text}</Text>
                  </View>
                </View>

                {/* Items */}
                {group.items.map((item, idx) => (
                  <View
                    key={item.id}
                    style={[styles.productRow, idx < group.items.length - 1 && styles.productRowDivider]}
                  >
                    {item.image_url ? (
                      <Image source={{ uri: item.image_url }} style={styles.productImg} />
                    ) : (
                      <View style={[styles.productImg, styles.productImgPlaceholder]}>
                        <Entypo name="box" size={22} color={GRAY} />
                      </View>
                    )}
                    <View style={{ flex: 1 }}>
                      <Text style={styles.productName}>{item.name}</Text>
                      <Text style={styles.productQty}>
                        จำนวน: {item.quantity} {item.price_unit}
                      </Text>
                    </View>
                    <Text style={styles.itemPrice}>฿{item.total_price.toFixed(2)}</Text>
                  </View>
                ))}

                {/* Total */}
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>รวมทั้งหมด</Text>
                  <Text style={styles.orderPrice}>฿{group.totalPrice.toFixed(2)}</Text>
                </View>

                {/* Actions */}
                <View style={styles.orderActions}>
                  {(group.status === 'pending' || group.status === 'to_ship') && (
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      onPress={() => handleCancelOrder(group)}
                      disabled={isUpdating}
                    >
                      <Text style={styles.cancelBtnText}>ยกเลิก</Text>
                    </TouchableOpacity>
                  )}

                  {flow && (
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: flow.btnColor }, isUpdating && { opacity: 0.6 }]}
                      onPress={() => handleUpdateStatus(group)}
                      disabled={isUpdating}
                    >
                      {isUpdating ? (
                        <ActivityIndicator color="#fff" size="small" />
                      ) : (
                        <Text style={styles.actionBtnText}>{flow.btnLabel}</Text>
                      )}
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.printBtn}
                    onPress={() => printOrder(group)}
                    disabled={isUpdating}
                  >
                    <AntDesign name="printer" size={20} color="#333" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <SellerBottomNav activeTab="DealManagement" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingBottom: 14,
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
    backgroundColor: BG, borderRadius: 10, padding: 10, marginBottom: 4,
  },
  productRowDivider: { marginBottom: 0, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  productImg: { width: 44, height: 44, borderRadius: 8, marginRight: 10 },
  productImgPlaceholder: { backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  productName: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  productQty: { fontSize: 12, color: GRAY, marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: '700', color: GREEN },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: '#F3F4F6',
    paddingTop: 10, marginTop: 8, marginBottom: 12,
  },
  totalLabel: { fontSize: 13, color: GRAY },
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
