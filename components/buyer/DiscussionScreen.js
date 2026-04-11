import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const comments = [
  { id: 1, user: 'Sarah Miller', time: '45m ago', text: "I usually wait until the top 6 inches can crumble easily. If it sticks to your boots, it's definitely too wet!", avatar: 'https://i.pravatar.cc/50?img=5' },
  { id: 2, user: 'Tom Reynolds', time: '12m ago', text: 'Great advice, Sarah. I also check the soil temp – usually wait for it to hit at least 45°F consistently.', avatar: 'https://i.pravatar.cc/50?img=12' },
  { id: 3, user: 'Marcus Wheat', time: '1h ago', text: 'Consider vertical tillage if it stays wet. It might help with the drying process without the deep compaction issues of traditional plowing.', avatar: 'https://i.pravatar.cc/50?img=15' },
];

export default function DiscussionScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Social')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Discussion</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity><Text style={{ fontSize: 20 }}>🔗</Text></TouchableOpacity>
          <TouchableOpacity><Text style={{ fontSize: 20 }}>⋮</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Original post */}
        <View style={styles.postSection}>
          <View style={styles.postHeader}>
            <Image source={{ uri: 'https://i.pravatar.cc/50?img=11' }} style={styles.avatar} />
            <View>
              <Text style={styles.postUser}>Samuel Green</Text>
              <Text style={styles.postTime}>2 hours ago •</Text>
            </View>
          </View>
          <Text style={styles.postTitle}>Best practices for early spring soil preparation?</Text>
          <Text style={styles.postBody}>
            I'm looking for advice on when to start tilling the north fields. The moisture levels seem significantly higher than last year due to the late snowmelt.{'\n\n'}
            Has anyone started yet, or are you waiting for a dry spell? I'm worried about compaction if I go in too early, but the planting window is closing fast. Any moisture test tips beyond the "squeeze test"?
          </Text>
          <View style={styles.postActions}>
            <Text style={styles.action}>👍 24</Text>
            <Text style={styles.action}>💬 12</Text>
            <TouchableOpacity style={styles.bookmarkBtn}><Text>🔖</Text></TouchableOpacity>
          </View>
        </View>

        {/* Comment input */}
        <View style={styles.commentInputRow}>
          <View style={styles.commentAvatar} />
          <View style={styles.commentInputBox}><Text style={styles.commentPlaceholder}>Write a comment...</Text></View>
        </View>

        {/* Bottom nav row (Discussion specific) */}
        <View style={styles.discussionNav}>
          {['🏠 Home', '👥 Community', '🛒 Market', '📚 Advisory', '👤 Profile'].map((item, i) => (
            <TouchableOpacity key={i} style={styles.navItem}>
              <Text style={[styles.navText, i === 0 && { color: GREEN }]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Comments */}
        <View style={styles.commentsSection}>
          <View style={styles.commentsHeader}>
            <Text style={styles.commentsTitle}>Comments (12)</Text>
            <Text style={styles.sortBy}>Sort by: Newest ▾</Text>
          </View>
          {comments.map((c) => (
            <View key={c.id} style={styles.commentCard}>
              <Image source={{ uri: c.avatar }} style={styles.commentAvatar2} />
              <View style={styles.commentContent}>
                <View style={styles.commentMeta}>
                  <Text style={styles.commentUser}>{c.user}</Text>
                  <Text style={styles.commentTime}>{c.time}</Text>
                </View>
                <Text style={styles.commentText}>{c.text}</Text>
                <View style={styles.commentActions}>
                  <TouchableOpacity><Text style={styles.commentAction}>👍 Like</Text></TouchableOpacity>
                  <TouchableOpacity><Text style={styles.commentAction}>↩ Reply</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  back: { fontSize: 24, color: '#1A1A1A' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  headerIcons: { flexDirection: 'row', gap: 12 },
  scroll: { flex: 1 },
  postSection: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 10 },
  postUser: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  postTime: { fontSize: 12, color: GRAY },
  postTitle: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginBottom: 12, lineHeight: 26 },
  postBody: { fontSize: 15, color: '#333', lineHeight: 22, marginBottom: 16 },
  postActions: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  action: { fontSize: 16, color: GREEN, fontWeight: '600' },
  bookmarkBtn: { marginLeft: 'auto' },
  commentInputRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  commentAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F5E9', marginRight: 10 },
  commentInputBox: { flex: 1, backgroundColor: BG, borderRadius: 30, paddingHorizontal: 16, paddingVertical: 10 },
  commentPlaceholder: { color: GRAY, fontSize: 14 },
  discussionNav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0', borderBottomWidth: 1, borderBottomColor: '#E0E0E0', paddingVertical: 8 },
  navItem: { flex: 1, alignItems: 'center' },
  navText: { fontSize: 10, color: GRAY },
  commentsSection: { padding: 16 },
  commentsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  commentsTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  sortBy: { fontSize: 13, color: GRAY },
  commentCard: { flexDirection: 'row', marginBottom: 16 },
  commentAvatar2: { width: 38, height: 38, borderRadius: 19, marginRight: 10, marginTop: 2 },
  commentContent: { flex: 1, backgroundColor: BG, borderRadius: 12, padding: 12 },
  commentMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  commentUser: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  commentTime: { fontSize: 12, color: GRAY },
  commentText: { fontSize: 13, color: '#333', lineHeight: 19, marginBottom: 8 },
  commentActions: { flexDirection: 'row', gap: 16 },
  commentAction: { fontSize: 13, color: GRAY },
});
