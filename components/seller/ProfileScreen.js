import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import SellerBottomNav from '../shared/SellerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';
const BORDER = '#E0E0E0';

function SectionCard({ icon, title, children }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

export default function SellerProfileScreen({ navigate }) {
  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity><Text style={styles.helpText}>Help</Text></TouchableOpacity>
        </View>

        {/* Toggle */}
        <View style={styles.toggleWrapper}>
          <View style={styles.toggleContainer}>
            <TouchableOpacity onPress={() => navigate('BuyerProfile')}>
              <Text style={styles.toggleUnselected}>Buyer</Text>
            </TouchableOpacity>
            <View style={styles.toggleSelected}>
              <Text style={styles.toggleSelectedText}>Seller</Text>
            </View>
          </View>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=52' }} style={styles.avatar} />
          <Text style={styles.name}>John Jidee</Text>
          <Text style={styles.phone}>+91 98765 43210</Text>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>Verified Farmer ✓</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit Profile  ✏️</Text>
          </TouchableOpacity>
        </View>

        {/* Farm Details */}
        <SectionCard icon="🚜" title="Farm Details">
          <Text style={styles.label}>Farm Name</Text>
          <Text style={styles.value}>John Chawrai</Text>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>123 Rice Field Lane, Mae Rim District,{'\n'}Chiang Mai, 50180, Thailand</Text>
          <Text style={styles.label}>Land Size</Text>
          <Text style={styles.value}>12 Acres</Text>
        </SectionCard>

        {/* Payment Info */}
        <SectionCard icon="🏦" title="Payment Info">
          <Text style={styles.label}>Bank Account</Text>
          <Text style={styles.value}>🔒  HDFC Bank •••• 8921</Text>
          <Text style={styles.label}>UPI ID</Text>
          <Text style={styles.value}>bapurao@okhdfcbank</Text>
          <TouchableOpacity style={styles.outlineBtn}>
            <Text style={styles.outlineBtnText}>Manage Payments</Text>
          </TouchableOpacity>
        </SectionCard>

        {/* Settings */}
        <TouchableOpacity style={[styles.card, styles.settingsRow]} onPress={() => navigate('SellerSettings')}>
          <View style={styles.rowCenter}>
            <Text style={styles.cardIcon}>⚙️</Text>
            <Text style={styles.cardTitle}>Settings</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigate('Login')}>
          <Text style={styles.logoutText}>Log Out  ↪</Text>
        </TouchableOpacity>
      </ScrollView>
      <SellerBottomNav active="SellerProfile" navigate={navigate} />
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
  verifiedBadge: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5, marginTop: 8, flexDirection: 'row', alignItems: 'center' },
  verifiedText: { color: GREEN, fontWeight: '600', fontSize: 13 },
  editBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, paddingHorizontal: 60, marginTop: 14 },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginVertical: 8, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  cardIcon: { fontSize: 22, marginRight: 8 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  label: { fontSize: 12, color: GRAY, marginTop: 10 },
  value: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginTop: 2 },
  outlineBtn: { borderWidth: 1.5, borderColor: GREEN, borderRadius: 30, paddingVertical: 10, alignItems: 'center', marginTop: 14 },
  outlineBtnText: { color: GREEN, fontWeight: '700', fontSize: 14 },
  settingsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  chevron: { fontSize: 24, color: GRAY },
  logoutBtn: { borderWidth: 1.5, borderColor: BORDER, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginVertical: 8, backgroundColor: '#fff' },
  logoutText: { color: '#E53935', fontWeight: '700', fontSize: 15 },
});
