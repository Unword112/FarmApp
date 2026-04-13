import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet } from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';

const products = [
  { id: 1, name: 'Organic Kale Bundle', price: '$4.50', img: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?w=200' },
  { id: 2, name: 'Heirloom Tomatoes', price: '$6.00', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200' },
  { id: 3, name: 'Mixed Greens', price: '$12.00', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200' },
];

export default function LiveSetupScreen({ navigation }) {
  const [title, setTitle] = useState('');

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Setup</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Preview */}
        <View style={styles.preview}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600' }}
            style={styles.previewImg}
          />
          <View style={styles.previewBadge}>
            <View style={styles.previewDot} />
            <Text style={styles.previewText}>PREVIEW</Text>
          </View>
        </View>

        {/* Camera Controls */}
        <View style={styles.controls}>
          {[
            { icon: '🔄', label: 'Switch' },
            { icon: '🎤', label: 'Mic On' },
            { icon: '✨', label: 'Filters' },
          ].map((c) => (
            <TouchableOpacity key={c.label} style={styles.controlBtn}>
              <Text style={styles.controlIcon}>{c.icon}</Text>
              <Text style={styles.controlLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Title Input */}
        <View style={styles.titleSection}>
          <Text style={styles.sectionLabel}>Live Title</Text>
          <View style={styles.titleInput}>
            <TextInput
              placeholder="Ex: Morning Harvest & Farm Tour 🌿"
              placeholderTextColor={GRAY}
              value={title}
              onChangeText={setTitle}
              style={styles.titleText}
            />
          </View>
        </View>

        {/* Products */}
        <View style={styles.productsSection}>
          <View style={styles.productsHeader}>
            <Text style={styles.sectionLabel}>Select Products to Pin Form My Farm</Text>
            <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {products.map((p) => (
              <TouchableOpacity key={p.id} style={styles.productCard}>
                <Image source={{ uri: p.img }} style={styles.productImg} />
                <Text style={styles.productName}>{p.name}</Text>
                <Text style={styles.productPrice}>{p.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Start Button */}
        <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('SellerHome')}>
          <Text style={styles.startBtnText}>START LIVE NOW  📡</Text>
        </TouchableOpacity>
        <View style={{ height: 16 }} />
      </ScrollView>

      <SellerBottomNav activeTab="LiveSetup" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { paddingTop: 44, paddingBottom: 12, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1 },
  preview: { margin: 16, borderRadius: 16, overflow: 'hidden', height: 260 },
  previewImg: { width: '100%', height: '100%' },
  previewBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  previewDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: GREEN, marginRight: 6 },
  previewText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  controls: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginHorizontal: 16, marginBottom: 16 },
  controlBtn: { flex: 1, backgroundColor: '#666', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  controlIcon: { fontSize: 26, marginBottom: 4 },
  controlLabel: { color: '#fff', fontSize: 13, fontWeight: '600' },
  titleSection: { marginHorizontal: 16, marginBottom: 16 },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  titleInput: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, borderColor: '#E0E0E0' },
  titleText: { fontSize: 15, color: '#1A1A1A' },
  productsSection: { marginHorizontal: 16, marginBottom: 16 },
  productsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  viewAll: { color: GREEN, fontWeight: '600', fontSize: 13 },
  productCard: { width: 140, backgroundColor: '#fff', borderRadius: 12, marginRight: 10, overflow: 'hidden' },
  productImg: { width: '100%', height: 110, backgroundColor: '#F5F5F5' },
  productName: { fontSize: 13, fontWeight: '600', margin: 8, marginBottom: 2, color: '#1A1A1A' },
  productPrice: { fontSize: 15, fontWeight: '700', color: GREEN, marginHorizontal: 8, marginBottom: 8 },
  startBtn: { backgroundColor: GREEN, borderRadius: 30, marginHorizontal: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
});
