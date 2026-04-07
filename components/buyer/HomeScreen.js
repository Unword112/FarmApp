import React from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet, TextInput,
} from 'react-native';
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const deals = [
  { name: 'Tomatoes', price: '40/kg', farm: 'Green Valley Farm', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300' },
  { name: 'Cucumbers', price: '30/kg', farm: 'Sunny Acres', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
];

const tours = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300',
  'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=300',
];

const farms = [
  { name: 'Emerald Fields', rating: 4.9, desc: 'Specializing in organic leafy greens and herbs.', tag: 'Certified Organic', dist: '2.4km away' },
  { name: 'Oak Valley Poultry', rating: 4.7, desc: 'Free-range eggs and premium poultry products.', tag: 'Free Range', dist: '5.8km away' },
];

export default function HomeScreen({ navigate }) {
  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=52' }} style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>Good morning,</Text>
              <Text style={styles.name}>Hello, John Jidee!</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bell}>
            <Text style={{ fontSize: 20 }}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Text style={styles.searchText}>Search fresh produce or farms...</Text>
        </View>

        {/* Featured Deals */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Deals</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {deals.map((d) => (
            <TouchableOpacity key={d.name} style={styles.dealCard}>
              <Image source={{ uri: d.img }} style={styles.dealImg} />
              <Text style={styles.dealName}>{d.name}</Text>
              <Text style={styles.dealPrice}>{d.price}</Text>
              <Text style={styles.dealFarm}>{d.farm}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Live Farm Tours */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16 }]}>Live Farm Tours</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {tours.map((uri, i) => (
            <TouchableOpacity key={i} onPress={() => navigate('LiveView')}>
              <Image source={{ uri }} style={styles.tourImg} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recommended Farms */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16, marginBottom: 8 }]}>
          Recommended Farms
        </Text>
        {farms.map((f) => (
          <View key={f.name} style={styles.farmCard}>
            <View style={styles.farmLogo}>
              <Text style={{ fontSize: 24 }}>🌿</Text>
            </View>
            <View style={styles.farmInfo}>
              <View style={styles.farmRow}>
                <Text style={styles.farmName}>{f.name}</Text>
                <Text style={styles.farmRating}>⭐ {f.rating}</Text>
              </View>
              <Text style={styles.farmDesc}>{f.desc}</Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}><Text style={styles.tagText}>{f.tag}</Text></View>
                <Text style={styles.dist}>{f.dist}</Text>
              </View>
            </View>
          </View>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>
      <BuyerBottomNav active="BuyerHome" navigate={navigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 44, backgroundColor: '#fff' },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 10 },
  greeting: { fontSize: 13, color: GRAY },
  name: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  bell: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' },
  searchBar: { margin: 16, backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 20, paddingVertical: 14, shadowColor: '#000', shadowOpacity: 0.05, elevation: 2 },
  searchText: { color: GRAY, fontSize: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  seeAll: { color: GREEN, fontWeight: '600' },
  hScroll: { paddingLeft: 16 },
  dealCard: { width: 180, backgroundColor: '#fff', borderRadius: 16, marginRight: 12, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  dealImg: { width: '100%', height: 130 },
  dealName: { fontSize: 15, fontWeight: '700', margin: 10, marginBottom: 4 },
  dealPrice: { fontSize: 16, fontWeight: 'bold', color: GREEN, marginHorizontal: 10 },
  dealFarm: { fontSize: 12, color: GRAY, margin: 10, marginTop: 2 },
  tourImg: { width: 180, height: 140, borderRadius: 14, marginRight: 12 },
  farmCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, marginHorizontal: 16, marginBottom: 10, padding: 14, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  farmLogo: { width: 72, height: 72, backgroundColor: '#2E4A30', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  farmInfo: { flex: 1 },
  farmRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  farmName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  farmRating: { fontSize: 13, color: '#F9A825', fontWeight: '600' },
  farmDesc: { fontSize: 12, color: GRAY, marginBottom: 8 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tag: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  tagText: { color: GREEN, fontSize: 11, fontWeight: '600' },
  dist: { fontSize: 12, color: GRAY },
});
