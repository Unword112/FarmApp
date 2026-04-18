import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, FlatList, Alert, KeyboardAvoidingView, Platform, AppState, PermissionsAndroid,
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

export default function LiveStreamingScreen({ route, navigation }) {
  const { session, hostUid, initMicOn = true, initCameraOn = true, initFront = true } = route.params;
  const { currentUser } = useUser();

  const engine = useRef(null);
  const isEnded = useRef(false);
  const sessionIdRef = useRef(session.id);
  const [joined, setJoined] = useState(false);
  const [isMuted, setIsMuted] = useState(!initMicOn);
  const [isCameraOff, setIsCameraOff] = useState(!initCameraOn);
  const [isFront, setIsFront] = useState(initFront);
  const [messages, setMessages] = useState([]);
  const [msgInput, setMsgInput] = useState('');
  const [viewerCount, setViewerCount] = useState(0);
  const flatListRef = useRef(null);

  // ── ฟังก์ชันจบ live (ป้องกันรันซ้ำ) ──────────────────────
  const endLiveSilently = useCallback(() => {
    if (isEnded.current) return;
    isEnded.current = true;
    // Agora — แยก try/catch ไม่ให้ block DB update
    try { engine.current?.leaveChannel(); } catch (_) {}
    try { engine.current?.release(); } catch (_) {}
    // ใช้ .then() แทน await เพื่อให้ทำงานได้แม้ cleanup ไม่รอ
    supabase
      .from('live_sessions')
      .update({ status: 'ended' })
      .eq('id', sessionIdRef.current)
      .then(() => {})
      .catch(() => {});
  }, []);

  // ── Agora setup ──────────────────────────────────────────
  useEffect(() => {
    initAgora();
    fetchChat();
    subscribeChat();
    const cleanupViewerCount = subscribeViewerCount();

    const chatInterval = setInterval(fetchChat, 3000);

    const appStateSub = AppState.addEventListener('change', (state) => {
      if (state === 'background' || state === 'inactive') {
        endLiveSilently();
      }
    });

    return () => {
      clearInterval(chatInterval);
      endLiveSilently();
      appStateSub.remove();
      cleanupViewerCount?.();
    };
  }, []);

  const initAgora = async () => {
    // ขอ permission ก่อนเปิดกล้อง/ไมค์
    await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);

    engine.current = createAgoraRtcEngine();
    engine.current.initialize({ appId: AGORA_APP_ID });
    engine.current.setChannelProfile(ChannelProfileType.ChannelProfileLiveBroadcasting);
    engine.current.setClientRole(ClientRoleType.ClientRoleBroadcaster);
    engine.current.enableVideo();
    engine.current.enableAudio();
    engine.current.startPreview();

    engine.current.joinChannel(AGORA_TOKEN, session.channel_name, hostUid, {
      publishCameraTrack: initCameraOn,
      publishMicrophoneTrack: initMicOn,
    });
    // ใช้ค่าที่ตั้งไว้จาก setup screen
    if (!initMicOn) engine.current.muteLocalAudioStream(true);
    if (!initCameraOn) engine.current.muteLocalVideoStream(true);
    if (!initFront) engine.current.switchCamera();
    setJoined(true);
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
    const channel = supabase
      .channel(`live_chat_host_${session.id}:${Date.now()}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'live_chat',
        filter: `session_id=eq.${session.id}`,
      }, (payload) => {
        setMessages((prev) => [...prev, payload.new]);
      })
      .subscribe();
    return () => supabase.removeChannel(channel);
  };

  const subscribeViewerCount = () => {
    // fetch ทันที
    fetchViewerCount();
    // poll ทุก 5 วินาที
    const interval = setInterval(fetchViewerCount, 5000);
    return () => clearInterval(interval);
  };

  const fetchViewerCount = async () => {
    const { data } = await supabase
      .from('live_sessions')
      .select('viewer_count')
      .eq('id', sessionIdRef.current)
      .single();
    if (data) setViewerCount(data.viewer_count || 0);
  };

  const sendMessage = async () => {
    if (!msgInput.trim()) return;
    await supabase.from('live_chat').insert({
      session_id: session.id,
      user_id: currentUser?.id,
      user_name: currentUser?.full_name || 'Host',
      message: msgInput.trim(),
    });
    setMsgInput('');
  };

  // ── Controls ───────────────────────────────────────────
  const toggleMic = () => {
    engine.current?.muteLocalAudioStream(!isMuted);
    setIsMuted(!isMuted);
  };

  const toggleCamera = () => {
    engine.current?.muteLocalVideoStream(!isCameraOff);
    setIsCameraOff(!isCameraOff);
  };

  const flipCamera = () => {
    engine.current?.switchCamera();
    setIsFront(!isFront);
  };

  const handleEndLive = () => {
    Alert.alert('จบ Live', 'ต้องการหยุดออกอากาศใช่ไหม?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'จบ Live', style: 'destructive',
        onPress: () => {
          endLiveSilently();
          navigation.navigate('SellerHome');
        },
      },
    ]);
  };

  return (
    <View style={styles.safe}>
      {/* กล้อง host */}
      {joined && (
        <RtcSurfaceView
          style={StyleSheet.absoluteFill}
          canvas={{ uid: 0 }}
        />
      )}

      {/* Top bar */}
      <SafeAreaView style={styles.overlay} edges={['top']}>
        <View style={styles.topBar}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.viewerBadge}>
            <Ionicons name="eye" size={14} color="#fff" />
            <Text style={styles.viewerText}>{viewerCount}</Text>
          </View>
          <TouchableOpacity style={styles.endBtn} onPress={handleEndLive}>
            <Text style={styles.endBtnText}>จบ</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.sessionTitle} numberOfLines={1}>{session.title}</Text>
      </SafeAreaView>

      {/* Chat + controls bottom */}
      <KeyboardAvoidingView
        style={styles.bottomArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Chat list */}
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

        {/* Camera controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.controlBtn} onPress={toggleMic}>
            <Ionicons name={isMuted ? 'mic-off' : 'mic'} size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn} onPress={toggleCamera}>
            <Ionicons name={isCameraOff ? 'videocam-off' : 'videocam'} size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn} onPress={flipCamera}>
            <Ionicons name="camera-reverse" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="พิมพ์ข้อความ..."
            placeholderTextColor="#aaa"
            value={msgInput}
            onChangeText={setMsgInput}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, gap: 8 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FF3B30', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#fff', marginRight: 5 },
  liveText: { color: '#fff', fontWeight: '900', fontSize: 13 },
  viewerBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, gap: 4 },
  viewerText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  endBtn: { marginLeft: 'auto', backgroundColor: 'rgba(255,59,48,0.85)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  endBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  sessionTitle: { color: '#fff', fontSize: 14, paddingHorizontal: 16, paddingBottom: 6, textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 4 },

  bottomArea: { position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 },
  chatList: { maxHeight: 200, paddingHorizontal: 12, marginBottom: 4 },
  chatBubble: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 4, alignSelf: 'flex-start' },
  chatUser: { color: '#78cede', fontWeight: '700', fontSize: 13 },
  chatMsg: { color: '#fff', fontSize: 13 },

  controlsRow: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 8, paddingHorizontal: 16 },
  controlBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },

  inputRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 30, gap: 8 },
  input: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 25, paddingHorizontal: 16, paddingVertical: 10, color: '#fff', fontSize: 14 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1e95d4', alignItems: 'center', justifyContent: 'center' },
});
