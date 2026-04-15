import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, Image,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1e95d4';
const GRAY = '#888';

const products = [
  { id: '1', name: 'Organic Kale', price: '฿85', img: 'https://images.unsplash.com/photo-1524179524541-1ac192ae94b5?w=300' },
  { id: '2', name: 'Fresh Tomato', price: '฿45', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300' },
  { id: '3', name: 'Farm Egg (10 pcs)', price: '฿120', img: 'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=300' },
];

export default function LiveSetupScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useUser();

  const handleConfirmLive = async () => {
    if (!title.trim()) {
      Alert.alert('กรุณาใส่ชื่อไลฟ์', 'ตั้งชื่อไลฟ์เก๋ๆ เพื่อดึงดูดลูกค้าก่อนครับ 🌿');
      return;
    }

    setLoading(true);
    try {
      const { data: muxData, error: funcError } = await supabase.functions.invoke('create-live-stream');

      if (funcError || !muxData) {
        throw new Error(funcError?.message || 'ไม่สามารถขอข้อมูลไลฟ์จาก Mux ได้');
      }

      const streamKey = muxData.stream_key;
      const playbackId = muxData.playback_ids[0].id;
      const streamUrl = `https://stream.mux.com/${playbackId}.m3u8`;
      
      const { data: session, error: dbError } = await supabase
        .from('live_sessions')
        .insert([{
          seller_id: currentUser.id,
          title: title,
          image_url: streamUrl,
          is_live: true
        }])
        .select()
        .single();

      if (dbError) throw dbError;

      navigation.navigate('LiveStreaming', { 
        liveSession: session, 
        streamKey: streamKey 
      });

    } catch (error) {
      console.error(error);
      Alert.alert('เกิดข้อผิดพลาด', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Setup</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Preview Section */}
        <View style={styles.preview}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600' }}
            style={styles.previewImg}
          />
          <View style={styles.previewBadge}>
            <View style={styles.previewDot} />
            <Text style={styles.previewText}>PREVIEW</Text>
          </View>
        </View>

        {/* Camera Controls */}
        <View style={styles.controls}>
          {[
            { icon: '🔄', label: 'Switch' },
            { icon: '🎤', label: 'Mic On' },
            { icon: '✨', label: 'Filters' },
          ].map((c) => (
            <TouchableOpacity key={c.label} style={styles.controlBtn} disabled={loading}>
              <Text style={styles.controlIcon}>{c.icon}</Text>
              <Text style={styles.controlLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Title Input */}
        <View style={styles.titleSection}>
          <Text style={styles.sectionLabel}>Live Title</Text>
          <View style={styles.titleInput}>
            <TextInput
              placeholder="Ex: Morning Harvest & Farm Tour 🌿"
              placeholderTextColor={GRAY}
              value={title}
              onChangeText={setTitle}
              style={styles.titleText}
              editable={!loading}
            />
          </View>
        </View>

        {/* Products Section ✅ ตัวแปร products กลับมาแล้ว */}
        <View style={styles.productsSection}>
          <View style={styles.productsHeader}>
            <Text style={styles.sectionLabel}>Select Products to Pin</Text>
            <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {products.map((p) => (
              <TouchableOpacity key={p.id} style={styles.productCard}>
                <Image source={{ uri: p.img }} style={styles.productImg} />
                <Text style={styles.productName}>{p.name}</Text>
                <Text style={styles.productPrice}>{p.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Start Button ✅ แก้ไขให้เรียก handleConfirmLive จริงๆ */}
        <TouchableOpacity 
          style={[styles.startBtn, loading && { backgroundColor: '#A5D6A7' }]} 
          onPress={handleConfirmLive}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.startBtnText}>START LIVE NOW 📡</Text>
          )}
        </TouchableOpacity>
        <View style={{ height: 100 }} />
      </ScrollView>

      <SellerBottomNav activeTab="LiveSetup" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { paddingBottom: 12, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1 },
  preview: { margin: 16, borderRadius: 16, overflow: 'hidden', height: 260 },
  previewImg: { width: '100%', height: '100%' },
  previewBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  previewDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: GREEN, marginRight: 6 },
  previewText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  controls: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginHorizontal: 16, marginBottom: 16 },
  controlBtn: { flex: 1, backgroundColor: '#666', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  controlIcon: { fontSize: 26, marginBottom: 4 },
  controlLabel: { color: '#fff', fontSize: 13, fontWeight: '600' },
  titleSection: { marginHorizontal: 16, marginBottom: 16 },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  titleInput: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, borderColor: '#E0E0E0' },
  titleText: { fontSize: 15, color: '#1A1A1A' },
  productsSection: { marginHorizontal: 16, marginBottom: 16 },
  productsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  viewAll: { color: GREEN, fontWeight: '600', fontSize: 13 },
  productCard: { width: 140, backgroundColor: '#fff', borderRadius: 12, marginRight: 10, overflow: 'hidden' },
  productImg: { width: '100%', height: 110, backgroundColor: '#F5F5F5' },
  productName: { fontSize: 13, fontWeight: '600', margin: 8, marginBottom: 2, color: '#1A1A1A' },
  productPrice: { fontSize: 15, fontWeight: '700', color: GREEN, marginHorizontal: 8, marginBottom: 8 },
  startBtn: { backgroundColor: GREEN, borderRadius: 30, marginHorizontal: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
});
