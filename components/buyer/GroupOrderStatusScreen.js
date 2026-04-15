import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#1ECA5B'; 
const GRAY = '#888';
const BG = '#F9FAFB';

export default function GroupOrderStatusScreen({ route, navigation }) {
  const { total } = route?.params || { total: 0 };
  const orderNumber = `#GF-${Math.floor(1000 + Math.random() * 9000)}`;

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800, // ความเร็ว 0.8 วินาที
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start(); 
  }, [pulseAnim]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>สถานะการสั่งซื้อแบบกลุ่ม</Text>
      </View>

      <View style={styles.content}>
        
        <View style={styles.iconWrapper}>
          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                <Ionicons name="hourglass-outline" size={48} color="#fff" />
              </Animated.View>
            </View>
          </View>
        </View>

        <Text style={styles.title}>สั่งซื้อสำเร็จ!{'\n'}รอสมาชิกร่วมกลุ่ม</Text>
        <Text style={styles.subtitle}>
          ระบบได้บันทึกคำสั่งซื้อของคุณแล้ว และจะทำการหักเงินและจัดส่ง เมื่อมีเพื่อนบ้านเข้าร่วมกลุ่มครบตามจำนวนที่กำหนด
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>หมายเลขคำสั่งซื้อกลุ่ม</Text>
            <Text style={styles.infoValue}>{orderNumber}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ยอดที่ต้องชำระ (เมื่อกลุ่มเต็ม)</Text>
            <Text style={styles.infoValue}>{total ? total.toFixed(2) : '0.00'} ฿</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('BuyerHome')}>
          <Text style={styles.primaryBtnText}>กลับสู่หน้าหลัก</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('MyOrders')}>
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
  outerCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center' },
  innerCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#F59E0B', alignItems: 'center', justifyContent: 'center', shadowColor: '#F59E0B', shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },
  
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', textAlign: 'center', marginBottom: 12, lineHeight: 36 },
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