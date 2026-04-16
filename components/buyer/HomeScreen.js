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
  RECOMMENDED_FARMS,
  USER_DATA
} from '../../data';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function HomeScreen({ route, navigation }) {
  const [loading, setLoading] = useState(true);
  const [liveSessions, setLiveSessions] = useState([]);
  const { currentUser, unreadCount } = useUser();

  const userDisplay = {
    fullName: currentUser?.full_name || 'Unknown',
    avatar: currentUser?.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Happy',
  };

  useEffect(() => {
    VEGETABLE_DATA.slice(0, 5).forEach(item => {
      if (typeof item.image === 'string') Image.prefetch(item.image);
    });
    RECOMMENDED_FARMS.forEach(farm => {
      if (farm.image) Image.prefetch(farm.image);
    });
    if (userDisplay.avatar) Image.prefetch(userDisplay.avatar);
  }, [currentUser]);

  useEffect(() => {
    fetchLiveSessions();
    const channel = supabase
      .channel(`live_sessions_home:${Date.now()}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'live_sessions',
      }, () => {
        fetchLiveSessions();
      })
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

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

        {/* Recommended Farms - ดึงจาก RECOMMENDED_FARMS */}
        <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16, marginBottom: 8 }]}>
          Recommended Farms
        </Text>
        {RECOMMENDED_FARMS.map((farm) => (
          <View key={farm.id} style={styles.farmCard}>
            <Image
              source={farm.image}
              style={styles.farmLogo}
              cachePolicy="memory-disk"
              onLoadEnd={() => setLoading(false)}
            />
            <View style={styles.farmInfo}>
              <View style={styles.farmRow}>
                <Text style={styles.farmName}>{farm.name}</Text>
                <View style={{ flexDirection: 'row' }}>
                  <Ionicons name="star" size={16} color="gold" />
                  <Text style={styles.farmRating}>{farm.rating}</Text>
                </View>
              </View>
              <Text style={styles.farmDesc} numberOfLines={2}>{farm.description}</Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{farm.tags[0]}</Text>
                </View>
                <Text style={styles.dist}>{farm.distance} away</Text>
              </View>
            </View>
          </View>
        ))}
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
  farmName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  farmRating: { fontSize: 13, color: '#F9A825', fontWeight: '600', paddingLeft: 5 },
  farmDesc: { fontSize: 12, color: GRAY, marginBottom: 6 },
  tagRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tag: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2 },
  tagText: { color: GREEN, fontSize: 10, fontWeight: '600' },
  dist: { fontSize: 11, color: GRAY },
});