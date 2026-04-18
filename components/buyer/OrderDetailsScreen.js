import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { supabase } from '../../lib/supabase';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const getStatusLabel = (status) => {
  switch (status) {
    case 'pending': return 'รอดำเนินการ';
    case 'to_ship': return 'กำลังเตรียมจัดส่ง';
    case 'shipped': return 'อยู่ระหว่างจัดส่ง';
    case 'returned': return 'คืนสินค้า/ยกเลิก';
    case 'completed': return 'สำเร็จ';
    default: return status || 'ไม่ทราบสถานะ';
  }
};

export default function OrderDetailsScreen({ route, navigation }) {
  const { orderId } = route?.params || {};
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) fetchOrder();
    else setLoading(false);
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          quantity,
          total_price,
          shipping_fee,
          status,
          created_at,
          payment_method,
          products!fk_orders_product (
            id,
            name,
            description,
            image_url,
            price,
            price_unit,
            farms!fk_products_farm (
              id,
              name
            )
          ),
          addresses (
            id,
            label,
            location,
            phone,
            address_type
          )
        `)
        .eq('id', orderId)
        .single();

      if (error) throw error;
      setOrder(data);
    } catch (err) {
      console.error('Error fetching order:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={GREEN} />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="receipt-outline" size={60} color="#E5E7EB" />
        <Text style={{ color: GRAY, marginTop: 12, fontSize: 14 }}>ไม่พบข้อมูลคำสั่งซื้อ</Text>
        <TouchableOpacity onPress={() => navigation.navigate('MyOrders')} style={{ marginTop: 16 }}>
          <Text style={{ color: GREEN, fontWeight: '700' }}>กลับไปหน้าคำสั่งซื้อ</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const product = order.products;
  const address = order.addresses;
  const farmName = product?.farms?.name || 'ไม่ระบุฟาร์ม';
  const orderShortId = `#${order.id.substring(0, 8).toUpperCase()}`;
  const orderDate = new Date(order.created_at).toLocaleDateString('th-TH', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
  const itemPrice = (parseFloat(order.total_price) / order.quantity).toFixed(2);
  const shippingFee = parseFloat(order.shipping_fee || 0);
  const grandTotal = parseFloat(order.total_price) + shippingFee;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.navigate('MyOrders')}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>รายละเอียดคำสั่งซื้อ</Text>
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
              <Text style={styles.orderIdLabel}>หมายเลขคำสั่งซื้อ</Text>
              <Text style={styles.orderId}>{orderShortId}</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{getStatusLabel(order.status)}</Text>
            </View>
          </View>
          <Text style={styles.estArrival}>วันที่สั่งซื้อ: {orderDate}</Text>
        </View>

        {/* Delivery Address */}
        <Text style={styles.sectionLabel}>ที่อยู่จัดส่ง</Text>
        <View style={styles.section}>
          <View style={styles.addrRow}>
            <Ionicons name="location" size={22} color={GREEN} style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              {address ? (
                <>
                  <Text style={styles.addrName}>{address.label || address.address_type || 'ที่อยู่'}</Text>
                  <Text style={styles.addrText}>{address.location}</Text>
                  {address.phone ? <Text style={styles.addrPhone}>{address.phone}</Text> : null}
                </>
              ) : (
                <Text style={styles.addrText}>ไม่พบข้อมูลที่อยู่จัดส่ง</Text>
              )}
            </View>
          </View>
        </View>

        {/* Items */}
        <Text style={styles.sectionLabel}>สินค้าที่สั่ง</Text>
        <View style={styles.section}>
          <View style={styles.itemRow}>
            <Image
              source={{ uri: product?.image_url || 'https://via.placeholder.com/100' }}
              style={styles.itemImg}
            />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{product?.name || 'ไม่มีชื่อสินค้า'}</Text>
              <Text style={styles.itemFarm}>{farmName}</Text>
              <Text style={styles.itemQty}>จำนวน: {order.quantity} {product?.price_unit || ''}</Text>
            </View>
            <Text style={styles.itemPrice}>{parseFloat(order.total_price).toFixed(2)} ฿</Text>
          </View>
        </View>

        {/* Payment Summary */}
        <Text style={styles.sectionLabel}>สรุปการชำระเงิน</Text>
        <View style={styles.section}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>ราคาสินค้า</Text>
            <Text style={styles.summaryValue}>{itemPrice} ฿ × {order.quantity}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>ค่าจัดส่ง</Text>
            <Text style={[styles.summaryValue, { color: shippingFee === 0 ? GREEN : '#1A1A1A' }]}>
              {shippingFee === 0 ? 'ฟรี' : `${shippingFee.toFixed(2)} ฿`}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>ยอดรวม</Text>
            <Text style={styles.totalValue}>{grandTotal.toFixed(2)} ฿</Text>
          </View>
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionLabel}>วิธีการชำระเงิน</Text>
        <View style={styles.section}>
          <View style={styles.payRow}>
            {order.payment_method === 'card' ? (
              <Ionicons name="card-outline" size={24} color="#17cf26" style={{ marginRight: 12 }} />
            ) : (
              <FontAwesome name="bank" size={24} color="#17cf26" style={{ marginRight: 12 }} />
            )}
            <View style={styles.payInfo}>
              <Text style={styles.payTitle}>
                {order.payment_method === 'card' ? 'บัตรเครดิต / เดบิต' : 'PromptPay'}
              </Text>
              <Text style={styles.paySub}>
                {order.payment_method === 'card' ? 'Visa, Mastercard, JCB' : 'สแกน QR Code'}
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color="#17cf26" />
          </View>
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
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
  addrName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  addrText: { fontSize: 13, color: GRAY, lineHeight: 20 },
  addrPhone: { fontSize: 13, color: GRAY, marginTop: 2 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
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
