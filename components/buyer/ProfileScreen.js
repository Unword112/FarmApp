import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import BuyerBottomNav from '../shared/BuyerBottomNav';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#4CAF50';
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

export default function ProfileScreen({ navigation, route }) {
  const { currentUser } = useUser();
  const [user, setUser] = useState(currentUser || route.params?.currentUser || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser?.id) fetchUser(currentUser.id);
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

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={GREEN} />
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity><Text style={styles.helpText}>Help</Text></TouchableOpacity>
        </View>

        {/* Toggle */}
        <View style={styles.toggleWrapper}>
          <View style={styles.toggleContainer}>
            <View style={styles.toggleSelected}>
              <Text style={styles.toggleSelectedText}>Buyer</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('SellerProfile', { currentUser: user })}>
              <Text style={styles.toggleUnselected}>Seller</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Image source={{ uri: user?.avatar_url || 'https://i.pravatar.cc/150?img=52' }} style={styles.avatar} />
          <Text style={styles.name}>{user?.full_name || 'John Jidee'}</Text>
          <Text style={styles.phone}>+91 98765 43210</Text>
          <TouchableOpacity style={styles.editBtn}>
            <EvilIcons name="pencil" size={24} color="white" />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Shipping Address */}
        <SectionCard icon={<Entypo name="address" size={24} color="#17cf26" />} title="Shipping Address">
          <Text style={styles.label}>Farm Name</Text>
          <Text style={styles.value}>John Jidee</Text>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>123 Rice Field Lane, Mae Rim District,{'\n'}Chiang Mai, 50180, Thailand</Text>
        </SectionCard>

        {/* Payment Info */}
        <SectionCard icon={<FontAwesome name="bank" size={24} color="#17cf26" />} title="Payment Info">
          <Text style={styles.label}>Bank Account</Text>
          <View style={styles.bankRow}>
            <AntDesign name="lock" size={24} color="black" />
            <Text style={styles.value}>HDFC Bank •••• 8921</Text>
          </View>
          <Text style={styles.label}>UPI ID</Text>
          <Text style={styles.value}>bapurao@okhdfcbank</Text>
          <TouchableOpacity style={styles.outlineBtn}>
            <Text style={styles.outlineBtnText}>Manage Payments</Text>
          </TouchableOpacity>
        </SectionCard>

        {/* Settings */}
        <TouchableOpacity style={[styles.card, styles.settingsRow]} onPress={() => navigation.navigate('BuyerSettings')}>
          <View style={styles.rowCenter}>
            <View style={styles.cardIconWrapper}><MaterialIcons name="settings" size={24} color="#17cf26" /></View>
            <Text style={styles.cardTitle}>Settings</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.logoutText}>Log Out  ↪</Text>
        </TouchableOpacity>

        <Text style={styles.version}>App Version 1.0.0</Text>
      </ScrollView>
      <BuyerBottomNav navigation={navigation} activeTab="Profile" currentUser={user} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 44, paddingBottom: 8 },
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
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, paddingHorizontal: 40, marginTop: 14 },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginVertical: 8, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  cardIcon: { fontSize: 22, marginRight: 8 },
  cardIconWrapper: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#e6faea', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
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
