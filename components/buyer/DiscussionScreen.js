import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { Image } from 'expo-image';
import { Video, ResizeMode } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';

import BottomNavBarBuyer from '../shared/BuyerBottomNav';

import { supabase } from '../../lib/supabase';
import { PostSkeleton } from '../shared/PostSkeleton';

const PostItem = ({ post, navigation, handleToggleLike, scrollY }) => {
  const [isMediaLoading, setIsMediaLoading] = useState(true);
  const [postLayout, setPostLayout] = useState({ y: 0, height: 0 });
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    if (post.mediaType === 'video' && postLayout.height > 0) {
      const isVisible = scrollY > postLayout.y - 500 && scrollY < postLayout.y + 300;
      setShouldPlay(isVisible);
    }
  }, [scrollY, postLayout]);

  return (
    <TouchableOpacity
      onLayout={(e) => setPostLayout(e.nativeEvent.layout)}
      onPress={() => navigation.navigate('Social', { post: post, onLikeUpdate: handleToggleLike })}
    >
      <View style={styles.article}>
        {/* Author Header */}
        <View style={styles.articleHeader}>
          <View style={styles.authorProfile}>
            <Image source={{ uri: post.userImage }} style={styles.avatarImage} />
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>
                {post.userName} {post.isVerified && <Ionicons name="checkmark-circle" size={16} color="#17CF26" />}
              </Text>
              <Text style={styles.timestamp}>{post.timeAgo} •</Text>
            </View>
          </View>
        </View>

        <Text style={styles.bodyParagraph}>{post.content}</Text>

        {/* Media Section */}
        {post.postMedia && (
          <View style={{ width: '100%', height: 200, borderRadius: 16, overflow: 'hidden', backgroundColor: '#f1f5f9' }}>

            {isMediaLoading && (
              <View style={[StyleSheet.absoluteFill, { zIndex: 2, backgroundColor: '#f1f5f9' }]}>
                <PostSkeleton />
              </View>
            )}

            {post.mediaType === 'video' ? (
              <Video
                style={styles.contentImage}
                source={{ uri: post.postMedia }}
                useNativeControls
                resizeMode={ResizeMode.COVER}
                isLooping
                shouldPlay={shouldPlay}
                isMuted={true}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : (
              <Image
                source={{ uri: post.postMedia }}
                style={styles.contentImage}
                onLoadEnd={() => setIsMediaLoading(false)}
              />
            )}
          </View>
        )}

        {post.tag === 'Group Order' && post.productData && (
          <View style={{
            backgroundColor: '#F0FDF4',
            borderRadius: 16,
            padding: 12,
            borderWidth: 1,
            borderColor: '#DCFCE7',
            marginVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12
          }}>
            <Image
              source={{ uri: post.productData.image_url }}
              style={{ width: 65, height: 65, borderRadius: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold', color: '#166534', fontSize: 15 }}>{post.productData.name}</Text>
              <Text style={{ fontSize: 13, color: '#15803D' }}>
                ราคาหาร: <Text style={{fontWeight: 'bold'}}>{post.productData.price} ฿</Text> / {post.productData.price_unit}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
    navigation.navigate('GroupCheckout', { 
      cartItems: [{ ...post.productData, selectedQuantity: 1 }]
    });
  }}
              style={{ backgroundColor: '#1ECA5B', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 }}
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>ร่วมหาร</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Footer (Like/Comment/Order) */}
        <View style={styles.articleFooter}>
          <View style={styles.reactionGroup}>
            <TouchableOpacity
              onPress={() => handleToggleLike(post.id, post.likes, post.isLiked)}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Ionicons
                name={post.isLiked ? "heart" : "heart-outline"}
                size={16}
                color={post.isLiked ? "#ef4444" : "gray"}
              />
              <Text style={[styles.statsText, post.isLiked && { color: '#ef4444' }]}>
                {post.likes}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate("Social", { post: post, onLikeUpdate: handleToggleLike })}
              style={{ flexDirection: 'row', paddingLeft: 5 }}>
              <FontAwesome6 name="message" size={16} color="#475569" />
              <Text style={styles.reactionIcon}>
                {post.commentsCount || 0}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flexDirection: 'row', paddingLeft: 3 }}>
              <Ionicons name="share-social" size={16} color="#475569" />
            </TouchableOpacity>

          </View>
          <View style={styles.reactionGroup}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="bookmark" size={16} color="#475569" />
            </TouchableOpacity>
          </View>
          {post.tag === 'Group Order' &&
            <TouchableOpacity
              onPress={() => navigation.navigate('GroupCheckout')}
              style={{ flexDirection: 'row', marginTop: 5 }}
            >
              <Text style={styles.groupOrderActionText}>
                สั่งซื้อร่วมกัน</Text>
              <Ionicons name="arrow-forward" size={16} color="#17CF26" />
            </TouchableOpacity>}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const DiscussionScreen = ({ route, navigation }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState('New!');
  const [scrollY, setScrollY] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [liveSessions, setLiveSessions] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const { currentUser } = useUser();

  const parseTimeAgo = (createdAt) => {
    if (!createdAt) return 'เมื่อกี้';

    const now = new Date();
    const postDate = new Date(createdAt);
    const diffInSeconds = Math.floor((now - postDate) / 1000);

    if (diffInSeconds < 60) return 'เมื่อกี้';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} นาทีที่แล้ว`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} ชม.ที่แล้ว`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} วันที่แล้ว`;

    return postDate.toLocaleDateString('th-TH');
  };

  const filteredPosts = posts.filter(post => {
    if (selectedTag === 'New!') return true;
    return post.tag === selectedTag;
  });

  const handleToggleLike = async (postId, currentLikes, isLiked, options = {}) => {
    if (!currentUser) return;

    const hasForcedState =
      typeof options.nextLikes === 'number' && typeof options.nextIsLiked === 'boolean';

    const newLikes = hasForcedState
      ? options.nextLikes
      : isLiked
        ? Math.max(0, currentLikes - 1)
        : currentLikes + 1;

    const nextIsLiked = hasForcedState ? options.nextIsLiked : !isLiked;

    setPosts(prev => prev.map(p =>
      p.id === postId ? { ...p, likes: newLikes, isLiked: nextIsLiked } : p
    ));

    if (hasForcedState) {
      return;
    }

    try {
      if (nextIsLiked) {
        await Promise.all([
          supabase.from('post_likes').insert([{ post_id: postId, user_id: currentUser.id }]),
          supabase.from('community_posts').update({ likes: newLikes }).eq('id', postId)
        ]);
      } else {
        await Promise.all([
          supabase.from('post_likes').delete().match({ post_id: postId, user_id: currentUser.id }),
          supabase.from('community_posts').update({ likes: newLikes }).eq('id', postId)
        ]);
      }
    } catch (err) {
      console.error("Like error:", err);
      fetchPosts();
    }
  };

  const fetchPosts = async (query = '') => {
    setLoading(true);
    let supabaseQuery = supabase
      .from('community_posts')
      .select(`
        *,
        users (full_name, avatar_url),
        comments (id),
        post_likes (user_id),
        products (*)
      `)
      .order('created_at', { ascending: false });

    if (query.trim() !== '') {
      supabaseQuery = supabaseQuery.ilike('content', `%${query}%`);
    }

    const { data, error } = await supabaseQuery;

    if (error) {
      console.error("Fetch Error:", error);
    } else if (data) {
      const formattedData = data.map(p => ({
        ...p,
        postMedia: p.media_url,
        mediaType: p.media_type,
        userName: p.users ? p.users.full_name : 'Unknown User',
        userImage: p.users ? p.users.avatar_url : `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.user_id}`,
        timeAgo: parseTimeAgo(p.created_at),
        commentsCount: p.comments ? p.comments.length : 0,
        isLiked: p.post_likes?.some(like => like.user_id === currentUser?.id),
        productData: p.products,
      }));
      setPosts(formattedData);
    }
    setLoading(false);
  };

  const groupOrderPostsCount = posts.filter(p => p.tag === 'Group Order').length;

  const fetchLiveSessions = async () => {
    setLiveLoading(true);
    const { data } = await supabase
      .from('live_sessions')
      .select('id, title, channel_name, host_uid, viewer_count')
      .eq('status', 'live')
      .order('created_at', { ascending: false });
    if (data) setLiveSessions(data);
    setLiveLoading(false);
  };

  useEffect(() => {
    if (selectedTag === 'Live') {
      fetchLiveSessions();
      const ch = supabase
        .channel(`live_sessions_discussion:${Date.now()}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'live_sessions' }, fetchLiveSessions)
        .subscribe();
      return () => supabase.removeChannel(ch);
    }
  }, [selectedTag]);

  useEffect(() => {
    fetchPosts();

    const unsubscribeFocus = navigation.addListener('focus', () => {
      fetchPosts(searchQuery);
    });

    supabase.removeChannel(supabase.channel('community-updates'));

    const communityChannel = supabase
      .channel('community-updates')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'community_posts' }, () => fetchPosts(searchQuery))
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'community_posts' }, () => fetchPosts(searchQuery))
      .subscribe();

    return () => {
      unsubscribeFocus();
      supabase.removeChannel(communityChannel);
    };
  }, [currentUser?.id, navigation, searchQuery]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}>
        {/* --- Header Section --- */}
        <View style={styles.header}>
          <View style={styles.topRow}>
            <View style={styles.titleRow}>

              <Text style={styles.titleText}>ชุมชนเกษตรกร</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color="#475569" />
            </TouchableOpacity>
          </View>

          <View style={styles.searchRow}>
            <Text style={styles.searchLabel}>ค้นหา</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="ค้นหาเคล็ดลับ เทรนด์ หรือศัตรูพืช..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                fetchPosts(text);
              }}
              returnKeyType="search"
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statusRowScroll}
          >
            <View style={styles.statusRow}>

              {/* New! */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'New!' && styles.activeFrame]}
                onPress={() => setSelectedTag('New!')}
              >
                <Text style={[styles.frameLabel, styles.newBadgeText, selectedTag === 'New!' && styles.activeText]}>ใหม่!</Text>
              </TouchableOpacity>

              {/* Live */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'Live' && styles.activeFrame]}
                onPress={() => setSelectedTag('Live')}
              >
                <Text style={[styles.frameLabel, selectedTag === 'Live' && styles.activeText]}>Live</Text>
                <View style={styles.liveIndicator} />
              </TouchableOpacity>

              {/* Group Order */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'Group Order' && styles.activeFrame]}
                onPress={() => setSelectedTag('Group Order')}
              >
                <Text style={[styles.frameLabel, selectedTag === 'Group Order' && styles.activeText]}>กลุ่มออเดอร์</Text>
                {groupOrderPostsCount > 0 && (
                  <View style={styles.badgeCircle}>
                    <Text style={styles.badgeText}>{groupOrderPostsCount}</Text>
                  </View>
                )}
              </TouchableOpacity>

              {/* Tips */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'Tips' && styles.activeFrame]}
                onPress={() => setSelectedTag('Tips')}
              >
                <Text style={[styles.frameLabel, selectedTag === 'Tips' && styles.activeText]}>เคล็ดลับ</Text>
              </TouchableOpacity>

              {/* Market Trends */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'Market Trends' && styles.activeFrame]}
                onPress={() => setSelectedTag('Market Trends')}
              >
                <Text style={[styles.frameLabel, selectedTag === 'Market Trends' && styles.activeText]}>เทรนด์ตลาด</Text>
              </TouchableOpacity>

              {/* Pest Control */}
              <TouchableOpacity
                style={[styles.frame, selectedTag === 'Pest Control' && styles.activeFrame]}
                onPress={() => setSelectedTag('Pest Control')}
              >
                <Text style={[styles.frameLabel, selectedTag === 'Pest Control' && styles.activeText]}>ศัตรูพืช</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        {/* --- Main Feed Section --- */}
        <View style={styles.mainSubsection}>
          {selectedTag === 'Live' ? (
            liveLoading ? (
              <ActivityIndicator size="large" color="#FF3B30" style={{ marginTop: 40 }} />
            ) : liveSessions.length === 0 ? (
              <View style={styles.emptyLive}>
                <Ionicons name="radio-outline" size={56} color="#E5E7EB" />
                <Text style={styles.emptyLiveText}>ยังไม่มี Live ในขณะนี้</Text>
              </View>
            ) : (
              liveSessions.map((session) => (
                <TouchableOpacity
                  key={session.id}
                  style={styles.liveCard}
                  onPress={() => navigation.navigate('LiveView', { session })}
                >
                  <View style={styles.liveCardThumb}>
                    <Ionicons name="radio" size={32} color="#fff" />
                    <View style={styles.liveBadgeCard}>
                      <Text style={styles.liveBadgeText}>● LIVE</Text>
                    </View>
                  </View>
                  <View style={styles.liveCardInfo}>
                    <Text style={styles.liveCardTitle} numberOfLines={2}>{session.title}</Text>
                    <View style={styles.liveCardMeta}>
                      <Ionicons name="eye-outline" size={14} color="#888" />
                      <Text style={styles.liveCardViewers}>{session.viewer_count || 0} คนกำลังดู</Text>
                    </View>
                  </View>
                  <View style={styles.liveWatchBtn}>
                    <Text style={styles.liveWatchText}>เข้าชม</Text>
                  </View>
                </TouchableOpacity>
              ))
            )
          ) : loading ? (
            [1, 2, 3].map(i => <PostSkeleton key={i} />)
          ) : (
            filteredPosts.map((post) => (
              <PostItem
                key={post.id}
                post={post}
                navigation={navigation}
                handleToggleLike={handleToggleLike}
                scrollY={scrollY}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* --- Floating Action Button --- */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreatePost")}
        style={styles.fab}
      >
        <Ionicons name="add" size={42} color="#475569" />
      </TouchableOpacity>

      {/* --- Bottom Navigation --- */}
      <BottomNavBarBuyer navigation={navigation} activeTab="Discussion" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6' },
  scrollContent: { paddingBottom: 120 },

  // --- Header Styles ---
  header: {
    backgroundColor: '#f6f8f6',
    padding: 24,
    margin: 16,
    elevation: 5,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  imageWrapper: { width: 56, height: 56, borderRadius: 18, backgroundColor: '#10B981', justifyContent: 'center', alignItems: 'center' },
  avatarPlaceholder: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff' },
  titleText: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  notificationButton: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#f6f8f6' },
  buttonText: { fontSize: 12, fontWeight: '600', color: '#0f172a' },

  searchRow: { marginTop: 5, backgroundColor: '#f6f8f6', padding: 16, borderRadius: 18 },
  searchLabel: { fontSize: 10, fontWeight: '700', color: '#475569', marginBottom: 8, letterSpacing: 2 },
  searchInput: { backgroundColor: '#fff', borderRadius: 12, padding: 12, fontSize: 14, color: '#0f172a' },

  statusRow: { flexDirection: 'row' },
  newBadgeText: { color: '#17CF26', fontWeight: '700', fontSize: 14 },
  badgeCircle: {
    backgroundColor: '#17CF26',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',

  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeFrame: {
    backgroundColor: '#17CF26',
    borderColor: '#17CF26',
  },
  activeText: {
    color: '#ffffff',
  },
  frame: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 18, gap: 10 },
  frameLabel: { color: '#475569', fontSize: 14, fontWeight: '600' },
  groupBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, borderRadius: 999, gap: 6 },
  groupCount: { color: '#fff', fontWeight: '700' },
  liveLabel: { color: '#475569', fontWeight: '700' },
  liveIndicator: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#b91c1c' },

  // --- Main Feed Styles ---
  mainSubsection: { paddingHorizontal: 16, gap: 20 },
  article: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    borderColor: '#e2e8f0',
    elevation: 3,
  },
  groupOrderActionText: {
    color: '#17CF26',
    fontSize: 12,
    fontWeight: '700',
    paddingRight: 5,
  },
  articleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  authorProfile: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatarImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#f1f5f9' },
  authorInfo: { gap: 2 },
  authorName: { fontWeight: '600', fontSize: 16, color: '#0f172a' },
  timestamp: { fontSize: 12, color: '#64748b' },
  bodyParagraph: { fontSize: 15, color: '#334155', lineHeight: 22, marginBottom: 12 },
  contentImage: { width: '100%', height: 200, borderRadius: 16, marginBottom: 12, resizeMode: 'cover' },
  articleFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  reactionGroup: { flexDirection: 'row', gap: 8 },
  reactionIcon: { fontSize: 13, fontWeight: '600', paddingLeft: 5 },
  statsText: { paddingLeft: 5 },
  iconButton: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  moreIconButton: { padding: 4 },

  // --- Live Section ---
  emptyLive: { alignItems: 'center', marginTop: 60, marginBottom: 20 },
  emptyLiveText: { color: '#9CA3AF', fontSize: 15, marginTop: 12 },
  liveCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, marginBottom: 12, overflow: 'hidden', elevation: 2, alignItems: 'center' },
  liveCardThumb: { width: 90, height: 90, backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center' },
  liveBadgeCard: { position: 'absolute', top: 6, left: 6, backgroundColor: '#FF3B30', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  liveBadgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  liveCardInfo: { flex: 1, paddingHorizontal: 12 },
  liveCardTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  liveCardMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  liveCardViewers: { fontSize: 12, color: '#888' },
  liveWatchBtn: { backgroundColor: '#FF3B30', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 12 },
  liveWatchText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  // --- Floating Button ---
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#17CF26',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  fabText: { fontSize: 24 },
});

export default DiscussionScreen;
