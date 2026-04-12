import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import EvilIcons from '@expo/vector-icons/EvilIcons';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function SaleConfirmedScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      <View style={styles.content}>
        {/* Check Icon */}
        <View style={styles.outerCircle}>
          <View style={styles.innerCircle}>
            <Text style={styles.checkIcon}>✓</Text>
          </View>
        </View>

        <Text style={styles.title}>Sale Confirmed!</Text>
        <Text style={styles.subtitle}>Your produce has been sold to{'\n'}FreshMarket Co.</Text>

        {/* Savings banner */}
        <View style={styles.savingsBanner}>
          <FontAwesome5 name="piggy-bank" size={24} color="#4CAF50" />
          <View>
            <Text style={styles.savingsAmount}>You saved $45.00</Text>
            <Text style={styles.savingsSub}>Compared to middleman fees</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailCard}>
          <Text style={styles.detailSectionLabel}>Item Sold</Text>
          <View style={styles.itemRow}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1518977676405-19f27a43e1b2?w=100' }} style={styles.itemImg} />
            <View>
              <Text style={styles.itemName}>Russet Potatoes</Text>
              <Text style={styles.itemQty}>200kg</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.detailSectionLabel}>Total Sale Price</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>$300.00</Text>
            <View style={styles.paidBadge}><Text style={styles.paidText}>Paid Online</Text></View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.detailSectionLabel}>Pickup Date</Text>
          <View style={styles.dateRow}>
            <EvilIcons name="calendar" size={30} color="#4CAF50" />
            <View>
              <Text style={styles.dateText}>Friday, Oct 24</Text>
              <Text style={styles.dateTime}>Morning (8:00 AM - 11:00 AM)</Text>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <TouchableOpacity style={styles.doneBtn} onPress={() => navigation.navigate('SellerHome')}>
          <Text style={styles.doneBtnText}>Done  ✓</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.salesBtn} onPress={() => navigation.navigate('DealManagement')}>
          <Text style={styles.salesBtnText}>View My Sales</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 60 },
  outerCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  innerCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  checkIcon: { fontSize: 44, color: '#fff', fontWeight: '800' },
  title: { fontSize: 28, fontWeight: '800', color: '#1A1A1A', marginBottom: 8 },
  subtitle: { fontSize: 15, color: GRAY, textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  savingsBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', borderRadius: 12, padding: 14, width: '100%', marginBottom: 20, gap: 12 },
  savingsIcon: { fontSize: 28 },
  savingsAmount: { fontSize: 16, fontWeight: '700', color: GREEN },
  savingsSub: { fontSize: 13, color: GRAY },
  detailCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, width: '100%', marginBottom: 20, borderWidth: 1, borderColor: '#E0E0E0', elevation: 1 },
  detailSectionLabel: { fontSize: 13, color: GRAY, marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  itemImg: { width: 64, height: 64, borderRadius: 10 },
  itemName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  itemQty: { fontSize: 14, color: GRAY, marginTop: 4 },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 12 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  price: { fontSize: 28, fontWeight: '800', color: GREEN },
  paidBadge: { backgroundColor: '#E8F5E9', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  paidText: { color: GREEN, fontWeight: '700', fontSize: 13 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  calIcon: { fontSize: 22 },
  dateText: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  dateTime: { fontSize: 13, color: GRAY, marginTop: 2 },
  doneBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  doneBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  salesBtn: { borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center' },
  salesBtnText: { color: GREEN, fontWeight: '700', fontSize: 16 },
});
