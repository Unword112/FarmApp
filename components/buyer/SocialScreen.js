import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';

import { Image } from 'expo-image';
import { Video, ResizeMode } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';

import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';
import { PostSkeleton } from '../shared/PostSkeleton';

const SocialScreen = ({ route, navigation }) => {
  const { currentUser } = useUser();
  const { post, onLikeUpdate } = route?.params || {};

  const [loading, setLoading] = useState(true);
  const [localComments, setLocalComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const [localIsLiked, setLocalIsLiked] = useState(post.isLiked || false);
  const [localLikes, setLocalLikes] = useState(post.likes || 0);

  const fetchLikeState = async () => {
    if (!post?.id || !currentUser?.id) {
      setLocalIsLiked(false);
      return;
    }

    const { data, error } = await supabase
      .from('post_likes')
      .select('id')
      .match({ post_id: post.id, user_id: currentUser.id })
      .maybeSingle();

    if (error) {
      console.error('Fetch Like State Error:', error);
      return;
    }

    setLocalIsLiked(!!data);
  };

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        users (full_name, avatar_url)
      `)
      .eq('post_id', post.id)
      .order('created_at', { ascending: true });

    if (error) {
      console.error("Fetch Comments Error:", error);
    } else {
      const formattedComments = data.map(c => ({
        id: c.id,
        text: c.text,
        author: c.users ? c.users.full_name : 'Unknown',
        avatar: c.users ? c.users.avatar_url : `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.user_id}`,
        time: new Date(c.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }));
      setLocalComments(formattedComments);
    }
    setLoading(false);
  };

  useEffect(() => {
    setLocalIsLiked(post?.isLiked || false);
    setLocalLikes(post?.likes || 0);
    fetchComments();
    fetchLikeState();

    const commentSubscription = supabase
      .channel(`comments-${post.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'comments',
          filter: `post_id=eq.${post.id}`
        },
        () => {
          fetchComments();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(commentSubscription);
    };
  }, [post.id, post.isLiked, post.likes, currentUser?.id]);

 const handleSendComment = async () => {
    if (commentText.trim() === '' || isSending) return;

    if (!currentUser) {
      Alert.alert('แจ้งเตือน', 'กรุณาเข้าสู่ระบบก่อนแสดงความคิดเห็น');
      return;
    }

    setIsSending(true);
    const { error } = await supabase
      .from('comments')
      .insert([
        {
          post_id: post.id,
          user_id: currentUser.id,
          text: commentText.trim(),
        }
      ]);

    if (error) {
      console.error("Insert Comment Error:", error);
      Alert.alert('ผิดพลาด', 'ไม่สามารถส่งข้อความได้');
    } else {
      setCommentText('');
      fetchComments(); 
    }
    setIsSending(false);
  };

  const handleLikePress = async () => {
    if (!currentUser?.id) {
      Alert.alert('แจ้งเตือน', 'กรุณาเข้าสู่ระบบก่อนกดไลก์');
      return;
    }

    const previousLikedState = localIsLiked;
    const previousLikesCount = localLikes;
    const newLikedState = !previousLikedState;
    const newLikesCount = newLikedState
      ? previousLikesCount + 1
      : Math.max(0, previousLikesCount - 1);

    setLocalIsLiked(newLikedState);
    setLocalLikes(newLikesCount);

    try {
      if (newLikedState) {
        const { error: insertError } = await supabase
          .from('post_likes')
          .insert([{ post_id: post.id, user_id: currentUser.id }]);

        if (insertError) throw insertError;
      } else {
        const { error: deleteError } = await supabase
          .from('post_likes')
          .delete()
          .match({ post_id: post.id, user_id: currentUser.id });

        if (deleteError) throw deleteError;
      }

      const { error: updateError } = await supabase
        .from('community_posts')
        .update({ likes: newLikesCount })
        .eq('id', post.id);

      if (updateError) throw updateError;

      if (onLikeUpdate) {
        onLikeUpdate(post.id, previousLikesCount, previousLikedState, {
          nextLikes: newLikesCount,
          nextIsLiked: newLikedState,
        });
      }
    } catch (error) {
      console.error('Like error from post detail:', error);
      setLocalIsLiked(previousLikedState);
      setLocalLikes(previousLikesCount);
      Alert.alert('ผิดพลาด', 'ไม่สามารถอัปเดตการกดถูกใจได้');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#17CF26" />
          <Text style={styles.backIcon}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Detail</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Main Post Section */}
        <View style={styles.mainPost}>
          <View style={styles.authorRow}>
            <Image
              source={{ uri: post.userImage }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.authorName}>{post.userName} {post.isVerified && <Ionicons name="checkmark-circle" size={14} color="#17CF26" />}</Text>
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
                isMuted={false}
              />
            ) : (
              <Image source={{ uri: post.postMedia }} style={styles.postImage} contentFit="cover" />
            )
          )}
          <View style={styles.statsRow}>
            <TouchableOpacity onPress={handleLikePress} style={styles.statItem}>
              <Ionicons
                name={localIsLiked ? "heart" : "heart-outline"}
                size={20}
                color={localIsLiked ? "#ef4444" : "gray"}
              />
              <Text style={[styles.statsText, localIsLiked && { color: '#ef4444' }]}>
                {localLikes} Likes
              </Text>
            </TouchableOpacity>
            <View style={styles.statItem}>
              <FontAwesome6 name="message" size={16} color="gray" />
              <Text style={styles.statsText}>{localComments.length} Comments</Text>
            </View>
          </View>
        </View>

        {/* Comments Section */}
        <View style={styles.commentSection}>
          <Text style={styles.sectionLabel}>Comments ({localComments.length})</Text>
          
          {loading ? (
            <ActivityIndicator color="#17CF26" style={{ marginTop: 20 }} />
          ) : localComments.length > 0 ? (
            localComments.map((comment) => (
              <View key={comment.id} style={styles.commentCard}>
                <View style={styles.commentHeader}>
                  <Image source={{ uri: comment.avatar }} style={styles.commentAvatar} />
                  <View style={styles.commentMeta}>
                    <Text style={styles.commentAuthor}>{comment.author}</Text>
                    <Text style={styles.commentTime}>{comment.time}</Text>
                  </View>
                </View>
                <Text style={styles.commentText}>{comment.text}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noComments}>No comments yet. Be the first!</Text>
          )}
        </View>
      </ScrollView>

      {/* Input Field */}
      <View style={styles.inputWrapper}>
        <TextInput
          placeholder="Write a comment..."
          style={styles.commentInput}
          value={commentText}
          onChangeText={setCommentText}
          multiline
        />
        <TouchableOpacity 
          onPress={handleSendComment}
          disabled={commentText.trim() === '' || isSending}
          style={[styles.sendBtn, (commentText.trim() === '' || isSending) && { opacity: 0.5 }]}>
          {isSending ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.sendBtnText}>Send</Text>}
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
