import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';

import BuyerBottomNav from '../shared/BuyerBottomNav';
import { PostSkeleton } from '../shared/PostSkeleton';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

import {
  VEGETABLE_DATA,
  LIVE_FARM_TOURS,
  USER_DATA
} from '../../data';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function HomeScreen({ route, navigation }) {
  const [loading, setLoading] = useState(true);
  const [recommendedFarms, setRecommendedFarms] = useState([]);
  const { currentUser, unreadCount } = useUser();

  const userDisplay = {
    fullName: currentUser?.full_name || 'Unkonw',
    avatar: currentUser?.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Happy',
  };

  const fetchRecommendedFarms = async () => {
    try {
      const { data, error } = await supabase
        .from('farms')
        .select('id, name, description, location, image_url, rating, tags')
        .order('rating', { ascending: false, nullsFirst: false })
        .limit(5);

      if (error) throw error;
      setRecommendedFarms(data || []);
    } catch (error) {
      console.error('Error fetching recommended farms:', error);
      setRecommendedFarms([]);
    }
  };

  useEffect(() => {
    VEGETABLE_DATA.slice(0, 5).forEach(item => {
      if (typeof item.image === 'string') Image.prefetch(item.image);
    });
    LIVE_FARM_TOURS.forEach(tour => {
      if (tour.image) Image.prefetch(tour.image);
    });

    if (userDisplay.avatar) Image.prefetch(userDisplay.avatar);

    fetchRecommendedFarms();
  }, [currentUser]);

  useEffect(() => {
    recommendedFarms.forEach(farm => {
      if (farm.image_url) Image.prefetch(farm.image_url);
    });
  }, [recommendedFarms]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {loading && <PostSkeleton />}

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={{ uri: userDisplay.avatar}}
              style={styles.avatar}
              cachePolicy="memory-disk"
              onLoadEnd={() => setLoading(false)}
            />
            <View>
              <Text style={styles.greeting}>Good morning,</Text>
              <Text style={styles.name}>Hello, {userDisplay.fullName}!</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity style={styles.bell} onPress={() => navigation.navigate('Conversations')}>
            <Ionicons name="chatbubble-ellipses" size={24} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.bell, { marginLeft: 8 }]} onPress={() => navigation.navigate('Notifications')}>
            <Ionicons name="notifications" size={24} color="gray" />
            {unreadCount > 0 && (
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>{unreadCount > 99 ? '99+' : unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Text style={styles.searchText}>Search fresh produce or farms...</Text>
        </View>

        {/* Featured Deals - ดึงจาก VEGETABLE_DATA */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Deals</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Marketplace')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {VEGETABLE_DATA.slice(0, 5).map((item) => (
            <TouchableOpacity key={item.id} style={styles.dealCard}>
              <Image
                source={item.image}
                style={styles.dealImg}
                cachePolicy="memory-disk"
                onLoadEnd={() => setLoading(false)}
              />
              <View style={styles.dealContent}>
                <Text style={styles.dealName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.dealPrice}>{item.price}</Text>
                <Text style={styles.dealFarm} numberOfLines={1}>{item.farmName}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Live Farm Tours - ดึงจาก LIVE_FARM_TOURS */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16 }]}>Live Farm Tours</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {LIVE_FARM_TOURS.map((tour) => (
            <TouchableOpacity
              key={tour.id}
              style={styles.tourWrapper}
              onPress={() => navigation.navigate('LiveView', { tourData: tour })}
            >
              <Image
                source={tour.image}
                style={styles.tourImg}
                cachePolicy="memory-disk"
              />
              <View style={styles.liveBadge}>
                <Text style={styles.liveText}>{tour.isLive ? '● LIVE' : tour.startTime}</Text>
              </View>
              <Text style={styles.tourTitle} numberOfLines={1}>{tour.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recommended Farms - ดึงจาก Supabase */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16, marginBottom: 8 }]}>
          Recommended Farms
        </Text>
        {recommendedFarms.map((farm) => (
          <TouchableOpacity
            key={farm.id}
            style={styles.farmCard}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('Marketplace', {
                farmId: farm.id,
                farmName: farm.name,
              })
            }
          >
            <Image
              source={{
                uri:
                  farm.image_url ||
                  'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png',
              }}
              style={styles.farmLogo}
              cachePolicy="memory-disk"
              onLoadEnd={() => setLoading(false)}
            />
            <View style={styles.farmInfo}>
              <View style={styles.farmRow}>
                <Text style={styles.farmName}>{farm.name}</Text>
                <View style={{ flexDirection: 'row' }}>
                  <Ionicons name="star" size={16} color="gold" />
                  <Text style={styles.farmRating}>{Number(farm.rating || 0).toFixed(1)}</Text>
                </View>
              </View>
              <Text style={styles.farmDesc} numberOfLines={2}>
                {farm.description || 'ไม่มีรายละเอียดฟาร์ม'}
              </Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {Array.isArray(farm.tags) && farm.tags.length > 0 ? farm.tags[0] : 'Farm'}
                  </Text>
                </View>
                <Text style={styles.dist}>{farm.location || 'ไม่ระบุสถานที่'}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        {recommendedFarms.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>ยังไม่มีข้อมูลฟาร์มแนะนำ</Text>
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
      <BuyerBottomNav navigation={navigation} activeTab="Home" currentUser={currentUser} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: BG },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 10, backgroundColor: '#eee' },
  greeting: { fontSize: 12, color: GRAY },
  name: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  bell: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  bellBadge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#FF3B30', borderRadius: 10, minWidth: 18, height: 18, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  bellBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  searchBar: { margin: 16, backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 20, paddingVertical: 12, shadowColor: '#000', shadowOpacity: 0.05, elevation: 2 },
  searchText: { color: GRAY, fontSize: 14 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  seeAll: { color: GREEN, fontWeight: '600' },
  hScroll: { paddingLeft: 16, paddingBottom: 5 },
  dealCard: { width: 160, backgroundColor: '#fff', borderRadius: 16, marginRight: 12, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  dealImg: { width: '100%', height: 110 },
  dealContent: { padding: 10 },
  dealName: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  dealPrice: { fontSize: 15, fontWeight: 'bold', color: GREEN, marginTop: 2 },
  dealFarm: { fontSize: 11, color: GRAY, marginTop: 2 },
  tourWrapper: { marginRight: 12, width: 200 },
  tourImg: { width: 200, height: 120, borderRadius: 14 },
  liveBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  liveText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  tourTitle: { marginTop: 8, fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  farmCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, marginHorizontal: 16, marginBottom: 10, padding: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  farmLogo: { width: 70, height: 70, borderRadius: 12, marginRight: 12, backgroundColor: '#eee' },
  farmInfo: { flex: 1 },
  farmRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  farmName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', flex: 1, marginRight: 8 },
  farmRating: { fontSize: 13, color: '#F9A825', fontWeight: '600', paddingLeft: 5 },
  farmDesc: { fontSize: 12, color: GRAY, marginBottom: 6 },
  tagRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tag: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2 },
  tagText: { color: GREEN, fontSize: 10, fontWeight: '600' },
  dist: { fontSize: 11, color: GRAY, flex: 1, textAlign: 'right', marginLeft: 8 },
  emptyBox: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: GRAY,
    fontSize: 13,
  },
});
