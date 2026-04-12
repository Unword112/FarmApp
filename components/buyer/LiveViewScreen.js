import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, ScrollView,
} from 'react-native';

import { Image } from 'expo-image';

import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';

const comments = [
  { user: '@sarah_j', text: 'These look amazing! Are they available for local de', color: '#69F0AE' },
  { user: '@mike_roots', text: 'Just ordered 2 boxes! 🍅🍅', color: '#69F0AE' },
  { user: '@eco_warrior', text: 'Is your fertilizer 100% organic?', color: '#69F0AE' },
  { user: '@farm_lover', text: 'Love the view of the field!', color: '#69F0AE' },
];

export default function LiveViewScreen({ route, navigation }) {
  const [msg, setMsg] = useState('');

  // 1. ดึงข้อมูล tourData ที่ส่งมาจากหน้า Home
  const { tourData } = route.params || {};

  return (
    <View style={styles.safe}>
      {/* 2. เปลี่ยนรูปพื้นหลังตามฟาร์มที่เลือก */}
      <Image
        source={{ uri: tourData?.image || 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600' }}
        style={styles.bg}
      />

      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.farmInfo}>
          <Image source={{ uri: 'https://i.pravatar.cc/50?img=20' }} style={styles.farmAvatar} />
          <View>
            {/* 3. เปลี่ยนชื่อฟาร์มตาม tourData */}
            <Text style={styles.farmName}>{tourData?.farmName || 'Unknown Farm'}</Text>
            <Text style={styles.liveLabel}>{tourData?.isLive ? 'LIVE' : 'UPCOMING'}</Text>
          </View>
        </View>
        <View style={styles.viewerBadge}>
          {/* 4. เปลี่ยนจำนวนผู้ชมตาม tourData */}
          <Text style={styles.viewerText}>👁 {tourData?.viewers || '0'}</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.navigate('BuyerHome')}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Side actions */}
      <View style={styles.sideActions}>
        <TouchableOpacity style={styles.sideBtn}>
          <Text style={styles.heartIcon}>❤️</Text>
          <Text style={styles.sideCount}>12.5k</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.sideBtn, { marginTop: 16 }]}>
          <Text style={styles.shareIcon}>🔗</Text>
          <Text style={styles.sideCount}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Product card (คุณสามารถปรับแต่งเพิ่มให้ดึงจาก data ได้ในอนาคต) */}
      <View style={styles.productCard}>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1518977676405-19f27a43e1b2?w=100' }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>สาลี่</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>฿40.00 </Text>
            <Text style={styles.originalPrice}>฿69.00 </Text>
            <Text style={styles.unit}>บาท/กก.</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      {/* Comments */}
      <View style={styles.comments}>
        {/* ใช้ข้อมูลคอมเมนต์จากทัวร์ที่กดเข้ามา ถ้าไม่มีให้แสดงค่าว่าง [] */}
        {(tourData?.comments || []).map((c, i) => (
          <Text key={i} style={styles.comment}>
            <Text style={styles.commentUser}>{c.user} </Text>
            <Text style={styles.commentText}>{c.text}</Text>
          </Text>
        ))}
      </View>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.chatInput}
          placeholder="Say something..."
          placeholderTextColor="rgba(0,0,0,0.4)"
          value={msg}
          onChangeText={setMsg}
        />
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendIcon}>▶</Text>
        </TouchableOpacity>
      </View>

      <BuyerBottomNav navigation={navigation} activeTab="Marketplace" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingTop: 44, paddingHorizontal: 16, paddingBottom: 8 },
  farmInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 30, padding: 6, paddingRight: 14, flex: 1 },
  farmAvatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: GREEN, marginRight: 8 },
  farmName: { fontSize: 14, fontWeight: '700', color: '#fff' },
  liveLabel: { fontSize: 12, color: '#FF5252', fontWeight: '700' },
  viewerBadge: { backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1, borderColor: GREEN, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, marginHorizontal: 8 },
  viewerText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 16 },
  sideActions: { position: 'absolute', left: 16, top: 200, alignItems: 'center' },
  sideBtn: { backgroundColor: '#fff', width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  heartIcon: { fontSize: 26 },
  shareIcon: { fontSize: 22 },
  sideCount: { color: '#fff', fontSize: 12, fontWeight: '700', marginTop: 4, textShadowColor: 'rgba(0,0,0,0.8)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  productCard: { position: 'absolute', bottom: 180, left: 16, right: 16, backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 16, flexDirection: 'row', alignItems: 'center', padding: 10 },
  productImg: { width: 64, height: 64, borderRadius: 10, marginRight: 10 },
  productInfo: { flex: 1 },
  productName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 4 },
  price: { fontSize: 18, fontWeight: '800', color: GREEN },
  originalPrice: { fontSize: 13, color: '#999', textDecorationLine: 'line-through' },
  unit: { fontSize: 12, color: '#999' },
  buyBtn: { backgroundColor: GREEN, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10 },
  buyText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  comments: { position: 'absolute', bottom: 290, left: 16, right: 80 },
  comment: { marginBottom: 4 },
  commentUser: { color: '#69F0AE', fontWeight: '700', fontSize: 13 },
  commentText: { color: '#fff', fontSize: 13, textShadowColor: 'rgba(0,0,0,0.8)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  inputRow: { position: 'absolute', bottom: 130, left: 16, right: 16, flexDirection: 'row', alignItems: 'center' },
  chatInput: { flex: 1, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 30, paddingHorizontal: 18, paddingVertical: 12, fontSize: 14 },
  sendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(76,175,80,0.7)', alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  sendIcon: { color: GREEN, fontSize: 18, fontWeight: '700' },
});
