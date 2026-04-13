import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { Image } from 'expo-image';
import { Video, ResizeMode } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';

import { PostSkeleton } from '../shared/PostSkeleton';

const SocialScreen = ({ route, navigation }) => {
  const [loading, setLoading] = useState(true);

  const { post, onLikeUpdate } = route?.params || {};

  const [localComments, setLocalComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');

  const handleSendComment = () => {
    if (commentText.trim() === '') return;

    const newComment = {
      id: Date.now().toString(),
      author: 'John Jidee',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      time: 'Just now',
      text: commentText
    };

    setLocalComments([...localComments, newComment]);
    setCommentText('');
  };

  const [localIsLiked, setLocalIsLiked] = useState(post.isLiked || false);
  const [localLikes, setLocalLikes] = useState(post.likes);

  const handleLikePress = () => {

    const newLikedState = !localIsLiked;
    setLocalIsLiked(newLikedState);
    setLocalLikes(newLikedState ? localLikes + 1 : localLikes - 1);

    if (onLikeUpdate) {
      onLikeUpdate(post.id);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Navigation */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Detail</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading && <PostSkeleton />}
        {/* Main Post Section */}
        <View style={styles.mainPost}>
          <View style={styles.authorRow}>
            <Image
              source={{ uri: post.userImage }}
              style={styles.avatar}
              cachePolicy="memory-disk"
              onLoadEnd={() => setLoading(false)}
            />
            <View>
              <Text style={styles.authorName}>{post.userName} {post.isVerified && '✅'}</Text>
              <Text style={styles.timeText}>{post.timeAgo}</Text>
            </View>
          </View>
          <Text style={styles.postContent}>{post.content}</Text>
          {post.postMedia && (
            post.mediaType === 'video' ? (
              <Video
                source={{ uri: post.postMedia }}
                style={styles.postImage}
                useNativeControls
                resizeMode={ResizeMode.COVER}
              />
            ) : (
              <Image source={{ uri: post.postMedia }} style={styles.postImage} />
            )
          )}
          <View style={styles.statsRow}>
            <TouchableOpacity
              onPress={handleLikePress}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Ionicons
                name={localIsLiked ? "heart" : "heart-outline"}
                size={20}
                color={localIsLiked ? "#ef4444" : "gray"}
              />
              <Text style={[styles.statsText, localIsLiked && { color: '#ef4444' }]}>
                {localLikes} Likes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flexDirection: 'row', marginTop: 3 }}>
              <FontAwesome6 name="message" size={16} color="gray" />
              <Text style={styles.statsText}>{post.comments ? post.comments.length : 0} Comments</Text>
            </TouchableOpacity>
            {post.tag === 'Group Order' &&
              <TouchableOpacity
                onPress={() => navigation.navigate('GroupCheckout')}
                style={{ flexDirection: 'row', marginTop: 3, marginLeft: 20 }}
              >
                <Text style={styles.groupOrderActionText}>
                  Order With Other</Text>
                <Ionicons name="arrow-forward" size={16} color="#17CF26" />
              </TouchableOpacity>}
          </View>
        </View>

        {/* Dynamic Comments Section */}
        <View style={styles.commentSection}>
          <Text style={styles.sectionLabel}>Comments</Text>
          {localComments.map((comment) => (
            <View key={comment.id} style={styles.commentCard}>
              <View style={styles.commentHeader}>
                <Image
                  source={{ uri: comment.avatar }}
                  style={styles.commentAvatar}
                />
                <View style={styles.commentMeta}>
                  <Text style={styles.commentAuthor}>{comment.author}</Text>
                  <Text style={styles.commentTime}>{comment.time}</Text>
                </View>
              </View>
              <Text style={styles.commentText}>{comment.text}</Text>
              <View style={styles.commentActions}>
                <TouchableOpacity><Text style={styles.actionText}>Like</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.actionText}>Reply</Text></TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Input Field at Bottom */}
      <View style={styles.inputWrapper}>
        <TextInput
          placeholder="Write a comment..."
          style={styles.commentInput}
          value={commentText}
          onChangeText={setCommentText}
        />
        <TouchableOpacity 
          onPress={handleSendComment}
          disabled={commentText.trim() === '' }
          style={styles.sendBtn}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#fff' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  backIcon: { color: '#10b981', fontSize: 16, fontWeight: '600' },
  scrollContent: { paddingBottom: 100 },
  mainPost: { padding: 20, backgroundColor: '#fff', marginBottom: 10 },
  authorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  authorName: { fontSize: 16, fontWeight: 'bold' },
  timeText: { color: '#64748b', fontSize: 12 },
  postContent: { fontSize: 16, lineHeight: 24, color: '#334155', marginBottom: 15 },
  postImage: { width: '100%', height: 250, borderRadius: 15, marginBottom: 15 },
  statsRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 10 },
  statsText: { fontSize: 12, paddingLeft: 5, marginRight: 20, color: '#64748b', fontWeight: '500' },
  commentSection: { padding: 20 },
  sectionLabel: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  commentCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 12, elevation: 2 },
  commentHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  commentAvatar: { width: 35, height: 35, borderRadius: 17.5, marginRight: 10 },
  commentAuthor: { fontWeight: 'bold', fontSize: 14 },
  commentTime: { fontSize: 11, color: '#94a3b8' },
  commentText: { color: '#475569', fontSize: 14, lineHeight: 20 },
  commentActions: { flexDirection: 'row', marginTop: 10 },
  actionText: { marginRight: 15, color: '#10b981', fontSize: 13, fontWeight: '600' },
  inputWrapper: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#fff', padding: 15, flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  commentInput: { flex: 1, backgroundColor: '#f8fafc', borderRadius: 20, paddingHorizontal: 15, height: 45, marginRight: 10 },
  sendBtn: { backgroundColor: '#10b981', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  sendBtnText: { color: '#fff', fontWeight: 'bold' },
  groupOrderActionText: {
    color: '#17CF26',
    fontSize: 12,
    fontWeight: '700',
    paddingRight: 5,
  },
});

export default SocialScreen;