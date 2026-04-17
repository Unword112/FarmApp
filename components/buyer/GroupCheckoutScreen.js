import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1ECA5B';
const GRAY = '#888';
const BG = '#F9FAFB';

const pickupPoints = [
  { id: 1, name: 'เซเว่น สาขาหน้าหมู่บ้าน', addr: '12/4 ถ.สุขุมวิท ม.3', count: '5 คนใกล้เคียง', selected: true },
  { id: 2, name: 'ศาลาประชาคมหมู่บ้าน', addr: 'หอประชุมใหญ่ เขต 5', count: '2 คนใกล้เคียง', selected: false },
];

const generateGroupId = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });

export default function GroupCheckoutScreen({ route, navigation }) {
  const [selectedPoint, setSelectedPoint] = useState(1);
  const [payment, setPayment] = useState('promptpay');
  const [loading, setLoading] = useState(false);
  const { currentUser, setCart } = useUser();

  const { cartItems, existingGroupId } = route?.params || { cartItems: [] };

  let subtotal = 0;
  let discountAmount = 0;

  cartItems.forEach(item => {
    const qty = item.selectedQuantity || 1;
    const itemPrice = parseFloat(item.price) || 0;
    const itemDiscountPercent = parseFloat(item.discount_percent) || 0; // ดึงจาก Database ถ้าไม่มีให้เป็น 0

    const itemSubtotal = itemPrice * qty;
    const itemDiscount = itemSubtotal * (itemDiscountPercent / 100); // คำนวณส่วนลดของชิ้นนี้

    subtotal += itemSubtotal;
    discountAmount += itemDiscount;
  });

  const total = subtotal - discountAmount;

  const handleConfirm = async () => {
    if (!currentUser?.id) {
      Alert.alert('ข้อผิดพลาด', 'กรุณาเข้าสู่ระบบก่อนสั่งซื้อ');
      return;
    }
    setLoading(true);
    try {
      const finalGroupId = existingGroupId || generateGroupId();
      const insertRows = cartItems.map((item) => ({
        buyer_id: currentUser.id,
        product_id: item.id,
        quantity: item.selectedQuantity || 1,
        total_price: (item.price * (item.selectedQuantity || 1)) * (1 - ((item.discount_percent || 0) / 100)),
        status: 'pending',
        group_id: finalGroupId,
        is_group: true,
        // snapshot ข้อมูลสินค้า ณ เวลาที่ซื้อ
        product_name: item.name,
        product_price: item.price,
        product_image: item.image_url || null,
        product_unit: item.price_unit || null,
      }));

      const { data, error } = await supabase
        .from('orders')
        .insert(insertRows)
        .select('id');

      if (error) throw error;

      setCart([]);
      const firstOrderId = data?.[0]?.id || null;
      navigation.navigate('OrderStatus', { total, orderId: firstOrderId });
    } catch (err) {
      console.error('Error creating group order:', err);
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกคำสั่งซื้อได้ กรุณาลองใหม่');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>สั่งซื้อแบบกลุ่ม (หารค่าส่ง)</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>สรุปรายการสั่งซื้อ</Text>
          <View style={styles.discountBadge}>
            <Ionicons name="pricetag" size={14} color={GREEN} style={{ marginRight: 6 }} />
            <Text style={styles.discountText}>ได้รับส่วนลดแบบกลุ่มแล้ว</Text>
          </View>

          {cartItems.length > 0 ? (
            cartItems.map((item, index) => (
              <View key={`${item.id}-${index}`} style={styles.itemRow}>
                <Image source={{ uri: item.image_url || 'https://via.placeholder.com/100' }} style={styles.itemImg} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                  {(item.discount_percent > 0) && (
                    <Text style={{ fontSize: 10, color: GREEN, fontWeight: 'bold', marginTop: 2 }}>
                      ส่วนลดกลุ่ม {item.discount_percent}%
                    </Text>
                  )}
                  <Text style={styles.itemSub} numberOfLines={1}>{item.description}</Text>
                  <Text style={styles.itemQty}>จำนวน : {item.selectedQuantity || 1}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.itemOldPrice}>{(item.price * (item.selectedQuantity || 1)).toFixed(2)} ฿</Text>
                  <Text style={styles.itemPrice}>
                    {((item.price * (item.selectedQuantity || 1)) * (1 - ((item.discount_percent || 0) / 100))).toFixed(2)} ฿
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={{ textAlign: 'center', color: GRAY, marginVertical: 10 }}>ไม่พบสินค้า</Text>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>จุดรับสินค้าส่วนรวม</Text>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="map-outline" size={16} color={GREEN} style={{ marginRight: 4 }} />
              <Text style={styles.viewMap}>ดูแผนที่</Text>
            </TouchableOpacity>
          </View>

          {pickupPoints.map((p) => (
            <TouchableOpacity
              key={p.id}
              style={[styles.pickupCard, selectedPoint === p.id && styles.pickupCardActive]}
              onPress={() => setSelectedPoint(p.id)}
            >
              <View style={styles.pickupHeader}>
                <Text style={styles.pickupName}>{p.name}</Text>
                <View style={styles.nearbyBadge}>
                  <Ionicons name="people" size={12} color={GREEN} style={{ marginRight: 4 }} />
                  <Text style={styles.nearbyText}>{p.count}</Text>
                </View>
              </View>
              <Text style={styles.pickupAddr}>{p.addr}</Text>

              <View style={styles.pickupFooter}>
                <View style={[styles.selectBtn, selectedPoint === p.id && styles.selectBtnActive]}>
                  <Text style={[styles.selectBtnText, selectedPoint === p.id && styles.selectBtnTextActive]}>
                    {selectedPoint === p.id ? 'เลือกจุดนี้แล้ว' : 'เลือกจุดรับสินค้านี้'}
                  </Text>
                </View>
                <View style={styles.infoBtn}>
                  <Ionicons name="chevron-forward" size={18} color={GRAY} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>วิธีการชำระเงิน</Text>
          {[
            { key: 'promptpay', icon: 'qr-code-outline', title: 'พร้อมเพย์ (PromptPay)', sub: 'ยืนยันยอดทันที' },
            { key: 'card', icon: 'card-outline', title: 'บัตรเครดิต / เดบิต', sub: 'Visa, Mastercard, JCB' },
          ].map((p) => (
            <TouchableOpacity key={p.key} style={[styles.payOpt, payment === p.key && styles.payOptActive]} onPress={() => setPayment(p.key)}>
              <View style={[styles.payIconBox, { backgroundColor: p.key === 'promptpay' ? '#1565C0' : '#78909C' }]}>
                <Ionicons name={p.icon} size={20} color="#fff" />
              </View>
              <View style={styles.payInfo}>
                <Text style={styles.payTitle}>{p.title}</Text>
                <Text style={styles.paySub}>{p.sub}</Text>
              </View>
              <View style={[styles.radio, payment === p.key && styles.radioActive]}>
                {payment === p.key && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Total */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>ยอดรวมที่ต้องชำระ</Text>
          <View style={styles.totalRow}>
            <Text style={styles.totalAmount}>{total.toFixed(2)} ฿</Text>
            <View style={styles.savedBadge}>
              <Text style={styles.savedBadgeText}>ประหยัดไป {discountAmount.toFixed(2)} ฿</Text>
            </View>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, loading && { opacity: 0.7 }]}
          onPress={handleConfirm}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.confirmBtnText}>ยืนยันและเข้าร่วมกลุ่ม  </Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" />
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1 },
  section: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 16, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },

  discountBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FDF4', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, alignSelf: 'flex-start', marginBottom: 15, borderWidth: 1, borderColor: '#DCFCE7' },
  discountText: { color: GREEN, fontWeight: '700', fontSize: 13 },

  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  itemImg: { width: 70, height: 70, borderRadius: 12, marginRight: 12, backgroundColor: '#F3F4F6' },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  itemSub: { fontSize: 12, color: GRAY, marginTop: 2 },
  itemQty: { fontSize: 12, color: GRAY, marginTop: 4 },
  itemOldPrice: { fontSize: 12, color: GRAY, textDecorationLine: 'line-through', marginBottom: 2 },
  itemPrice: { fontSize: 16, fontWeight: '800', color: GREEN },

  viewMap: { color: GREEN, fontWeight: '600', fontSize: 13 },

  pickupCard: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 16, padding: 16, marginBottom: 12 },
  pickupCardActive: { borderColor: GREEN, backgroundColor: '#F0FDF4' },
  pickupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  pickupName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  nearbyBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: '#DCFCE7' },
  nearbyText: { color: GREEN, fontSize: 11, fontWeight: '700' },
  pickupAddr: { fontSize: 13, color: GRAY, marginBottom: 15 },
  pickupFooter: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  selectBtn: { flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 12, alignItems: 'center', backgroundColor: '#fff' },
  selectBtnActive: { backgroundColor: GREEN, borderColor: GREEN },
  selectBtnText: { fontSize: 14, color: '#4B5563', fontWeight: '600' },
  selectBtnTextActive: { color: '#fff', fontWeight: '700' },
  infoBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },

  payOpt: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F3F4F6', borderRadius: 16, padding: 16, marginBottom: 12 },
  payOptActive: { borderColor: GREEN, backgroundColor: '#F0FDF4' },
  payIconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  payInfo: { flex: 1 },
  payTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  paySub: { fontSize: 12, color: GRAY, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: GREEN },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: GREEN },

  totalSection: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 20, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  totalLabel: { fontSize: 14, color: GRAY, marginBottom: 6 },
  totalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalAmount: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  savedBadge: { backgroundColor: '#DCFCE7', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  savedBadgeText: { color: '#166534', fontWeight: '700', fontSize: 13 },

  footer: { padding: 20, paddingBottom: 35, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  confirmBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: GREEN, borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: GREEN, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  confirmBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});