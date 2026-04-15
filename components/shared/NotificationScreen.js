import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#1ECA5B';
const GRAY = '#888';
const BG = '#F9FAFB';

const typeIcon = (type) => {
  switch (type) {
    case 'order_status': return { name: 'cube-outline', color: '#2563EB' };
    case 'message':      return { name: 'chatbubble-outline', color: GREEN };
    default:             return { name: 'notifications-outline', color: GRAY };
  }
};

const timeAgo = (dateStr) => {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 60000);
  if (diff < 1)    return 'เมื่อกี้';
  if (diff < 60)   return `${diff} นาทีที่แล้ว`;
  if (diff < 1440) return `${Math.floor(diff / 60)} ชม.ที่แล้ว`;
  return `${Math.floor(diff / 1440)} วันที่แล้ว`;
};

export default function NotificationScreen({ navigation }) {
  const { currentUser, notifications, unreadCount, markAllRead, markOneRead, refreshNotifications } = useUser();
  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshNotifications();
    setRefreshing(false);
  };

  const handlePress = async (notif) => {
    await markOneRead(notif.id);
    if (notif.type === 'order_status' && notif.reference_id) {
      navigation.navigate('OrderDetails', { orderId: notif.reference_id });
    } else if (notif.type === 'message' && notif.reference_id) {
      // reference_id = conversation_id — ดึงข้อมูลเพื่อนำทางไปหน้าแชทที่ถูกต้อง
      const { data: conv } = await supabase
        .from('conversations')
        .select(`
          id, buyer_id, seller_id,
          products(name, image_url, price, price_unit, farms!products_farm_id_fkey(name)),
          buyer:users!conversations_buyer_id_fkey(id, full_name, avatar_url),
          seller:users!conversations_seller_id_fkey(id, full_name, avatar_url)
        `)
        .eq('id', notif.reference_id)
        .single();

      if (conv) {
        const isBuyer = conv.buyer_id === currentUser?.id;
        if (isBuyer) {
          navigation.navigate('BuyerChat', {
            product: conv.products,
            conversationId: conv.id,
            sellerInfo: {
              ...conv.seller,
              farmName: conv.products?.farms?.name,
            },
          });
        } else {
          navigation.navigate('SellerChat', {
            conversationId: conv.id,
            buyerInfo: conv.buyer,
            product: conv.products,
          });
        }
      } else {
        navigation.navigate('Conversations');
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>การแจ้งเตือน</Text>
        {unreadCount > 0 ? (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAll}>อ่านทั้งหมด</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[GREEN]} />
        }
      >
        {notifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={60} color="#E5E7EB" />
            <Text style={styles.emptyText}>ยังไม่มีการแจ้งเตือน</Text>
          </View>
        ) : (
          notifications.map((notif) => {
            const icon = typeIcon(notif.type);
            return (
              <TouchableOpacity
                key={notif.id}
                style={[styles.item, !notif.is_read && styles.itemUnread]}
                onPress={() => handlePress(notif)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconBox, { backgroundColor: icon.color + '20' }]}>
                  <Ionicons name={icon.name} size={22} color={icon.color} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={[styles.itemTitle, !notif.is_read && styles.itemTitleUnread]}>
                    {notif.title}
                  </Text>
                  <Text style={styles.itemBody} numberOfLines={2}>{notif.body}</Text>
                  <Text style={styles.itemTime}>{timeAgo(notif.created_at)}</Text>
                </View>
                {!notif.is_read && <View style={styles.dot} />}
              </TouchableOpacity>
            );
          })
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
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
  markAll: { fontSize: 13, color: GREEN, fontWeight: '700' },
  scroll: { flex: 1 },
  emptyContainer: { alignItems: 'center', marginTop: 80 },
  emptyText: { color: GRAY, marginTop: 12, fontSize: 14 },
  item: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  itemUnread: { backgroundColor: '#F0FDF4' },
  iconBox: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  itemContent: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '600', color: '#4B5563', marginBottom: 3 },
  itemTitleUnread: { color: '#1A1A1A', fontWeight: '700' },
  itemBody: { fontSize: 13, color: GRAY, lineHeight: 18 },
  itemTime: { fontSize: 11, color: '#9CA3AF', marginTop: 4 },
  dot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: GREEN, marginLeft: 8, marginTop: 4,
  },
});
