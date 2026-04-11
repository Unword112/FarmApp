import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const posts = [
  {
    id: 1,
    user: 'Samuel Green', time: '2 hours ago',
    title: 'Best practices for early spring soil preparation?',
    body: "I'm looking for advice on when to start tilling the north fields. More...",
    likes: 124, comments: 18, avatar: 'https://i.pravatar.cc/50?img=11',
  },
  {
    id: 2,
    user: 'Sarah Jenkins', time: '5 hours ago', tag: 'Pest Control',
    title: 'Warning: Aphid outbreak spotted in the north valley.',
    body: 'Make sure to check the underside of leaves daily. Neem oil spray has been working well for me so far.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400',
    likes: 89, comments: 42, avatar: 'https://i.pravatar.cc/50?img=5',
    readSolution: true,
  },
  {
    id: 3,
    user: 'Elena Rossi', time: 'Yesterday', tag: 'Market Trends',
    image: 'https://images.unsplash.com/photo-1518977676405-19f27a43e1b2?w=400',
    likes: 205, comments: 12, avatar: 'https://i.pravatar.cc/50?img=9',
    viewData: true,
  },
];

export default function SocialScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: 'https://i.pravatar.cc/50?img=52' }} style={styles.avatar} />
        <Text style={styles.title}>Farmer Community</Text>
        <TouchableOpacity><Text style={{ fontSize: 22 }}>🔔</Text></TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchBar}>
          <Text style={styles.searchText}>Search tips, trends, or pests...</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Text style={styles.tabNew}>New!</Text>
          <TouchableOpacity style={styles.tabChip}>
            <Text style={styles.tabChipText}>Group Order 🟢</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabChip}>
            <Text style={styles.tabChipText}>Live 🔴</Text>
          </TouchableOpacity>
        </View>

        {/* Posts */}
        {posts.map((post) => (
          <TouchableOpacity
            key={post.id}
            style={styles.card}
            onPress={() => navigation.navigate('Discussion')}
          >
            <View style={styles.postHeader}>
              <Image source={{ uri: post.avatar }} style={styles.postAvatar} />
              <View>
                <Text style={styles.postUser}>{post.user}</Text>
                <Text style={styles.postTime}>{post.time}{post.tag ? ` • ${post.tag}` : ''}</Text>
              </View>
              {post.tag && <Text style={styles.moreBtn}>···</Text>}
            </View>
            {post.title && <Text style={styles.postTitle}>{post.title}</Text>}
            {post.body && <Text style={styles.postBody}>{post.body}</Text>}
            {post.image && (
              <Image source={{ uri: post.image }} style={styles.postImage} />
            )}
            <View style={styles.actions}>
              <Text style={styles.action}>❤️ {post.likes}</Text>
              <Text style={styles.action}>💬 {post.comments}</Text>
              {!post.readSolution && !post.viewData && <Text style={styles.action}>🔗</Text>}
              {!post.readSolution && !post.viewData && <Text style={styles.action}>🔖</Text>}
              {post.readSolution && (
                <TouchableOpacity><Text style={styles.readSolution}>Read Solution →</Text></TouchableOpacity>
              )}
              {post.viewData && (
                <TouchableOpacity style={styles.viewDataBtn}>
                  <Text style={styles.viewDataText}>View Data</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>

      <BuyerBottomNav navigation={navigation} activeTab="Social" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 44, backgroundColor: '#fff' },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  title: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1 },
  searchBar: { margin: 16, backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 20, paddingVertical: 13, elevation: 1 },
  searchText: { color: GRAY, fontSize: 14 },
  tabs: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12, gap: 10 },
  tabNew: { color: GREEN, fontWeight: '700', fontSize: 15 },
  tabChip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, elevation: 1 },
  tabChipText: { fontSize: 13, color: '#1A1A1A', fontWeight: '600' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 16, padding: 14, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  postAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  postUser: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  postTime: { fontSize: 12, color: GRAY },
  moreBtn: { marginLeft: 'auto', fontSize: 18, color: GRAY },
  postTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 6, lineHeight: 22 },
  postBody: { fontSize: 14, color: '#444', marginBottom: 10, lineHeight: 20 },
  postImage: { width: '100%', height: 200, borderRadius: 10, marginBottom: 10 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  action: { fontSize: 14, color: GRAY },
  readSolution: { color: GREEN, fontWeight: '700', fontSize: 14, marginLeft: 'auto' },
  viewDataBtn: { marginLeft: 'auto', borderWidth: 1, borderColor: GREEN, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5 },
  viewDataText: { color: GREEN, fontWeight: '600', fontSize: 13 },
});
