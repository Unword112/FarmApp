import { useState, useEffect, useRef } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  TextInput, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1ECA5B';
const GRAY = '#888';

export default function ChatScreen({ route, navigation }) {
  const product = route?.params?.product || {
    name: 'ไม่ได้ระบุสินค้า',
    price: '0.00',
    price_unit: 'kg',
    image_url: 'https://via.placeholder.com/100?text=No+Image',
    farm_id: null,
  };

  const { currentUser } = useUser();
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const welcomeText = `สวัสดีค่ะ สนใจรับ ${product.name} สอบถามเพิ่มเติมได้เลยนะคะ`;
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState(route?.params?.conversationId || null);
  const [sellerInfo, setSellerInfo] = useState(route?.params?.sellerInfo || null);
  const scrollRef = useRef(null);

  useEffect(() => {
    // If conversationId passed directly (from inbox), skip initConversation
    if (route?.params?.conversationId) {
      setLoading(false);
      return;
    }
    if (currentUser?.id && product?.farm_id) {
      initConversation();
    } else {
      setLoading(false);
    }
  }, [currentUser, product]);

  useEffect(() => {
    if (!conversationId) return;
    fetchMessages();

    const channel = supabase
      .channel(`messages:${conversationId}:${Date.now()}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`,
      }, (payload) => {
        setMessages((prev) => {
          // ลบ temp message ของตัวเองที่ content ตรงกัน แล้วใส่ของจริงแทน
          const filtered = prev.filter(
            (m) => !(m.id?.startsWith('temp_') && m.sender_id === payload.new.sender_id && m.content === payload.new.content)
          );
          // ถ้ามีอยู่แล้ว (จาก fetchMessages) ไม่เพิ่มซ้ำ
          if (filtered.some((m) => m.id === payload.new.id)) return filtered;
          return [...filtered, payload.new];
        });
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [conversationId]);

  const initConversation = async () => {
    setLoading(true);
    try {
      // ดึงข้อมูล farm + seller
      const { data: farm, error: farmErr } = await supabase
        .from('farms')
        .select('seller_id, name')
        .eq('id', product.farm_id)
        .single();

      if (farmErr || !farm) throw new Error('ไม่พบข้อมูลฟาร์ม');

      const { data: seller } = await supabase
        .from('users')
        .select('full_name, avatar_url')
        .eq('id', farm.seller_id)
        .single();

      setSellerInfo({
        id: farm.seller_id,
        farmName: farm.name || 'ฟาร์ม',
        full_name: seller?.full_name || farm.name || 'เจ้าของฟาร์ม',
        avatar_url: seller?.avatar_url || null,
      });

      // หา/สร้าง conversation ด้วย upsert เพื่อป้องกัน duplicate key error
      const { data: conv, error: convErr } = await supabase
        .from('conversations')
        .upsert(
          { buyer_id: currentUser.id, seller_id: farm.seller_id, product_id: product.id },
          { onConflict: 'buyer_id,seller_id,product_id' },
        )
        .select('id')
        .single();

      if (convErr) throw new Error(`สร้างแชทไม่สำเร็จ: ${convErr.message}`);

      if (conv?.id) {
        // แสดง welcome message ทันที (local) เฉพาะถ้าเพิ่งสร้างใหม่
        setMessages([{
          id: 'welcome',
          sender_id: farm.seller_id,
          content: welcomeText,
          media_url: null,
          created_at: new Date().toISOString(),
        }]);
        setConversationId(conv.id);
      }
    } catch (err) {
      console.error('Error init conversation:', err);
      Alert.alert('เกิดข้อผิดพลาด', err.message || 'ไม่สามารถเปิดแชทได้');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('messages')
      .select('id, sender_id, content, media_url, created_at')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (!error && data) {
      // ถ้า DB มีข้อความจริงให้ใช้ DB, ถ้ายังว่างให้คง welcome ไว้
      if (data.length > 0) {
        setMessages(data);
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 100);
      }
    }
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('ขออภัย', 'เราต้องการสิทธิ์การเข้าถึงรูปภาพเพื่อส่งรูปในแชท');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: false,
        quality: 0.7,
      });

      if (result.canceled) return;

      if (!conversationId) {
        Alert.alert('เกิดข้อผิดพลาด', 'ยังไม่ได้เปิดแชท กรุณาลองใหม่');
        return;
      }

      setSending(true);
      const uri = result.assets[0].uri;
      const ext = (uri.split('.').pop() || 'jpg').toLowerCase();
      const mimeType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
      const fileName = `chat_${Date.now()}.${ext}`;

      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: 'base64',
      });

      const { error: uploadError } = await supabase.storage
        .from('post-media')
        .upload(`chat/${fileName}`, decode(base64), { contentType: mimeType, upsert: false });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('post-media')
        .getPublicUrl(`chat/${fileName}`);

      const { error: insertError } = await supabase.from('messages').insert({
        conversation_id: conversationId,
        sender_id: currentUser.id,
        content: '',
        media_url: urlData.publicUrl,
      });

      if (insertError) throw insertError;

    } catch (err) {
      console.error('Error sending image:', err);
      Alert.alert('เกิดข้อผิดพลาด', `ส่งรูปไม่สำเร็จ: ${err.message || err}`);
    } finally {
      setSending(false);
    }
  };

  const handleSend = async () => {
    const text = msg.trim();
    if (!text || !conversationId || sending) return;

    // optimistic UI — แสดงทันทีไม่รอ server
    const tempId = `temp_${Date.now()}`;
    const tempMsg = {
      id: tempId,
      sender_id: currentUser.id,
      content: text,
      media_url: null,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMsg]);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    setMsg('');

    try {
      const { error } = await supabase
        .from('messages')
        .insert({
          conversation_id: conversationId,
          sender_id: currentUser.id,
          content: text,
        });

      if (error) throw error;
      // Realtime จะส่งข้อความจริงมา แล้วลบ temp ออก
    } catch (err) {
      console.error('Error sending:', err);
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setMsg(text);
      Alert.alert('ส่งไม่สำเร็จ', err.message);
    }
  };

  const formatTime = (dateStr) =>
    new Date(dateStr).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });

  if (loading) {
    return (
      <View style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={GREEN} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>
            {sellerInfo?.farmName || sellerInfo?.full_name || 'เจ้าของฟาร์ม'}
          </Text>
          <Text style={styles.headerStatus}>ผู้ขาย</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Ionicons name="call" size={22} color={GREEN} />
        </TouchableOpacity>
      </View>

      {/* Product Card */}
      <View style={styles.productCard}>
        <Image source={{ uri: product.image_url }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productLabel}>สินค้าที่สนใจ</Text>
          <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
          <Text style={styles.productPrice}>
            {product.price}{' '}
            <Text style={{ fontSize: 12, color: GRAY }}>บาท/{product.price_unit}</Text>
          </Text>
        </View>
      </View>

      {/* Messages */}
      <ScrollView ref={scrollRef} style={styles.chatArea} showsVerticalScrollIndicator={false}>
        {messages.length === 0 ? (
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Ionicons name="chatbubbles-outline" size={48} color="#E5E7EB" />
            <Text style={{ color: GRAY, marginTop: 10 }}>เริ่มสนทนากับผู้ขายได้เลย</Text>
          </View>
        ) : (
          messages.map((m) => {
            const isSelf = m.sender_id === currentUser?.id;
            return (
              <View key={m.id}>
                <View style={[styles.messageRow, isSelf && styles.sentRow]}>
                  {!isSelf && (
                    <View style={styles.receiverAvatar}>
                      <Ionicons name="storefront" size={18} color={GREEN} />
                    </View>
                  )}
                  <View style={[styles.bubble, isSelf ? styles.sentBubble : styles.receivedBubble]}>
                    {m.media_url ? (
                      <Image source={{ uri: m.media_url }} style={styles.chatImage} />
                    ) : (
                      <Text style={[styles.bubbleText, isSelf && styles.sentText]}>{m.content}</Text>
                    )}
                  </View>
                </View>
                <View style={[styles.timeRow, isSelf && styles.sentTimeRow]}>
                  <Text style={styles.timeText}>{formatTime(m.created_at)}</Text>
                </View>
              </View>
            );
          })
        )}
        <View style={{ height: 10 }} />
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputArea}>
        <TouchableOpacity style={styles.attachBtn} onPress={pickImage} disabled={sending}>
          <Ionicons name="image-outline" size={26} color={GRAY} />
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="พิมพ์ข้อความที่นี่..."
          placeholderTextColor="#9CA3AF"
          value={msg}
          onChangeText={setMsg}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={[styles.sendBtn, (!msg.trim() || sending) && { opacity: 0.5 }]}
          onPress={handleSend}
          disabled={!msg.trim() || sending}
        >
          {sending ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Ionicons name="send" size={18} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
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
  chatImage: { width: 200, height: 150, borderRadius: 12 },
  timeRow: { flexDirection: 'row', marginBottom: 10 },
  sentTimeRow: { flexDirection: 'row-reverse', paddingRight: 4 },
  timeText: { fontSize: 11, color: GRAY },
  inputArea: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingBottom: Platform.OS === 'ios' ? 8 : 12, borderTopWidth: 1, borderTopColor: '#F3F4F6', backgroundColor: '#fff' },
  attachBtn: { marginRight: 10 },
  textInput: { flex: 1, backgroundColor: '#F9FAFB', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10 },
  sendBtn: { backgroundColor: GREEN, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
});
