import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useVideoPlayer, VideoView } from 'expo-video';
import BuyerBottomNav from '../shared/BuyerBottomNav';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#4CAF50';

export default function LiveViewScreen({ route, navigation }) {
  const { tourData } = route.params || {};
  const { currentUser } = useUser(); // ✅ ดึง user จาก context
  const [msg, setMsg] = useState('');
  const [comments, setComments] = useState([]); // ✅ เก็บรายการคอมเมนต์
  const scrollViewRef = useRef();

  // 1. ตั้งค่าตัวเล่นวิดีโอ
  const streamUrl = tourData?.image_url || 'https://stream.mux.com/6S6mE00P2A6P01K01VInYyX00a02q4NIs69.m3u8';
  console.log(streamUrl);
  
  const player = useVideoPlayer(streamUrl, (player) => {
    player.loop = true;
    player.play();
  });

  // 2. จัดการ Real-time Comments
  useEffect(() => {
    if (!tourData?.id) return;

    // ดึงคอมเมนต์เก่า
    const fetchComments = async () => {
      const { data } = await supabase
        .from('live_comments')
        .select('*')
        .eq('live_id', tourData.id)
        .order('created_at', { ascending: true });
      if (data) setComments(data);
    };
    fetchComments();

    // สมัคร Real-time ดักฟังข้อความใหม่
    const channel = supabase
      .channel(`live_chat_${tourData.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'comments',
        filter: `live_id=eq.${tourData.id}`,
      }, (payload) => {
        setComments((prev) => [...prev, payload.new]);
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [tourData?.id]);

  // 3. ฟังก์ชันส่งข้อความ
  const handleSendMsg = async () => {
    if (!msg.trim() || !currentUser) return;

    const { error } = await supabase
      .from('comments')
      .insert([{
        live_id: tourData.id,
        user_id: currentUser.id,
        user_name: currentUser.name || 'Buyer', 
        text: msg
      }]);

    if (error) {
      console.error("Send error:", error);
    } else {
      setMsg('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.safe}>
      <VideoView
        style={styles.bg}
        player={player}
        contentFit="cover"
        nativeControls={false}
      />
      
      {/* Overlay: Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.farmInfo}>
           <Image source={{ uri: tourData?.seller_avatar || 'https://i.pravatar.cc/50?img=20' }} style={styles.farmAvatar} />
           <View>
             <Text style={styles.farmName}>{tourData?.title || 'Unknown Farm'}</Text>
             <Text style={styles.liveLabel}>LIVE</Text>
           </View>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
           <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* ✅ รายการคอมเมนต์ (แสดงผลจริง) */}
      <View style={styles.commentsContainer}>
        <ScrollView 
          ref={scrollViewRef}
          onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        >
          {comments.map((c, index) => (
            <View key={index} style={styles.comment}>
              <Text style={styles.commentUser}>{c.user_name}</Text>
              <Text style={styles.commentText}>{c.text}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Input: ส่วนพิมพ์ข้อความ */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputRow}
      >
        <TextInput
          placeholder="พูดคุยกับผู้ขาย..."
          placeholderTextColor="#999"
          value={msg}
          onChangeText={setMsg}
          style={styles.chatInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSendMsg}>
          <Text style={styles.sendIcon}>➔</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>

      <BuyerBottomNav navigation={navigation} activeTab="Marketplace" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 safe: { flex: 1, backgroundColor: '#000' },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, justifyContent: 'space-between' },
  farmInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 30, padding: 6, paddingRight: 14 },
  farmAvatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: GREEN },
  farmName: { fontSize: 14, fontWeight: '700', color: '#fff', marginLeft: 8 },
  liveLabel: { fontSize: 10, color: '#FF5252', fontWeight: '900', marginLeft: 8 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 18 },

  commentsContainer: { position: 'absolute', bottom: 200, left: 16, right: 60, height: 150 },
  comment: { backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 6, alignSelf: 'flex-start' },
  commentUser: { color: '#69F0AE', fontWeight: '700', fontSize: 12 },
  commentText: { color: '#fff', fontSize: 13 },

  inputRow: { position: 'absolute', bottom: 120, left: 16, right: 16, flexDirection: 'row', alignItems: 'center' },
  chatInput: { flex: 1, backgroundColor: '#fff', borderRadius: 25, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14 },
  sendBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  sendIcon: { color: '#fff', fontSize: 20 },
});
