import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#1ECA5B'; 
const GRAY = '#888';
const BG = '#F9FAFB'; 

const CATEGORIES = ['All', 'Seeds', 'Fertilizer'];

const products = [
  {
    id: 1, name: 'อ้อย', subtitle: 'อ้อยคั้นน้ำสุพรรณบุรี50',
    price: '0.89', unit: 'baht/kg',
    img: 'https://image.makewebeasy.net/makeweb/0/vwSRPSHKb/Blog/soil_analyzation_before_planting_sugarcane.webp',
  },
  {
    id: 2, name: 'กะหล่ำปลี', subtitle: 'สดใหม่จากฟาร์มลุงปรีดี',
    price: '30.50', unit: 'baht/kg',
    img: 'https://f.ptcdn.info/281/090/000/mk3aazp0oZYQRVWgppa-o.jpg',
  },
  {
    id: 3, name: 'มะม่วงกวนนงค์รัก', subtitle: 'เนื้อมะม่วงสุกจากสวน ใช้เนื้อมะม่วงล้วน ไม่ผสมแบะแซ ไม่ใส่วัตถุกันเสีย เก็บได้นาน 5-6 เดือน',
    price: '60.00', unit: 'baht/box',
    img: 'https://www.ตลาดเกษตรกรออนไลน์.com/uploads/products/images/img_645090855cfc7.jpg',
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
          <TouchableOpacity key={p.id} style={styles.productCard} activeOpacity={0.9} onPress={() => navigation.navigate('Checkout')}>
            <Image source={{ uri: p.img }} style={styles.productImg} />
            
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{p.name}</Text>
              <Text style={styles.productSubtitle}>{p.subtitle}</Text>
              
              <View style={styles.priceRow}>
                <View style={styles.priceBlock}>
                  <Text style={styles.productPrice}>{p.price}</Text>
                  <Text style={styles.productUnit}>{p.unit}</Text>
                </View>
                
                <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="chatbubble-ellipses-outline" size={20} color="#fff" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="add" size={24} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marketplace</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications" size={22} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="cart" size={24} color="#374151" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Text style={styles.searchText}>Search seeds, tools, or fertilizers...</Text>
      </View>

      <BuyerBottomNav navigation={navigation} activeTab="Market" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 50, paddingBottom: 8, backgroundColor: '#fff', zIndex: 10 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#1F2937' },
  headerIcons: { flexDirection: 'row', gap: 4 },
  iconBtn: { padding: 8 },
  
  searchBar: { position: 'absolute', top: 96, left: 16, right: 16, backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, zIndex: 10 },
  searchText: { color: '#9CA3AF', fontSize: 14 },
  
  scroll: { flex: 1, marginTop: 155 },
  
  categoryRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, gap: 10, flexWrap: 'wrap' },
  catChip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  catChipActive: { backgroundColor: GREEN, borderColor: GREEN },
  catText: { fontSize: 13, color: '#4B5563', fontWeight: '600' },
  catTextActive: { color: '#fff', fontWeight: '700' },
  
  productCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 16, borderRadius: 24, overflow: 'hidden', elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  productImg: { width: '100%', height: 220 },
  productInfo: { padding: 16 },
  productName: { fontSize: 16, fontWeight: '700', color: '#111827' },
  productSubtitle: { fontSize: 12, color: GRAY, marginTop: 4 },
  
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 },
  priceBlock: { flexDirection: 'column' },
  productPrice: { fontSize: 22, fontWeight: '800', color: GREEN },
  productUnit: { fontSize: 9, fontWeight: '700', color: GREEN, marginTop: -2 }, 
  
  actionRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  actionBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
});