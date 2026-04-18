import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Fontisto from '@expo/vector-icons/Fontisto';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';
const RED = '#E53935';

export default function SellerSettingsScreen({ navigation }) {
  const [language, setLanguage] = useState('ภาษาไทย');

  const handleDeleteAccount = () => {
    Alert.alert('ลบบัญชีผู้ใช้', 'คุณแน่ใจหรือไม่ว่าต้องการลบบัญชี? การดำเนินการนี้ไม่สามารถย้อนกลับได้', [
      { text: 'ยกเลิก', style: 'cancel' },
      { text: 'ลบบัญชี', style: 'destructive', onPress: () => navigation.navigate('Login') },
    ]);
  };

  const menuItems = [
    { label: 'เกี่ยวกับแอป', key: 'About', onPress: () => Alert.alert('เกี่ยวกับแอป', 'FarmApp เวอร์ชัน 1.0.0\nแพลตฟอร์มเชื่อมต่อเกษตรกรและผู้บริโภค\nพัฒนาโดยทีม CPE') },
    { label: 'ส่งความคิดเห็น', key: 'Feedback', onPress: () => Alert.alert('ส่งความคิดเห็น', 'ขอบคุณที่ช่วยพัฒนาแอป\nส่งความคิดเห็นได้ที่\nfeedback@farmapp.com') },
    { label: 'นโยบายความเป็นส่วนตัว', key: 'Privacy', onPress: () => Alert.alert('นโยบายความเป็นส่วนตัว', 'เราให้ความสำคัญกับข้อมูลส่วนตัวของคุณ ข้อมูลจะถูกเก็บรักษาอย่างปลอดภัยและไม่เปิดเผยต่อบุคคลที่สาม') },
    { label: 'ลบบัญชีผู้ใช้', key: 'Delete', danger: true, onPress: handleDeleteAccount },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('SellerProfile')}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ตั้งค่า</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Language */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}><Fontisto name="world-o" size={24} color="#000000" /></View>
            <View>
              <Text style={styles.cardTitle}>ภาษา</Text>
              <Text style={styles.cardSub}>เลือกภาษาหลักของคุณ</Text>
            </View>
          </View>
          <View style={styles.langRow}>
            {['ภาษาไทย', 'English'].map((lang) => (
              <TouchableOpacity key={lang} style={[styles.langBtn, language === lang && styles.langBtnActive]} onPress={() => setLanguage(lang)}>
                <Text style={[styles.langText, language === lang && styles.langTextActive]}>{lang}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Change Farm Detail */}
        <TouchableOpacity style={styles.card} onPress={() => Alert.alert('เร็วๆ นี้', 'ฟีเจอร์แก้ไขข้อมูลฟาร์มกำลังพัฒนา')}>
          <View style={styles.cardRowFull}>
            <View style={styles.iconBox}><MaterialCommunityIcons name="bicycle-cargo" size={24} color="#1e95d4" /></View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>แก้ไขข้อมูลฟาร์ม</Text>
              <Text style={styles.cardSub}>จัดการรายละเอียดฟาร์ม</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Payment Info */}
        <TouchableOpacity style={styles.card} onPress={() => Alert.alert('เร็วๆ นี้', 'ฟีเจอร์ข้อมูลการชำระเงินกำลังพัฒนา')}>
          <View style={styles.cardRowFull}>
            <View style={styles.iconBox}><FontAwesome name="bank" size={24} color="#1e95d4" /></View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>ข้อมูลการชำระเงิน</Text>
              <Text style={styles.cardSub}>จัดการการชำระเงิน</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Menu items */}
        <View style={styles.menuCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={item.key} onPress={item.onPress}>
              <View style={[styles.menuItem, i < menuItems.length - 1 && styles.menuDivider]}>
                <Text style={[styles.menuText, item.danger && { color: RED }]}>{item.label}</Text>
                <Text style={styles.chevron}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={() => Alert.alert('บันทึกเรียบร้อย', 'การตั้งค่าของคุณได้รับการบันทึกแล้ว')}>
          <MaterialIcons name="save" size={24} color="#fff" />
          <Text style={styles.saveBtnText}>บันทึกการเปลี่ยนแปลง</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: BG, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000000' },
  scroll: { flex: 1, padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10, elevation: 1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  cardRowFull: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#e0f3fb', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  cardSub: { fontSize: 15, color: GRAY, marginTop: 2 },
  chevron: { fontSize: 22, color: GRAY },
  langRow: { flexDirection: 'row', gap: 10 },
  langBtn: { flex: 1, borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 10, paddingVertical: 12, alignItems: 'center', backgroundColor: BG },
  langBtnActive: { borderColor: GREEN, backgroundColor: '#b1e4e7' },
  langText: { fontSize: 15, fontWeight: '600', color: '#000000' },
  langTextActive: { color: '#000000' },
  menuCard: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', elevation: 1 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  menuDivider: { borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  menuText: { fontSize: 15, color: '#1A1A1A', fontWeight: '500' },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  saveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16 },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
