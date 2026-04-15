import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#1ECA5B'; // ปรับเป็นสีเขียว V-Fresh
const GRAY = '#888';
const BG = '#F9FAFB';

export default function OrderStatusScreen({ route, navigation }) {
  const { total, orderId } = route?.params || { total: 0, orderId: null };

  // แสดง UUID แบบย่อ 8 ตัวแรก หรือ fallback
  const orderNumber = orderId
    ? `#${orderId.substring(0, 8).toUpperCase()}`
    : `#FF-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>สถานะคำสั่งซื้อ</Text>
      </View>

      <View style={styles.content}>
        {/* Check icon */}
        <View style={styles.iconWrapper}>
          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Ionicons name="checkmark" size={48} color="#fff" />
            </View>
          </View>
        </View>

        <Text style={styles.title}>สั่งซื้อสำเร็จ!</Text>
        <Text style={styles.subtitle}>
          คำสั่งซื้อของคุณได้รับการยืนยันแล้ว {'\n'}ระบบกำลังแจ้งฟาร์มเพื่อเตรียมจัดส่งสินค้าให้คุณ
        </Text>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>หมายเลขคำสั่งซื้อ</Text>
            <Text style={styles.infoValue}>{orderNumber}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ยอดชำระสุทธิ</Text>
            <Text style={styles.infoValue}>{total ? total.toFixed(2) : '0.00'} ฿</Text>
          </View>
        </View>

        {/* Buttons */}
        <TouchableOpacity 
          style={styles.primaryBtn} 
          onPress={() => navigation.navigate('BuyerHome')}
        >
          <Text style={styles.primaryBtnText}>กลับสู่หน้าหลัก</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.secondaryBtn} 
          onPress={() => navigation.navigate('MyOrders')}
        >
          <Text style={styles.secondaryBtnText}>ดูรายการสั่งซื้อของฉัน</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', alignItems: 'center', backgroundColor: '#fff' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  
  iconWrapper: { marginBottom: 32 },
  outerCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#DCFCE7', alignItems: 'center', justifyContent: 'center' }, // สีเขียวอ่อนๆ
  innerCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', shadowColor: GREEN, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },
  
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', marginBottom: 12 },
  subtitle: { fontSize: 14, color: GRAY, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  
  infoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%', marginBottom: 32, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, alignItems: 'center' },
  infoLabel: { fontSize: 14, color: GRAY },
  infoValue: { fontSize: 16, fontWeight: '700', color: GREEN },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 4 },
  
  primaryBtn: { backgroundColor: GREEN, borderRadius: 16, paddingVertical: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  secondaryBtn: { borderWidth: 1.5, borderColor: '#E5E7EB', borderRadius: 16, paddingVertical: 16, width: '100%', alignItems: 'center' },
  secondaryBtnText: { fontSize: 16, fontWeight: '700', color: '#4B5563' },
});