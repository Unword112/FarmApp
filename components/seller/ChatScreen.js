import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  TextInput, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1e95d4';
const GRAY = '#888';

export default function SellerChatScreen({ route, navigation }) {
  const { conversationId, buyerInfo: buyerInfoParam, product: productParam } = route?.params || {};
  const { currentUser } = useUser();
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [buyerInfo, setBuyerInfo] = useState(buyerInfoParam || null);
  const [product, setProduct] = useState(productParam || null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!conversationId) { setLoading(false); return; }
    fetchConvDetails();
    fetchMessages();

    const channel = supabase
      .channel(`seller-messages:${conversationId}:${Date.now()}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`,
      }, (payload) => {
        setMessages((prev) => {
          const filtered = prev.filter(
            (m) => !(m.id?.startsWith('temp_') && m.sender_id === payload.new.sender_id && m.content === payload.new.content)
          );
          if (filtered.some((m) => m.id === payload.new.id)) return filtered;
          return [...filtered, payload.new];
        });
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [conversationId]);

  const fetchConvDetails = async () => {
    if (buyerInfoParam && productParam) return;
    const { data } = await supabase
      .from('conversations')
      .select(`
        products(name, image_url, price, price_unit),
        buyer:users!conversations_buyer_id_fkey(id, full_name, avatar_url)
      `)
      .eq('id', conversationId)
      .single();
    if (data) {
      if (!buyerInfo) setBuyerInfo(data.buyer);
      if (!product) setProduct(data.products);
    }
  };

  const fetchMessages = async () => {
    const { data } = await supabase
      .from('messages')
      .select('id, sender_id, content, media_url, created_at')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });
    if (data) {
      setMessages(data);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 100);
    }
    setLoading(false);
  };

  const handleSend = async () => {
    const text = msg.trim();
    if (!text) return;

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
      const { error } = await supabase.from('messages').insert({
        conversation_id: conversationId,
        sender_id: currentUser.id,
        content: text,
      });
      if (error) throw error;
    } catch (err) {
      console.error('Error sending:', err);
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setMsg(text);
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
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>{buyerInfo?.full_name || 'ผู้ซื้อ'}</Text>
          <Text style={styles.headerStatus}>ผู้ซื้อ</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {product && (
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
      )}

      <ScrollView ref={scrollRef} style={styles.chatArea} showsVerticalScrollIndicator={false}>
        {messages.length === 0 ? (
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Ionicons name="chatbubbles-outline" size={48} color="#E5E7EB" />
            <Text style={{ color: GRAY, marginTop: 10 }}>ยังไม่มีข้อความ</Text>
          </View>
        ) : (
          messages.map((m) => {
            const isSelf = m.sender_id === currentUser?.id;
            return (
              <View key={m.id}>
                <View style={[styles.messageRow, isSelf && styles.sentRow]}>
                  {!isSelf && (
                    <View style={styles.receiverAvatar}>
                      <Ionicons name="person" size={18} color={GRAY} />
                    </View>
                  )}
                  <View style={[styles.bubble, isSelf ? styles.sentBubble : styles.receivedBubble]}>
                    <Text style={[styles.bubbleText, isSelf && styles.sentText]}>{m.content}</Text>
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

      <View style={styles.inputArea}>
        <TextInput
          style={styles.textInput}
          placeholder="พิมพ์ข้อความที่นี่..."
          placeholderTextColor="#9CA3AF"
          value={msg}
          onChangeText={setMsg}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !msg.trim() && { opacity: 0.5 }]}
          onPress={handleSend}
          disabled={!msg.trim()}
        >
          <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerName: { fontSize: 16, fontWeight: '700' },
  headerStatus: { fontSize: 12, color: GRAY },
  productCard: {
    flexDirection: 'row', alignItems: 'center',
    margin: 12, backgroundColor: '#F9FAFB',
    borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E5E7EB',
  },
  productImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  productInfo: { flex: 1 },
  productLabel: { fontSize: 12, color: GRAY },
  productName: { fontSize: 16, fontWeight: '700' },
  productPrice: { fontSize: 18, fontWeight: '800', color: GREEN },
  chatArea: { flex: 1, paddingHorizontal: 12 },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 4, marginTop: 10 },
  sentRow: { flexDirection: 'row-reverse' },
  receiverAvatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  bubble: { maxWidth: '75%', padding: 12, borderRadius: 18 },
  sentBubble: { backgroundColor: GREEN, borderBottomRightRadius: 4 },
  receivedBubble: { backgroundColor: '#F3F4F6', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 15, lineHeight: 21 },
  sentText: { color: '#fff' },
  timeRow: { flexDirection: 'row', marginBottom: 10 },
  sentTimeRow: { flexDirection: 'row-reverse', paddingRight: 4 },
  timeText: { fontSize: 11, color: GRAY },
  inputArea: {
    flexDirection: 'row', alignItems: 'center',
    padding: 12, paddingBottom: Platform.OS === 'ios' ? 8 : 12,
    borderTopWidth: 1, borderTopColor: '#F3F4F6', backgroundColor: '#fff',
  },
  textInput: {
    flex: 1, backgroundColor: '#F9FAFB',
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10,
  },
  sendBtn: {
    backgroundColor: GREEN, width: 40, height: 40,
    borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: 10,
  },
});
