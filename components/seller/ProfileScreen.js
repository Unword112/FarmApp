import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';
const BORDER = '#E0E0E0';

function SectionCard({ icon, title, children }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIconWrapper}>{icon}</View>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

export default function SellerProfileScreen({ navigation, route }) {
  const { currentUser, setCurrentUser } = useUser();
  const [user, setUser] = useState(currentUser || route.params?.currentUser || null);
  const [farm, setFarm] = useState(null);
  const [sellerProfile, setSellerProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    if (currentUser?.id) {
      fetchUser(currentUser.id);
      fetchFarm(currentUser.id);
      fetchSellerProfile(currentUser.id);
    }
  }, [currentUser]);

  const fetchUser = async (id) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    if (!error && data) setUser(data);
    setLoading(false);
  };

  const switchToBuyer = async () => {
    if (switching) return;
    setSwitching(true);
    const { error } = await supabase
      .from('users')
      .update({ active_role: 'buyer' })
      .eq('id', user.id);
    if (!error) {
      const updated = { ...currentUser, active_role: 'buyer' };
      setCurrentUser(updated);
      navigation.navigate('BuyerHome', { currentUser: updated });
    }
    setSwitching(false);
  };

  const fetchFarm = async (id) => {
    const { data, error } = await supabase
      .from('farms')
      .select('name, description, location, contact_phone')
      .eq('seller_id', id)
      .limit(1)
      .maybeSingle();
    if (!error && data) setFarm(data);
  };

  const fetchSellerProfile = async (id) => {
    const { data, error } = await supabase
      .from('seller_profiles')
      .select('bank_name, bank_account, language, farm_size, preferred_payment')
      .eq('user_id', id)
      .maybeSingle();
    if (!error && data) setSellerProfile(data);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={GREEN} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>โปรไฟล์ของฉัน</Text>
          <TouchableOpacity onPress={() => Alert.alert('ช่วยเหลือ', 'หากพบปัญหาการใช้งาน\nติดต่อได้ที่ support@farmapp.com\nหรือโทร 02-xxx-xxxx')}><Text style={styles.helpText}>ช่วยเหลือ</Text></TouchableOpacity>
        </View>

        {/* Toggle */}
        <View style={styles.toggleWrapper}>
          <View style={styles.toggleContainer}>
            <TouchableOpacity onPress={switchToBuyer} disabled={switching}>
              <Text style={styles.toggleUnselected}>{switching ? '...' : 'ผู้ซื้อ'}</Text>
            </TouchableOpacity>
            <View style={styles.toggleSelected}>
              <Text style={styles.toggleSelectedText}>เกษตรกร</Text>
            </View>
          </View>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Image source={{ uri: user?.avatar_url || 'https://i.pravatar.cc/150?img=52' }} style={styles.avatar} />
          <Text style={styles.name}>{user?.full_name || '-'}</Text>
          <Text style={styles.phone}>{user?.phone || '-'}</Text>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>เกษตรกรที่ยืนยันแล้ว ✓</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('เร็วๆ นี้', 'ฟีเจอร์แก้ไขโปรไฟล์กำลังพัฒนา')}>
            <EvilIcons name="pencil" size={24} color="white" />
            <Text style={styles.editBtnText}>แก้ไขโปรไฟล์</Text>
          </TouchableOpacity>
        </View>

        {/* Farm Details */}
        <SectionCard icon={<MaterialCommunityIcons name="bicycle-cargo" size={24} color="#1e95d4" />} title="ข้อมูลฟาร์ม">
          <Text style={styles.label}>ชื่อฟาร์ม</Text>
          <Text style={styles.value}>{farm?.name || '-'}</Text>
          <Text style={styles.label}>สถานที่</Text>
          <Text style={styles.value}>{farm?.location || '-'}</Text>
          <Text style={styles.label}>รายละเอียด</Text>
          <Text style={styles.value}>{farm?.description || '-'}</Text>
          <Text style={styles.label}>เบอร์ติดต่อฟาร์ม</Text>
          <Text style={styles.value}>{farm?.contact_phone || '-'}</Text>
          <Text style={styles.label}>ขนาดพื้นที่</Text>
          <Text style={styles.value}>{sellerProfile?.farm_size || '-'}</Text>
        </SectionCard>

        {/* Payment Info */}
        <SectionCard icon={<FontAwesome name="bank" size={24} color="#1e95d4" />} title="ข้อมูลการชำระเงิน">
          <Text style={styles.label}>บัญชีธนาคาร</Text>
          <View style={styles.bankRow}>
            <AntDesign name="lock" size={24} color="black" />
            <Text style={styles.value}>{sellerProfile?.bank_name && sellerProfile?.bank_account ? `${sellerProfile.bank_name} •••• ${sellerProfile.bank_account.slice(-4)}` : '-'}</Text>
          </View>
          <Text style={styles.label}>วิธีชำระเงิน</Text>
          <Text style={styles.value}>{sellerProfile?.preferred_payment || '-'}</Text>
          <TouchableOpacity style={styles.outlineBtn} onPress={() => Alert.alert('เร็วๆ นี้', 'ฟีเจอร์จัดการการชำระเงินกำลังพัฒนา')}>
            <Text style={styles.outlineBtnText}>จัดการการชำระเงิน</Text>
          </TouchableOpacity>
        </SectionCard>

        {/* Settings */}
        <TouchableOpacity style={[styles.card, styles.settingsRow]} onPress={() => navigation.navigate('SellerSettings')}>
          <View style={styles.rowCenter}>
            <View style={styles.cardIconWrapper}><MaterialIcons name="settings" size={24} color="#1e95d4" /></View>
            <Text style={styles.cardTitle}>ตั้งค่า</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.logoutText}>ออกจากระบบ  ↪</Text>
        </TouchableOpacity>

        <Text style={styles.version}>เวอร์ชัน 1.0.0</Text>
      </ScrollView>
      <SellerBottomNav activeTab="SellerProfile" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  helpText: { fontSize: 15, color: GREEN, fontWeight: '600' },
  toggleWrapper: { alignItems: 'center', marginVertical: 12 },
  toggleContainer: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 30, padding: 4, borderWidth: 1, borderColor: BORDER, width: 190 },
  toggleSelected: { backgroundColor: GREEN, borderRadius: 26, paddingVertical: 6, paddingHorizontal: 28 },
  toggleSelectedText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  toggleUnselected: { color: GRAY, paddingVertical: 6, paddingHorizontal: 24, fontSize: 14, fontWeight: '500' },
  avatarSection: { alignItems: 'center', marginVertical: 12 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#fff' },
  name: { fontSize: 20, fontWeight: 'bold', marginTop: 10, color: '#1A1A1A' },
  phone: { color: GRAY, fontSize: 14, marginTop: 4 },
  verifiedBadge: { backgroundColor: '#b1e4e7', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5, marginTop: 8, flexDirection: 'row', alignItems: 'center' },
  verifiedText: { color: GREEN, fontWeight: '600', fontSize: 13 },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, paddingHorizontal: 40, marginTop: 14 },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginVertical: 8, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  cardIconWrapper: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#e0f3fb', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  label: { fontSize: 12, color: GRAY, marginTop: 10 },
  value: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginTop: 2 },
  bankRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  outlineBtn: { borderWidth: 1.5, borderColor: GREEN, borderRadius: 30, paddingVertical: 10, alignItems: 'center', marginTop: 14 },
  outlineBtnText: { color: GREEN, fontWeight: '700', fontSize: 14 },
  settingsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  chevron: { fontSize: 24, color: GRAY },
  logoutBtn: { borderWidth: 1.5, borderColor: BORDER, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginVertical: 8, backgroundColor: '#fff' },
  logoutText: { color: '#E53935', fontWeight: '700', fontSize: 15 },
  version: { textAlign: 'center', color: GRAY, fontSize: 12, marginBottom: 16 },
});
