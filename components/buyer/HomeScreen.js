import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';

import BuyerBottomNav from '../shared/BuyerBottomNav';
import { PostSkeleton } from '../shared/PostSkeleton';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [liveSessions, setLiveSessions] = useState([]);
  const [featuredDeals, setFeaturedDeals] = useState([]);
  const [recommendedFarms, setRecommendedFarms] = useState([]);
  const { currentUser, unreadCount } = useUser();

  const userDisplay = {
    fullName: currentUser?.full_name || 'Unknown',
    avatar: currentUser?.avatar_url || `https://api.dicebear.com/7.x/initials/png?seed=${encodeURIComponent(currentUser?.full_name || 'U')}&backgroundColor=4CAF50&backgroundType=solid&fontSize=40&fontWeight=700`,
  };

  const fetchFeaturedDeals = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, price_unit, image_url, farms!products_farm_id_fkey(name)')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(10);
      if (error) throw error;
      setFeaturedDeals(data || []);
    } catch (err) {
      console.error('Error fetching featured deals:', err);
    }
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
    }
  };

  useEffect(() => {
    if (userDisplay.avatar) Image.prefetch(userDisplay.avatar);
    fetchFeaturedDeals();
    fetchRecommendedFarms();
  }, [currentUser]);

  useFocusEffect(
    useCallback(() => {
      fetchLiveSessions();

      const channel = supabase
        .channel(`live_sessions_home:${Date.now()}`)
        .on('postgres_changes', {
          event: '*', schema: 'public', table: 'live_sessions',
        }, () => {
          fetchLiveSessions();
        })
        .subscribe();

      const pollInterval = setInterval(fetchLiveSessions, 5000);

      return () => {
        clearInterval(pollInterval);
        supabase.removeChannel(channel);
      };
    }, [])
  );

  const fetchLiveSessions = async () => {
    const { data } = await supabase
      .from('live_sessions')
      .select('id, title, channel_name, host_uid, viewer_count, host_id')
      .eq('status', 'live')
      .order('created_at', { ascending: false });
    if (data) setLiveSessions(data);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {loading && <PostSkeleton />}

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={{ uri: userDisplay.avatar }}
              style={styles.avatar}
              cachePolicy="memory-disk"
              onLoadEnd={() => setLoading(false)}
            />
            <View>
              <Text style={styles.greeting}>สวัสดี,</Text>
              <Text style={styles.name}>ยินดีต้อนรับ, {userDisplay.fullName}!</Text>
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
          <Text style={styles.searchText}>ค้นหาสินค้าหรือฟาร์ม...</Text>
        </View>

        {/* Featured Deals จาก Supabase */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ดีลเด็ด</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Marketplace')}>
            <Text style={styles.seeAll}>ดูทั้งหมด</Text>
          </TouchableOpacity>
        </View>
        {featuredDeals.length === 0 ? (
          <ActivityIndicator color={GREEN} style={{ marginLeft: 16, marginBottom: 8 }} />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
            {featuredDeals.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.dealCard}
                onPress={() => navigation.navigate('Marketplace', { searchQuery: item.name })}
              >
                <Image
                  source={{
                    uri: item.image_url || 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png',
                  }}
                  style={styles.dealImg}
                  cachePolicy="memory-disk"
                />
                <View style={styles.dealContent}>
                  <Text style={styles.dealName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.dealPrice}>฿{item.price}/{item.price_unit}</Text>
                  <Text style={styles.dealFarm} numberOfLines={1}>{item.farms?.name || ''}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Live Sessions จาก Supabase */}
        {liveSessions.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>🔴 Live ตอนนี้</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
              {liveSessions.map((session) => (
                <TouchableOpacity
                  key={session.id}
                  style={styles.tourWrapper}
                  onPress={() => navigation.navigate('LiveView', { session })}
                >
                  <View style={styles.tourImgPlaceholder}>
                    <Ionicons name="radio" size={36} color="#fff" />
                  </View>
                  <View style={styles.liveBadge}>
                    <Text style={styles.liveText}>● LIVE</Text>
                  </View>
                  <View style={styles.viewerBadge}>
                    <Ionicons name="eye" size={10} color="#fff" />
                    <Text style={styles.viewerText}>{session.viewer_count || 0}</Text>
                  </View>
                  <Text style={styles.tourTitle} numberOfLines={1}>{session.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Recommended Farms จาก Supabase */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16, marginBottom: 8 }]}>
          ฟาร์มแนะนำ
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
                uri: farm.image_url || 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png',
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
      <BuyerBottomNav navigation={navigation} activeTab="BuyerHome" currentUser={currentUser} />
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
  tourImgPlaceholder: { width: 200, height: 120, borderRadius: 14, backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center' },
  liveBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: '#FF3B30', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  liveText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  viewerBadge: { position: 'absolute', top: 8, right: 8, flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 8 },
  viewerText: { color: '#fff', fontSize: 10, fontWeight: '600' },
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
  emptyBox: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 16, padding: 16, alignItems: 'center' },
  emptyText: { color: GRAY, fontSize: 13 },
});
