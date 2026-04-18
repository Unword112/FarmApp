import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Image, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1ECA5B';
const GRAY = '#888';
const BG = '#F9FAFB';

const timeAgo = (dateStr) => {
  if (!dateStr) return '';
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 60000);
  if (diff < 1)    return 'เมื่อกี้';
  if (diff < 60)   return `${diff} น.`;
  if (diff < 1440) return `${Math.floor(diff / 60)} ชม.`;
  return `${Math.floor(diff / 1440)} วัน`;
};

export default function ConversationsScreen({ navigation }) {
  const { currentUser } = useUser();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchConversations = useCallback(async () => {
    if (!currentUser?.id) return;
    try {
      const { data, error } = await supabase
        .from('conversations')
        .select(`
          id,
          buyer_id,
          seller_id,
          product_id,
          products(name, image_url, price, price_unit, farms!products_farm_id_fkey(name)),
          buyer:users!conversations_buyer_id_fkey(id, full_name, avatar_url),
          seller:users!conversations_seller_id_fkey(id, full_name, avatar_url),
          messages(id, content, created_at, sender_id)
        `)
        .or(`buyer_id.eq.${currentUser.id},seller_id.eq.${currentUser.id}`);

      if (error) throw error;

      if (data) {
        const convs = data.map((c) => {
          const msgs = [...(c.messages || [])].sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at),
          );
          const lastMsg = msgs[0] || null;
          const otherUser =
            c.buyer_id === currentUser.id ? c.seller : c.buyer;
          return {
            id: c.id,
            buyerId: c.buyer_id,
            sellerId: c.seller_id,
            otherUser: otherUser || { full_name: 'ผู้ใช้', avatar_url: null },
            product: c.products,
            farmName: c.products?.farms?.name || null,
            lastMsg,
          };
        }).sort((a, b) => {
          const aTime = a.lastMsg?.created_at || '';
          const bTime = b.lastMsg?.created_at || '';
          return new Date(bTime) - new Date(aTime);
        });
        setConversations(convs);
      }
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchConversations();
  };

  const openChat = (conv) => {
    const isBuyer = conv.buyerId === currentUser.id;
    if (isBuyer) {
      navigation.navigate('BuyerChat', {
        product: conv.product || { name: 'สินค้า', farm_id: conv.sellerId },
        conversationId: conv.id,
        sellerInfo: { ...conv.otherUser, farmName: conv.farmName },
      });
    } else {
      navigation.navigate('SellerChat', {
        conversationId: conv.id,
        buyerInfo: conv.otherUser,
        product: conv.product,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ข้อความ</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={GREEN} />
        </View>
      ) : conversations.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="chatbubbles-outline" size={60} color="#E5E7EB" />
          <Text style={styles.emptyText}>ยังไม่มีการสนทนา</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[GREEN]} />
          }
        >
          {conversations.map((conv) => (
            <TouchableOpacity
              key={conv.id}
              style={styles.convRow}
              activeOpacity={0.7}
              onPress={() => openChat(conv)}
            >
              {conv.otherUser?.avatar_url ? (
                <Image source={{ uri: conv.otherUser.avatar_url }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarFallback]}>
                  <Ionicons name="person" size={24} color={GRAY} />
                </View>
              )}

              <View style={styles.convInfo}>
                <View style={styles.convTopRow}>
                  <Text style={styles.convName} numberOfLines={1}>
                    {conv.buyerId === currentUser.id
                      ? (conv.farmName || conv.otherUser?.full_name || 'ฟาร์ม')
                      : (conv.otherUser?.full_name || 'ผู้ซื้อ')}
                  </Text>
                  <Text style={styles.convTime}>{timeAgo(conv.lastMsg?.created_at)}</Text>
                </View>
                {conv.product && (
                  <Text style={styles.convProduct} numberOfLines={1}>
                    {conv.product.name}
                  </Text>
                )}
                <Text style={styles.convLastMsg} numberOfLines={1}>
                  {conv.lastMsg
                    ? (conv.lastMsg.sender_id === currentUser.id ? 'คุณ: ' : '') + conv.lastMsg.content
                    : 'ยังไม่มีข้อความ'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingBottom: 14,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: GRAY, marginTop: 12, fontSize: 14 },
  convRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  avatar: { width: 52, height: 52, borderRadius: 26, marginRight: 14 },
  avatarFallback: { backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  convInfo: { flex: 1 },
  convTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  convName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', flex: 1, marginRight: 8 },
  convTime: { fontSize: 11, color: GRAY },
  convProduct: { fontSize: 11, color: GREEN, fontWeight: '600', marginBottom: 2 },
  convLastMsg: { fontSize: 13, color: GRAY },
});
