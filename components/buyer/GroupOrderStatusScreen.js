import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function GroupOrderStatusScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Group Order Status</Text>
      </View>

      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>⏳</Text>
          </View>
        </View>

        <Text style={styles.title}>Group Order{'\n'}Waiting Amount.</Text>
        <Text style={styles.subtitle}>
          Your farm-fresh order has been placed successfully and is being prepared for delivery.
        </Text>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Group Order Number</Text>
            <Text style={styles.infoValue}>#GF-1815</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Total Amount</Text>
            <Text style={styles.infoValue}>840.00</Text>
          </View>
        </View>

        {/* Buttons */}
        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('BuyerHome')}>
          <Text style={styles.primaryBtnText}>Back to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('MyOrders')}>
          <Text style={styles.secondaryBtnText}>View My Orders</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { paddingTop: 44, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#E0E0E0', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: GREEN },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, backgroundColor: BG },
  iconWrapper: { marginBottom: 32 },
  iconCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 56 },
  title: { fontSize: 28, fontWeight: '800', color: '#333', textAlign: 'center', marginBottom: 16, lineHeight: 36 },
  subtitle: { fontSize: 15, color: GRAY, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  infoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%', marginBottom: 32, elevation: 2 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  infoLabel: { fontSize: 14, color: GRAY },
  infoValue: { fontSize: 16, fontWeight: '700', color: GREEN },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  primaryBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secondaryBtn: { borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center' },
  secondaryBtnText: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
});
