import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BuyerBottomNav from '../shared/BuyerBottomNav';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1ECA5B';
const GRAY = '#888';
const BG = '#F9FAFB';

const TABS = ['ทั้งหมด', 'ที่ต้องจัดส่ง', 'ที่ต้องได้รับ', 'สำเร็จ'];

const getStatusInfo = (status) => {
  switch (status) {
    case 'pending': return { text: 'รอยืนยัน', color: '#D97706', bg: '#FEF3C7' }; // ส้ม
    case 'to_ship': return { text: 'กำลังเตรียมจัดส่ง', color: '#2563EB', bg: '#DBEAFE' }; // ฟ้า
    case 'shipped': return { text: 'อยู่ระหว่างจัดส่ง', color: '#166534', bg: '#DCFCE7' }; // เขียว
    case 'returned': return { text: 'คืนสินค้า/ยกเลิก', color: '#DC2626', bg: '#FEE2E2' }; // แดง
    case 'completed': return { text: 'ได้รับสินค้าแล้ว', color: '#059669', bg: '#D1FAE5' }; // เขียวเข้ม
    default: return { text: 'ไม่ทราบสถานะ', color: GRAY, bg: '#F3F4F6' };
  }
};

const getActionsForStatus = (status) => {
  switch (status) {
    case 'pending': return ['ยกเลิกคำสั่งซื้อ', 'ดูรายละเอียด'];
    case 'to_ship': return ['ติดต่อผู้ขาย', 'ดูรายละเอียด'];
    case 'shipped': return ['ติดตามพัสดุ', 'ดูรายละเอียด'];
    case 'returned': return ['ซื้ออีกครั้ง', 'ดูรายละเอียด'];
    default: return ['ดูรายละเอียด'];
  }
};

