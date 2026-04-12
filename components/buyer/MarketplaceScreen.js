import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // เพิ่ม Import ตรงนี้
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const CATEGORIES = ['All', 'Seeds', 'Fertilizer', 'Top Rated'];

const products = [
  {
    id: 1, name: 'อ้อย', subtitle: 'อ้อยคั้นน้ำสุพรรณบุรี50',
    price: '0.89', unit: 'baht/kg',
    img: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=400',
  },
  {
    id: 2, name: 'กะหล่ำปลี', subtitle: 'สดใหม่จากฟาร์มลุงปรีดี',
    price: '30.50', unit: 'baht/kg',
    img: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=400',
  },
  {
    id: 3, name: 'ปุ๋ยเคมี ตราพีดี', subtitle: 'ปุ๋ยพีดี, 50 กิโลกรัม',
    price: '1300.50', unit: 'baht/piece',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
  },
];

export default function MarketplaceScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Category tabs */}
        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Products */}
        {products.map((p) => (
          <TouchableOpacity key={p.id} style={styles.productCard} onPress={() => navigation.navigate('Checkout')}>
            <Image source={{ uri: p.img }} style={styles.productImg} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{p.name}</Text>
              <Text style={styles.productSubtitle}>{p.subtitle}</Text>
              <Text style={styles.productPrice}>{p.price}</Text>
              <Text style={styles.productUnit}>{p.unit}</Text>
            </View>
            <View style={styles.productActions}>
              <TouchableOpacity style={styles.actionBtn}>
                {/* เปลี่ยนเป็นไอคอนแชท */}
                <Ionicons name="chatbubble-ellipses-outline" size={22} color={GREEN} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                {/* เปลี่ยนเป็นไอคอนเครื่องหมายบวก */}
                <Ionicons name="add" size={26} color={GREEN} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {/* Header at bottom (matches design with header at top of scroll) */}
        <View style={{ height: 16 }} />
      </ScrollView>

      {/* Fixed header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marketplace</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            {/* เปลี่ยนเป็นไอคอนแจ้งเตือน */}
            <Ionicons name="notifications-outline" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            {/* เปลี่ยนเป็นไอคอนรถเข็น */}
            <Ionicons name="cart-outline" size={24} color="#1A1A1A" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        {/* เพิ่มไอคอนแว่นขยาย */}
        <Ionicons name="search" size={20} color={GRAY} style={{ marginRight: 8 }} />
        <Text style={styles.searchText}>Search seeds, tools, or fertilizers...</Text>
      </View>

      <BuyerBottomNav navigation={navigation} activeTab="BuyerHome" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 8, backgroundColor: '#fff', zIndex: 10 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  headerIcons: { flexDirection: 'row', gap: 8 },
  iconBtn: { padding: 8 },
  /* ปรับ searchBar ให้เป็น flex-row เพื่อให้แว่นขยายอยู่ข้างข้อความ */
  searchBar: { position: 'absolute', top: 90, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 20, paddingVertical: 12, elevation: 2, zIndex: 10, flexDirection: 'row', alignItems: 'center' },
  searchText: { color: GRAY, fontSize: 14 },
  scroll: { flex: 1, marginTop: 145 },
  categoryRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, gap: 8, flexWrap: 'wrap' },
  catChip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, elevation: 1 },
  catChipActive: { backgroundColor: GREEN },
  catText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  catTextActive: { color: '#fff', fontWeight: '700' },
  productCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 16, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  productImg: { width: '100%', height: 200 },
  productInfo: { padding: 14, paddingBottom: 0 },
  productName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  productSubtitle: { fontSize: 13, color: GRAY, marginTop: 2 },
  productPrice: { fontSize: 22, fontWeight: '800', color: GREEN, marginTop: 6 },
  productUnit: { fontSize: 12, color: GRAY },
  productActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, padding: 14, paddingTop: 8 },
  actionBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center' },
});