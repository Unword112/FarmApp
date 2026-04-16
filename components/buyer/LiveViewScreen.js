import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, FlatList, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
  RtcSurfaceView,
} from 'react-native-agora';
import { AGORA_APP_ID, AGORA_TOKEN } from '../../lib/agora';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

export default function LiveViewScreen({ route, navigation }) {
  const { session } = route.params || {};
  const { currentUser } = useUser();

  if (!session) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff' }}>ไม่พบข้อมูล Live</Text>
      </View>
    );
  }

  const engine = useRef(null);
  const [hostVisible, setHostVisible] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [agoraStatus, setAgoraStatus] = useState('กำลังเชื่อมต่อ...');
  const [messages, setMessages] = useState([]);
  const [msgInput, setMsgInput] = useState('');
  const [liveEnded, setLiveEnded] = useState(false);
  const viewerUid = useRef(Math.floor(Math.random() * 900000) + 100000);
  const flatListRef = useRef(null);

  useEffect(() => {
    initAgora();
    fetchChat();
    subscribeChat();
    updateViewerCount(1);

    const chatInterval = setInterval(fetchChat, 3000);

    const statusInterval = setInterval(async () => {
      const { data } = await supabase
        .from('live_sessions')
        .select('status')
        .eq('id', session.id)
        .single();
      if (data?.status === 'ended') {
        clearInterval(statusInterval);
        setLiveEnded(true);
        setTimeout(() => {
          navigation.reset({ index: 0, routes: [{ name: 'BuyerHome' }] });
        }, 3000);
      }
    }, 3000);

    return () => {
      clearInterval(chatInterval);
      clearInterval(statusInterval);
      engine.current?.leaveChannel();
      engine.current?.release();
      updateViewerCount(-1);
    };
  }, []);

  // ── Agora viewer setup ──────────────────────────────────
  const initAgora = () => {
    engine.current = createAgoraRtcEngine();
    engine.current.initialize({ appId: AGORA_APP_ID });
    engine.current.setChannelProfile(ChannelProfileType.ChannelProfileLiveBroadcasting);
    engine.current.setClientRole(ClientRoleType.ClientRoleAudience);
    engine.current.enableVideo();
    engine.current.muteAllRemoteVideoStreams(false);
    engine.current.muteAllRemoteAudioStreams(false);

    engine.current.addListener('onJoinChannelSuccess', () => {
      setAgoraStatus('เชื่อมต่อสำเร็จ');
    });
    engine.current.addListener('onError', (err) => {
      setAgoraStatus(`Error: ${err}`);
    });
    engine.current.addListener('onUserJoined', () => {
      setAgoraStatus('Host เข้าร่วมแล้ว');
      setHostVisible(true);
    });
    engine.current.addListener('onRemoteVideoStateChanged', (_connection, _uid, state) => {
      if (state === 2) {
        // กล้องเปิดและส่งภาพปกติ
        setHostVisible(true);
        setCameraOff(false);
      } else if (state === 0) {
        // host ปิดกล้อง
        setCameraOff(true);
      }
    });
    engine.current.addListener('onUserOffline', () => {
      setHostVisible(false);
      setCameraOff(false);
    });

    engine.current.joinChannel(AGORA_TOKEN, session.channel_name, viewerUid.current, {
      autoSubscribeAudio: true,
      autoSubscribeVideo: true,
    });

    setTimeout(() => setHostVisible(true), 3000);
  };

  // ── Supabase chat ──────────────────────────────────────
  const fetchChat = async () => {
    const { data } = await supabase
      .from('live_chat')
      .select('*')
      .eq('session_id', session.id)
      .order('created_at', { ascending: true })
      .limit(100);
    if (data) setMessages(data);
  };

  const subscribeChat = () => {
    supabase
      .channel(`live_chat_viewer_${session.id}:${Date.now()}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'live_chat',
        filter: `session_id=eq.${session.id}`,
      }, (payload) => {
        setMessages((prev) => [...prev, payload.new]);
      })
      .subscribe();

    // ตรวจจับ live จบ
    supabase
      .channel(`live_status_${session.id}:${Date.now()}`)
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'live_sessions',
        filter: `id=eq.${session.id}`,
      }, (payload) => {
        if (payload.new.status === 'ended') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'BuyerHome' }],
          });
        }
      })
      .subscribe();
  };

  const updateViewerCount = async (delta) => {
    const { error } = await supabase.rpc('increment_viewer_count', {
      session_id: session.id,
      delta,
    });
    if (error) setAgoraStatus(`RPC Error: ${error.message}`);
  };

  const sendMessage = async () => {
    if (!msgInput.trim()) return;
    await supabase.from('live_chat').insert({
      session_id: session.id,
      user_id: currentUser?.id,
      user_name: currentUser?.full_name || 'ผู้ชม',
      message: msgInput.trim(),
    });
    setMsgInput('');
  };

  if (liveEnded) {
    return (
      <View style={styles.safe}>
        <View style={styles.endedOverlay}>
          <Ionicons name="radio-outline" size={64} color="#555" />
          <Text style={styles.endedTitle}>จบ Live แล้ว</Text>
          <Text style={styles.endedSub}>กำลังกลับหน้าหลัก...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      {/* ภาพ host จาก Agora */}
      {hostVisible && session.host_uid ? (
        <RtcSurfaceView
          style={StyleSheet.absoluteFill}
          canvas={{ uid: parseInt(session.host_uid, 10) }}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.waitingView]}>
          <Ionicons name="radio" size={48} color="#555" />
          <Text style={styles.waitingText}>รอสัญญาณ...</Text>
          <Text style={[styles.waitingText, { fontSize: 11, marginTop: 4 }]}>{agoraStatus}</Text>
        </View>
      )}

      {/* overlay ปิดกล้อง */}
      {cameraOff && (
        <View style={[StyleSheet.absoluteFill, styles.cameraOffView]}>
          <Ionicons name="camera-off-outline" size={56} color="#aaa" />
          <Text style={styles.cameraOffTitle}>ปิดกล้องชั่วคราว</Text>
          <Text style={styles.cameraOffSub}>ผู้ขายปิดกล้องไว้ชั่วคราว กรุณารอสักครู่</Text>
        </View>
      )}

      {/* Top bar */}
      <SafeAreaView style={styles.overlay} edges={['top']}>
        <View style={styles.topBar}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <Text style={styles.titleText} numberOfLines={1}>{session.title}</Text>
          <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Chat + input */}
      <KeyboardAvoidingView
        style={styles.bottomArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          style={styles.chatList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <View style={styles.chatBubble}>
              <Text style={styles.chatUser}>{item.user_name}: </Text>
              <Text style={styles.chatMsg}>{item.message}</Text>
            </View>
          )}
        />

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="แสดงความคิดเห็น..."
            placeholderTextColor="#aaa"
            value={msgInput}
            onChangeText={setMsgInput}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Ionicons name="send" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  endedOverlay: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center', gap: 12 },
  endedTitle: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 8 },
  endedSub: { color: '#888', fontSize: 14 },
  waitingView: { alignItems: 'center', justifyContent: 'center' },
  waitingText: { color: '#555', marginTop: 12, fontSize: 15 },
  cameraOffView: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', zIndex: 5 },
  cameraOffTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 16 },
  cameraOffSub: { color: '#aaa', fontSize: 13, marginTop: 8, textAlign: 'center', paddingHorizontal: 32 },

  overlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, gap: 8 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FF3B30', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#fff', marginRight: 4 },
  liveText: { color: '#fff', fontWeight: '900', fontSize: 12 },
  titleText: { flex: 1, color: '#fff', fontWeight: '700', fontSize: 14, textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 4 },
  closeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },

  bottomArea: { position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 },
  chatList: { maxHeight: 220, paddingHorizontal: 12, marginBottom: 6 },
  chatBubble: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 4, alignSelf: 'flex-start' },
  chatUser: { color: '#78cede', fontWeight: '700', fontSize: 13 },
  chatMsg: { color: '#fff', fontSize: 13 },

  inputRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 28, gap: 8 },
  input: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 25, paddingHorizontal: 16, paddingVertical: 10, color: '#fff', fontSize: 14 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#1e95d4', alignItems: 'center', justifyContent: 'center' },
});