export default function MyOrdersScreen({ navigation }) {
  const { currentUser } = useUser();
  const [activeTab, setActiveTab] = useState('ทั้งหมด');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [currentUser]);

  const fetchOrders = async () => {
    if (!currentUser || !currentUser.id) {
      setLoading(false);
      return;
    }
    await loadData(currentUser.id);
  };

  const loadData = async (userId) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          quantity,
          total_price,
          status,
          created_at,
          group_id,
          is_group,
          product_name, product_price, product_image, product_unit,
          products!fk_orders_product (
            id,
            name,
            description,
            image_url,
            farm_id,
            farms!fk_products_farm (
              id,
              name
            )
          )
        `)
        .eq('buyer_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        // จัดกลุ่ม order ด้วย group_id + farm_id (ต่างฟาร์มแยกการ์ด)
        const groupMap = new Map();
        data.forEach(o => {
          const farmId = o.products?.farm_id || 'unknown';
          const key = o.group_id ? `${o.group_id}_${farmId}` : o.id;
          const statusInfo = (o.is_group && o.status === 'pending')
            ? { text: 'รอสมาชิกร่วมกลุ่ม', color: '#D97706', bg: '#FEF3C7' }
            : getStatusInfo(o.status);
          if (!groupMap.has(key)) {
            groupMap.set(key, {
              id: o.id,
              groupId: key,
              farm: o.products?.farms?.name || 'ไม่ระบุฟาร์ม',
              status: statusInfo.text,
              statusColor: statusInfo.color,
              statusBg: statusInfo.bg,
              date: new Date(o.created_at).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }),
              totalPrice: parseFloat(o.total_price),
              actions: getActionsForStatus(o.status),
              dbStatus: o.status,
              isGroup: o.is_group || false,
              items: [],
            });
          }
          const group = groupMap.get(key);
          group.items.push({
            id: o.id,
            product: o.products?.name || o.product_name || 'สินค้าไม่มีชื่อ',
            subtitle: o.products?.description || '',
            qty: o.quantity,
            price: parseFloat(o.total_price).toFixed(2),
            img: o.products?.image_url || o.product_image || 'https://via.placeholder.com/100',
          });
          // รวมราคาทั้งหมดใน group
          if (o.id !== group.id) {
            group.totalPrice += parseFloat(o.total_price);
          }
        });
        setOrders(Array.from(groupMap.values()));
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (order) => {
    const itemIds = order.items.map((i) => i.id);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: 'returned' })
        .in('id', itemIds);
      if (error) throw error;
      await loadData(currentUser.id);
    } catch (err) {
      console.error('Error cancelling order:', err);
      Alert.alert('เกิดข้อผิดพลาด', 'ยกเลิกคำสั่งซื้อไม่สำเร็จ กรุณาลองใหม่');
    }
  };

  const handleActionPress = (action, order) => {
    if (action === 'ดูรายละเอียด') {
      navigation.navigate('OrderDetails', { orderId: order.id });
    } else if (action === 'ยกเลิกคำสั่งซื้อ') {
      Alert.alert(
        'ยืนยันการยกเลิก',
        `ต้องการยกเลิกคำสั่งซื้อจากร้าน "${order.farm}" ใช่หรือไม่?`,
        [
          { text: 'ไม่ยกเลิก', style: 'cancel' },
          { text: 'ยืนยันยกเลิก', style: 'destructive', onPress: () => cancelOrder(order) },
        ]
      );
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'ทั้งหมด') return true;
    if (activeTab === 'ที่ต้องจัดส่ง' && (order.dbStatus === 'to_ship' || order.dbStatus === 'pending')) return true;
    if (activeTab === 'ที่ต้องได้รับ' && order.dbStatus === 'shipped') return true;
    if (activeTab === 'สำเร็จ' && order.dbStatus === 'completed') return true;
    if (activeTab === 'ยกเลิก' && order.dbStatus === 'returned') return true;
    return false;
  });

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>รายการสั่งซื้อของฉัน</Text>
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

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={GREEN} />
        </View>
      ) : (
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <TouchableOpacity
                key={order.groupId}
                style={styles.orderCard}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}
              >
                {/* Card Header — ชื่อฟาร์ม + สถานะ */}
                <View style={styles.orderHeader}>
                  <Ionicons name="storefront-outline" size={16} color={GRAY} style={styles.farmIcon} />
                  <Text style={styles.farmName}>{order.farm}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: order.statusBg }]}>
                    <Text style={[styles.statusText, { color: order.statusColor }]}>{order.status}</Text>
                  </View>
                </View>

                {/* รายการสินค้าในกลุ่มนี้ */}
                {order.items.map((item, idx) => (
                  <View key={item.id} style={[styles.productRow, idx < order.items.length - 1 && styles.productRowDivider]}>
                    <Image source={{ uri: item.img }} style={styles.productImg} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{item.product}</Text>
                      {item.subtitle ? <Text style={styles.productSub} numberOfLines={1}>{item.subtitle}</Text> : null}
                      <View style={styles.qtyRow}>
                        <Text style={styles.orderDate}>{order.date}</Text>
                        <Text style={styles.orderQty}>x{item.qty}</Text>
                      </View>
                    </View>
                    <Text style={styles.itemPrice}>{item.price} ฿</Text>
                  </View>
                ))}

                {/* ราคารวมทั้งหมด */}
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>
                    รวม {order.items.length} รายการ
                  </Text>
                  <Text style={styles.orderPrice}>{order.totalPrice.toFixed(2)} ฿</Text>
                </View>

                {/* ปุ่ม Action */}
                <View style={styles.actionsRow}>
                  {order.actions.map((action, i) => (
                    <TouchableOpacity
                      key={action}
                      style={[
                        styles.actionBtn,
                        action === 'ยกเลิกคำสั่งซื้อ' && styles.cancelBtn,
                        (action === 'ฉันได้รับสินค้าแล้ว' || action === 'ซื้ออีกครั้ง') && styles.primaryActionBtn,
                        i === 0 && order.actions.length === 1 && styles.fullBtn,
                      ]}
                      onPress={() => handleActionPress(action, order)}
                    >
                      <Text style={[
                        styles.actionText,
                        action === 'ยกเลิกคำสั่งซื้อ' && styles.cancelText,
                        (action === 'ฉันได้รับสินค้าแล้ว' || action === 'ซื้ออีกครั้ง') && styles.primaryActionText,
                      ]}>{action}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="receipt-outline" size={60} color="#E5E7EB" />
              <Text style={styles.emptyText}>ยังไม่มีรายการสั่งซื้อในสถานะนี้</Text>
            </View>
          )}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      <BuyerBottomNav navigation={navigation} activeTab="MyOrders" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingBottom: 15, paddingHorizontal: 16, backgroundColor: '#fff', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  tabText: { fontSize: 13, color: GRAY, fontWeight: '500' },
  tabTextActive: { color: GREEN, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: '15%', right: '15%', height: 3, backgroundColor: GREEN, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scroll: { flex: 1 },
  
  orderCard: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 16, padding: 16, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  orderHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  farmIcon: { marginRight: 6 },
  farmName: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  statusBadge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11, fontWeight: '700' },
  
  productRow: { flexDirection: 'row', marginBottom: 10 },
  productRowDivider: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6', paddingBottom: 10, marginBottom: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 10, marginBottom: 12 },
  totalLabel: { fontSize: 12, color: GRAY },
  itemPrice: { fontSize: 14, fontWeight: '700', color: GREEN },
  productImg: { width: 75, height: 75, borderRadius: 12, marginRight: 12, backgroundColor: '#F3F4F6' },
  productInfo: { flex: 1, justifyContent: 'center' },
  productName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  productSub: { fontSize: 12, color: GRAY, marginTop: 2 },
  qtyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  orderDate: { fontSize: 11, color: GRAY },
  orderQty: { fontSize: 12, color: '#4B5563', fontWeight: '600' },
  orderPrice: { fontSize: 16, fontWeight: '800', color: GREEN, marginTop: 4 },
  
  actionsRow: { flexDirection: 'row', gap: 10, justifyContent: 'flex-end' },
  actionBtn: { flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 20, paddingVertical: 10, alignItems: 'center', backgroundColor: '#fff' },
  primaryActionBtn: { backgroundColor: GREEN, borderColor: GREEN },
  cancelBtn: { backgroundColor: '#fff', borderColor: '#EF4444' },
  fullBtn: { flex: 1 },
  actionText: { fontSize: 13, fontWeight: '600', color: '#4B5563' },
  primaryActionText: { color: '#fff' },
  cancelText: { color: '#EF4444' },
  
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  emptyText: { color: GRAY, marginTop: 10, fontSize: 14 },
});