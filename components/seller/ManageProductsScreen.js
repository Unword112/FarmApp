import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert, Image, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import SellerBottomNav from '../shared/SellerBottomNav';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function ManageProductsScreen({ navigation }) {
  const { currentUser } = useUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProducts = useCallback(async () => {
    if (!currentUser?.id) return;
    try {
      const { data: farm } = await supabase
        .from('farms')
        .select('id')
        .eq('seller_id', currentUser.id)
        .maybeSingle();

      if (!farm) { setProducts([]); return; }

      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, price_unit, quantity, image_url, is_active, category')
        .eq('farm_id', farm.id)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error('fetchProducts error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [currentUser?.id]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const toggleActive = async (product) => {
    const { error } = await supabase
      .from('products')
      .update({ is_active: !product.is_active })
      .eq('id', product.id);
    if (!error) {
      setProducts((prev) =>
        prev.map((p) => p.id === product.id ? { ...p, is_active: !p.is_active } : p),
      );
    }
  };

  const handleDelete = async (product) => {
    // ตรวจสอบก่อนว่ามี order ที่ยังค้างอยู่ไหม
    const { data: activeOrders } = await supabase
      .from('orders')
      .select('id')
      .eq('product_id', product.id)
      .in('status', ['pending', 'to_ship', 'shipped']);

    if (activeOrders && activeOrders.length > 0) {
      Alert.alert(
        'ไม่สามารถลบได้',
        `"${product.name}" มีออเดอร์ที่กำลังดำเนินการอยู่ ${activeOrders.length} รายการ\n\nกรุณารอให้ออเดอร์ทั้งหมดเสร็จสิ้นก่อน`,
      );
      return;
    }

    Alert.alert(
      'ลบสินค้า',
      `ต้องการลบ "${product.name}" ออกจากระบบหรือไม่?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบ', style: 'destructive',
          onPress: async () => {
            // ลบ messages ใน conversations ที่เกี่ยวกับ product นี้ก่อน
            const { data: convs } = await supabase
              .from('conversations')
              .select('id')
              .eq('product_id', product.id);

            if (convs && convs.length > 0) {
              const convIds = convs.map((c) => c.id);
              await supabase.from('messages').delete().in('conversation_id', convIds);
              await supabase.from('conversations').delete().in('id', convIds);
            }

            // ลบ orders ทั้งหมดของ product นี้ (เช็คแล้วว่าไม่มี active orders)
            await supabase
              .from('orders')
              .delete()
              .eq('product_id', product.id);

            // ลบ product
            const { error } = await supabase
              .from('products')
              .delete()
              .eq('id', product.id);

            if (!error) {
              setProducts((prev) => prev.filter((p) => p.id !== product.id));
            } else {
              Alert.alert('เกิดข้อผิดพลาด', error.message);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>จัดการสินค้า</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('SellProduce')}
        >
          <Ionicons name="add" size={24} color={GREEN} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={GREEN} />
        </View>
      ) : products.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="pricetag-outline" size={60} color="#E5E7EB" />
          <Text style={styles.emptyText}>ยังไม่มีสินค้าที่ลงขาย</Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('SellProduce')}>
            <Text style={styles.emptyBtnText}>+ ลงขายสินค้า</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchProducts(); }} colors={[GREEN]} />
          }
        >
          {products.map((product) => (
            <View key={product.id} style={styles.card}>
              <Image
                source={{
                  uri: product.image_url ||
                    'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png',
                }}
                style={styles.productImg}
              />
              <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                <Text style={styles.productMeta}>{product.category}</Text>
                <Text style={styles.productPrice}>
                  {product.price} ฿/{product.price_unit}
                  {'  '}
                  <Text style={styles.productQty}>เหลือ {product.quantity} กก.</Text>
                </Text>

                <TouchableOpacity
                  style={[styles.statusBadge, product.is_active ? styles.badgeActive : styles.badgeInactive]}
                  onPress={() => toggleActive(product)}
                >
                  <Ionicons
                    name={product.is_active ? 'eye-outline' : 'eye-off-outline'}
                    size={13}
                    color={product.is_active ? GREEN : GRAY}
                  />
                  <Text style={[styles.statusText, { color: product.is_active ? GREEN : GRAY }]}>
                    {product.is_active ? 'กำลังขาย' : 'ปิดชั่วคราว'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* ปุ่มลบ */}
              <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(product)}>
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      <SellerBottomNav activeTab="ManageProducts" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  backBtn: { padding: 4 },
  addBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyText: { color: GRAY, fontSize: 15 },
  emptyBtn: {
    backgroundColor: GREEN, borderRadius: 20, paddingHorizontal: 24, paddingVertical: 10,
  },
  emptyBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  scroll: { flex: 1, padding: 16 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 16, padding: 12,
    marginBottom: 12, elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
  },
  productImg: {
    width: 72, height: 72, borderRadius: 12,
    backgroundColor: '#E5E7EB', marginRight: 12,
  },
  productInfo: { flex: 1 },
  productName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  productMeta: { fontSize: 11, color: GRAY, marginTop: 2 },
  productPrice: { fontSize: 14, fontWeight: '600', color: GREEN, marginTop: 4 },
  productQty: { fontSize: 12, color: GRAY, fontWeight: '400' },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    alignSelf: 'flex-start', marginTop: 6,
    paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 20, borderWidth: 1,
  },
  badgeActive: { borderColor: GREEN, backgroundColor: '#e8f7ff' },
  badgeInactive: { borderColor: '#E5E7EB', backgroundColor: '#F9FAFB' },
  statusText: { fontSize: 11, fontWeight: '600' },
  deleteBtn: {
    padding: 8, marginLeft: 4,
    backgroundColor: '#FEF2F2', borderRadius: 10,
  },
});
