import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, ScrollView, Alert, ActivityIndicator, PermissionsAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SellerBottomNav from '../shared/SellerBottomNav';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const BLUE = '#1e95d4';
const GRAY = '#888';

export default function LiveSetupScreen({ navigation }) {
  const { currentUser } = useUser();
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  // ── การตั้งค่า mic/camera ──────────────────────────────
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [isFront, setIsFront] = useState(true);
  const [permGranted, setPermGranted] = useState(false);

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const result = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);
    const granted =
      result[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED &&
      result[PermissionsAndroid.PERMISSIONS.RECORD_AUDIO] === PermissionsAndroid.RESULTS.GRANTED;
    setPermGranted(granted);
    if (!granted) {
      Alert.alert('ต้องการสิทธิ์', 'กรุณาอนุญาตกล้องและไมโครโฟนเพื่อใช้งาน Live');
    }
  };

  const handleStartLive = async () => {
    if (!title.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณาใส่ชื่อไลฟ์ก่อนเริ่ม');
      return;
    }
    if (!currentUser?.id) {
      Alert.alert('แจ้งเตือน', 'กรุณาเข้าสู่ระบบก่อน');
      return;
    }
    if (!permGranted) {
      await requestPermissions();
      return;
    }

    setLoading(true);
    try {
      const channelName = `live_${currentUser.id}_${Date.now()}`;
      const hostUid = Math.floor(Math.random() * 100000) + 1;

      const { data: session, error } = await supabase
        .from('live_sessions')
        .insert({
          host_id: currentUser.id,
          channel_name: channelName,
          title: title.trim(),
          status: 'live',
          host_uid: hostUid,
        })
        .select()
        .single();

      if (error) throw error;

      navigation.navigate('LiveStreaming', {
        session,
        hostUid,
        initMicOn: micOn,
        initCameraOn: cameraOn,
        initFront: isFront,
      });
    } catch (err) {
      Alert.alert('เกิดข้อผิดพลาด', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>เตรียม Live</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Preview placeholder */}
        <View style={styles.preview}>
          <Ionicons
            name={cameraOn ? 'videocam' : 'videocam-off'}
            size={60}
            color={cameraOn ? '#aaa' : '#555'}
          />
          <Text style={styles.previewHint}>
            {cameraOn ? 'กล้องจะเปิดเมื่อเริ่ม Live' : 'กล้องปิดอยู่'}
          </Text>
        </View>

        {/* ── Device Controls ── */}
        <View style={styles.controlsCard}>
          <Text style={styles.controlsTitle}>ตั้งค่าก่อนเริ่ม</Text>

          {/* Mic */}
          <TouchableOpacity style={styles.controlRow} onPress={() => setMicOn(!micOn)}>
            <View style={[styles.controlIcon, { backgroundColor: micOn ? '#e8f7ff' : '#FEE2E2' }]}>
              <Ionicons name={micOn ? 'mic' : 'mic-off'} size={22} color={micOn ? BLUE : '#EF4444'} />
            </View>
            <View style={styles.controlInfo}>
              <Text style={styles.controlLabel}>ไมโครโฟน</Text>
              <Text style={[styles.controlStatus, { color: micOn ? BLUE : '#EF4444' }]}>
                {micOn ? 'เปิดอยู่' : 'ปิดอยู่'}
              </Text>
            </View>
            <View style={[styles.togglePill, { backgroundColor: micOn ? BLUE : '#E5E7EB' }]}>
              <View style={[styles.toggleThumb, { alignSelf: micOn ? 'flex-end' : 'flex-start' }]} />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Camera */}
          <TouchableOpacity style={styles.controlRow} onPress={() => setCameraOn(!cameraOn)}>
            <View style={[styles.controlIcon, { backgroundColor: cameraOn ? '#e8f7ff' : '#FEE2E2' }]}>
              <Ionicons name={cameraOn ? 'videocam' : 'videocam-off'} size={22} color={cameraOn ? BLUE : '#EF4444'} />
            </View>
            <View style={styles.controlInfo}>
              <Text style={styles.controlLabel}>กล้อง</Text>
              <Text style={[styles.controlStatus, { color: cameraOn ? BLUE : '#EF4444' }]}>
                {cameraOn ? 'เปิดอยู่' : 'ปิดอยู่'}
              </Text>
            </View>
            <View style={[styles.togglePill, { backgroundColor: cameraOn ? BLUE : '#E5E7EB' }]}>
              <View style={[styles.toggleThumb, { alignSelf: cameraOn ? 'flex-end' : 'flex-start' }]} />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Camera flip */}
          <TouchableOpacity style={styles.controlRow} onPress={() => setIsFront(!isFront)}>
            <View style={[styles.controlIcon, { backgroundColor: '#F3F4F6' }]}>
              <Ionicons name="camera-reverse" size={22} color="#374151" />
            </View>
            <View style={styles.controlInfo}>
              <Text style={styles.controlLabel}>กล้องที่ใช้</Text>
              <Text style={[styles.controlStatus, { color: '#374151' }]}>
                {isFront ? 'กล้องหน้า' : 'กล้องหลัง'}
              </Text>
            </View>
            <View style={styles.switchBtn}>
              <Text style={styles.switchBtnText}>สลับ</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ชื่อ Live */}
        <View style={styles.section}>
          <Text style={styles.label}>ชื่อไลฟ์</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="เช่น เก็บผักสดๆ จากไร่วันนี้ 🌿"
              placeholderTextColor={GRAY}
              value={title}
              onChangeText={setTitle}
              style={styles.input}
              maxLength={80}
            />
          </View>
        </View>

        {/* Permission warning */}
        {!permGranted && (
          <TouchableOpacity style={styles.permWarning} onPress={requestPermissions}>
            <Ionicons name="warning" size={18} color="#D97706" />
            <Text style={styles.permWarningText}>ยังไม่ได้อนุญาตกล้อง/ไมค์ — กดเพื่อขอสิทธิ์</Text>
          </TouchableOpacity>
        )}

        {/* ปุ่มเริ่ม */}
        <TouchableOpacity
          style={[styles.startBtn, loading && styles.startBtnDisabled]}
          onPress={handleStartLive}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <>
                <Ionicons name="radio" size={22} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.startBtnText}>เริ่ม Live เลย</Text>
              </>
          }
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      <SellerBottomNav activeTab="LiveSetup" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { paddingVertical: 14, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1, padding: 16 },

  preview: {
    backgroundColor: '#1A1A1A', borderRadius: 20, height: 200,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  previewHint: { color: '#888', marginTop: 12, fontSize: 14 },

  controlsCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 20, elevation: 1 },
  controlsTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },
  controlRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  controlIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  controlInfo: { flex: 1 },
  controlLabel: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  controlStatus: { fontSize: 12, marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 8 },

  togglePill: { width: 46, height: 26, borderRadius: 13, padding: 3, justifyContent: 'center' },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },

  switchBtn: { backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  switchBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },

  section: { marginBottom: 16 },
  label: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  inputBox: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, borderColor: '#E0E0E0' },
  input: { fontSize: 15, color: '#1A1A1A' },

  permWarning: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FEF3C7', borderRadius: 12, padding: 12, marginBottom: 16 },
  permWarningText: { fontSize: 13, color: '#D97706', flex: 1 },

  startBtn: { backgroundColor: '#FF3B30', borderRadius: 16, paddingVertical: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  startBtnDisabled: { backgroundColor: '#FFB3AE' },
  startBtnText: { color: '#fff', fontWeight: '800', fontSize: 17 },
});
