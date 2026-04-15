import React, { useState } from 'react';
import { 
  View, Text, Image, TouchableOpacity, ScrollView, 
  TextInput, StyleSheet, KeyboardAvoidingView, Platform, Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import * as ImagePicker from 'expo-image-picker'; // 1. เพิ่มการ Import ImagePicker

const GREEN = '#1ECA5B'; 
const GRAY = '#888';

export default function ChatScreen({ route, navigation }) {
  const product = route?.params?.product || {
    name: 'ไม่ได้ระบุสินค้า',
    price: '0.00',
    price_unit: 'kg',
    image_url: 'https://via.placeholder.com/100?text=No+Image',
    farm_id: 'ไม่ระบุฟาร์ม'
  };

  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sent: false, 
      text: `สวัสดีค่ะ สนใจรับ ${product.name} สอบถามเพิ่มเติมได้เลยนะคะ`, 
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) 
    }
  ]);

  // 2. ฟังก์ชันขอสิทธิ์และเลือกรูปภาพ
  const pickImage = async () => {
    // ขอสิทธิ์เข้าถึงคลังรูปภาพ
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('ขออภัย', 'เราต้องการสิทธิ์การเข้าถึงรูปภาพเพื่อส่งรูปในแชท');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const imageMessage = {
        id: Date.now(),
        sent: true,
        text: '', 
        media_url: result.assets[0].uri, // เก็บ URI รูปภาพไว้แสดงผล 
        time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, imageMessage]);
    }
  };

  const handleSend = () => {
    if (msg.trim().length === 0) return;
    const newMessage = {
      id: Date.now(),
      sent: true,
      text: msg,
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setMsg('');
  };

  return (
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Marketplace')}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>ผู้ขายฟาร์ม {product.farm_id.substring(0,6)}...</Text>
          <Text style={styles.headerStatus}>กำลังออนไลน์</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Ionicons name="call" size={22} color={GREEN} />
        </TouchableOpacity>
      </View>

      {/* Product Interest Card */}
      <View style={styles.productCard}>
        <Image source={{ uri: product.image_url }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productLabel}>สินค้าที่สนใจ</Text>
          <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
          <Text style={styles.productPrice}>{product.price} <Text style={{fontSize:12, color:GRAY}}>บาท/{product.price_unit}</Text></Text>
        </View>
      </View>

      <ScrollView style={styles.chatArea} showsVerticalScrollIndicator={false}>
        {messages.map((m) => (
          <View key={m.id}>
            <View style={[styles.messageRow, m.sent && styles.sentRow]}>
              {!m.sent && <View style={styles.receiverAvatar}><Ionicons name="storefront" size={18} color={GREEN} /></View>}
              <View style={[styles.bubble, m.sent ? styles.sentBubble : styles.receivedBubble]}>
                {/* ถ้ามี media_url ให้แสดงรูปภาพ */}
                {m.media_url ? (
                  <Image source={{ uri: m.media_url }} style={styles.chatImage} />
                ) : (
                  <Text style={[styles.bubbleText, m.sent && styles.sentText]}>{m.text}</Text>
                )}
              </View>
            </View>
            <View style={[styles.timeRow, m.sent && styles.sentTimeRow]}>
              <Text style={styles.timeText}>{m.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputArea}>
        {/* 3. เรียกใช้ฟังก์ชัน pickImage เมื่อกดไอคอนรูป */}
        <TouchableOpacity style={styles.attachBtn} onPress={pickImage}>
          <Ionicons name="image-outline" size={26} color={GRAY} />
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="พิมพ์ข้อความที่นี่..."
          value={msg}
          onChangeText={setMsg}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
           <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 50, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerName: { fontSize: 16, fontWeight: '700' },
  headerStatus: { fontSize: 12, color: GREEN },
  callBtn: { padding: 8 },
  productCard: { flexDirection: 'row', alignItems: 'center', margin: 12, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  productImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  productInfo: { flex: 1 },
  productLabel: { fontSize: 12, color: GRAY },
  productName: { fontSize: 16, fontWeight: '700' },
  productPrice: { fontSize: 18, fontWeight: '800', color: GREEN },
  chatArea: { flex: 1, paddingHorizontal: 12 },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 4, marginTop: 10 },
  sentRow: { flexDirection: 'row-reverse' },
  receiverAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  bubble: { maxWidth: '75%', padding: 12, borderRadius: 18 },
  sentBubble: { backgroundColor: GREEN, borderBottomRightRadius: 4 },
  receivedBubble: { backgroundColor: '#F3F4F6', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 15, lineHeight: 21 },
  sentText: { color: '#fff' },
  chatImage: { width: 200, height: 150, borderRadius: 12 }, // Style สำหรับรูปภาพในแชท
  timeRow: { flexDirection: 'row', marginBottom: 10 },
  sentTimeRow: { flexDirection: 'row-reverse', paddingRight: 4 },
  timeText: { fontSize: 11, color: GRAY },
  inputArea: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  attachBtn: { marginRight: 10 },
  textInput: { flex: 1, backgroundColor: '#F9FAFB', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10 },
  sendBtn: { backgroundColor: GREEN, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
});