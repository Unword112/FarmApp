import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const DARK_GREEN = '#1B5E20';
const GRAY = '#888';

const messages = [
  { id: 1, sent: true, text: 'สวัสดีครับ มันฝรั่ง 100 กิโล ลดราคาได้อีกนิดไหมครับ? ผมจะรับไปขายต่อที่ตลาดครับ', time: '10:30 น.' },
  {
    id: 2, sent: false,
    text: 'สวัสดีค่ะ ถ้าคุณสมชายรับครบ 100 กิโล ลดให้เหลือกิโลละ 23 บาท รวมเป็น 2,300 บาท สนใจไหมคะ?',
    offer: { product: 'กะหล่ำปลี 100 กก.', price: '2,300', label: 'ราคาร้านเสนอ' },
    time: '10:32 น.', read: true,
  },
  { id: 3, sent: true, text: 'ตกลงครับ', time: '10:35 น.' },
];

export default function ChatScreen({ navigation }) {
  const [msg, setMsg] = useState('');

  return (
    <View style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Social')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>คุณสมชาย (ผู้ซื้อ)</Text>
          <Text style={styles.headerStatus}>กำลังออนไลน์</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Text style={{ fontSize: 22 }}>📞</Text>
        </TouchableOpacity>
      </View>

      {/* Product Interest Card */}
      <View style={styles.productCard}>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=100' }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productLabel}>สินค้าที่สนใจ</Text>
          <Text style={styles.productName}>กะหล่ำปลี 100 กก.</Text>
          <View style={styles.priceRow}>
            <Text style={styles.productPrice}>3,050</Text>
            <View style={styles.priceBadge}><Text style={styles.priceBadgeText}>ราคาเสนอ</Text></View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.chatArea} showsVerticalScrollIndicator={false}>
        {/* Date label */}
        <View style={styles.dateLabelRow}>
          <Text style={styles.dateLabel}>วันนี้</Text>
        </View>

        {messages.map((m) => (
          <View key={m.id}>
            <View style={[styles.messageRow, m.sent && styles.sentRow]}>
              {!m.sent && (
                <View style={styles.receiverAvatar}>
                  <Text style={{ fontSize: 16 }}>🚜</Text>
                </View>
              )}
              <View style={[styles.bubble, m.sent ? styles.sentBubble : styles.receivedBubble]}>
                <Text style={[styles.bubbleText, m.sent && styles.sentText]}>{m.text}</Text>
                {m.offer && (
                  <View style={styles.offerCard}>
                    <Text style={styles.offerLabel}>{m.offer.label === 'ราคาร้านเสนอ' ? 'เสนอราคาพิเศษ' : ''}</Text>
                    <View style={styles.offerRow}>
                      <View>
                        <Text style={styles.offerProduct}>{m.offer.product}</Text>
                        <View style={styles.offerPriceRow}>
                          <Text style={styles.offerPrice}>{m.offer.price}</Text>
                          <View style={styles.offerBadge}><Text style={styles.offerBadgeText}>{m.offer.label}</Text></View>
                        </View>
                      </View>
                      <TouchableOpacity style={styles.acceptBtn}><Text style={styles.acceptText}>รับ</Text></TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
              {m.sent && <View style={styles.senderAvatar} />}
            </View>
            <View style={[styles.timeRow, m.sent && styles.sentTimeRow]}>
              {m.read && <Text style={styles.readLabel}>อ่านแล้ว </Text>}
              <Text style={styles.timeText}>{m.time}</Text>
            </View>
          </View>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Input */}
      <View style={styles.inputArea}>
        <TouchableOpacity style={styles.attachBtn}><Text style={{ fontSize: 22 }}>🖼</Text></TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="พิมพ์ข้อความที่นี่..."
          placeholderTextColor={GRAY}
          value={msg}
          onChangeText={setMsg}
        />
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendText}>ส่ง</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  back: { fontSize: 24, marginRight: 10 },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerName: { fontSize: 16, fontWeight: '700', color: DARK_GREEN },
  headerStatus: { fontSize: 12, color: '#66BB6A' },
  callBtn: { padding: 8 },
  productCard: { flexDirection: 'row', alignItems: 'center', margin: 12, backgroundColor: '#F5F5F5', borderRadius: 12, padding: 12 },
  productImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  productInfo: { flex: 1 },
  productLabel: { fontSize: 12, color: GRAY },
  productName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  productPrice: { fontSize: 18, fontWeight: '800', color: '#1A1A1A' },
  priceBadge: { backgroundColor: '#E8F5E9', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3 },
  priceBadgeText: { color: GREEN, fontSize: 12, fontWeight: '600' },
  chatArea: { flex: 1, paddingHorizontal: 12 },
  dateLabelRow: { alignItems: 'center', marginVertical: 12 },
  dateLabel: { backgroundColor: '#EEEEEE', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 4, fontSize: 12, color: GRAY },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 4 },
  sentRow: { flexDirection: 'row-reverse' },
  receiverAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  senderAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E0E0E0', marginLeft: 8 },
  bubble: { maxWidth: '75%', padding: 12, borderRadius: 18 },
  sentBubble: { backgroundColor: GREEN, borderBottomRightRadius: 4 },
  receivedBubble: { backgroundColor: '#F5F5F5', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 15, color: '#1A1A1A', lineHeight: 21 },
  sentText: { color: '#fff' },
  offerCard: { backgroundColor: '#fff', borderRadius: 10, padding: 10, marginTop: 8 },
  offerLabel: { fontSize: 11, color: GRAY, marginBottom: 6 },
  offerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  offerProduct: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  offerPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  offerPrice: { fontSize: 18, fontWeight: '800', color: '#1A1A1A' },
  offerBadge: { backgroundColor: '#E8F5E9', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  offerBadgeText: { color: GREEN, fontSize: 11, fontWeight: '600' },
  acceptBtn: { backgroundColor: GREEN, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  acceptText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  timeRow: { flexDirection: 'row', paddingLeft: 52, marginBottom: 12 },
  sentTimeRow: { flexDirection: 'row-reverse', paddingLeft: 0, paddingRight: 52 },
  readLabel: { fontSize: 11, color: GRAY },
  timeText: { fontSize: 11, color: GRAY },
  inputArea: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#fff' },
  attachBtn: { marginRight: 8 },
  textInput: { flex: 1, backgroundColor: '#F5F5F5', borderRadius: 30, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15 },
  sendBtn: { backgroundColor: GREEN, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10, marginLeft: 8 },
  sendText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
