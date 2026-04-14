import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator
} from 'react-native';
// 1. นำ Image ออกจาก react-native แล้ว import จาก expo-image แทน
import { Image } from 'expo-image'; 
import { Ionicons } from '@expo/vector-icons';
import BuyerBottomNav from '../shared/BuyerBottomNav';

import { supabase } from '../../lib/supabase'; 

const GREEN = '#1ECA5B'; 
const GRAY = '#888';
const BG = '#F9FAFB'; 

const CATEGORIES = ['All', 'Vegetables', 'Fertilizer', 'Leafy Greens'];

export default function MarketplaceScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [activeCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let query = supabase.from('products').select('*');
      
      if (activeCategory !== 'All') {
        query = query.eq('category', activeCategory);
      }

      const { data, error } = await query;
      if (error) throw error;
      
      if (data) {
        setProducts(data);
        // ลอง log ดูว่าลิงก์รูปมาครบไหม
        console.log("Loaded Products:", data.map(p => p.image_url)); 
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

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

        {/* Products Grid */}
        {loading ? (
          <ActivityIndicator size="large" color={GREEN} style={{ marginTop: 50 }} />
        ) : (
          <View style={styles.productsGrid}>
            {products.map((p) => (
              <TouchableOpacity key={p.id} style={styles.productCard} activeOpacity={0.9} onPress={() => navigation.navigate('Checkout')}>
                
                {/* 2. ใช้ expo-image ตรงนี้ */}
                <Image 
                  source={{ 
                    uri: p.image_url ? p.image_url : 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png' 
                  }} 
                  style={styles.productImg} 
                  contentFit="cover" // จัดรูปให้เต็มกรอบพอดีโดยไม่เบี้ยว
                  transition={300} // เอฟเฟกต์เฟดภาพ 300ms
                  cachePolicy="memory-disk" // ให้แอปจำรูปไว้ จะได้ไม่ต้องโหลดใหม่บ่อยๆ
                />
                
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{p.name}</Text>
                  <Text style={styles.productSubtitle} numberOfLines={1}>{p.description || 'ไม่มีคำอธิบาย'}</Text>
                  
                  <View style={styles.priceRow}>
                    <View style={styles.priceBlock}>
                      <Text style={styles.productPrice}>{p.price}</Text>
                      <Text style={styles.productUnit}>baht/{p.price_unit}</Text>
                    </View>
                    
                    <View style={styles.actionRow}>
                      <TouchableOpacity style={styles.actionBtn} onPress={() => addToCart(p)}>
                        <Ionicons name="add" size={20} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marketplace</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications" size={22} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Checkout', { cartItems: cart })}>
            <View>
              <Ionicons name="cart" size={24} color="#374151" />
              {cart.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cart.length}</Text>
                </View>
              )}
            </View>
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
  
  badge: { position: 'absolute', right: -4, top: -4, backgroundColor: '#FF3B30', borderRadius: 10, minWidth: 18, height: 18, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },

  searchBar: { position: 'absolute', top: 96, left: 16, right: 16, backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, zIndex: 10 },
  searchText: { color: '#9CA3AF', fontSize: 14 },
  
  scroll: { flex: 1, marginTop: 155 },
  
  categoryRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, gap: 10, flexWrap: 'wrap' },
  catChip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  catChipActive: { backgroundColor: GREEN, borderColor: GREEN },
  catText: { fontSize: 13, color: '#4B5563', fontWeight: '600' },
  catTextActive: { color: '#fff', fontWeight: '700' },
  
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  
  productCard: { 
    width: '48%', 
    backgroundColor: '#fff', 
    marginBottom: 16, 
    borderRadius: 16, 
    overflow: 'hidden', 
    elevation: 1, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 10 
  },
  productImg: { width: '100%', height: 150, backgroundColor: '#E5E7EB' }, 
  productInfo: { padding: 12 },
  productName: { fontSize: 14, fontWeight: '700', color: '#111827' }, 
  productSubtitle: { fontSize: 11, color: GRAY, marginTop: 2 },
  
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 8 },
  priceBlock: { flexDirection: 'column' },
  productPrice: { fontSize: 18, fontWeight: '800', color: GREEN }, 
  productUnit: { fontSize: 9, fontWeight: '700', color: GREEN, marginTop: -2 }, 
  
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  actionBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' }, 
});