import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import EvilIcons from '@expo/vector-icons/EvilIcons';

const GREEN = '#1e95d4';
const GRAY = '#888';

export default function SaleConfirmedScreen({ navigation, route }) {
  const { name, qty, price, imageUri, harvestDate } = route.params || {};

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Check Icon */}
        <View style={styles.outerCircle}>
          <View style={styles.innerCircle}>
            <Text style={styles.checkIcon}>✓</Text>
          </View>
        </View>

        <Text style={styles.title}>ลงประกาศแล้ว!</Text>
        <Text style={styles.subtitle}>สินค้าของคุณถูกลงทะเบียนใน{'\n'}Marketplace เรียบร้อยแล้ว</Text>

        {/* Details Card */}
        <View style={styles.detailCard}>
          <Text style={styles.detailSectionLabel}>สินค้าที่ลงประกาศ</Text>
          <View style={styles.itemRow}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.itemImg} />
            ) : (
              <View style={[styles.itemImg, styles.itemImgPlaceholder]}>
                <FontAwesome5 name="seedling" size={24} color={GREEN} />
              </View>
            )}
            <View>
              <Text style={styles.itemName}>{name || '-'}</Text>
              <Text style={styles.itemQty}>{qty ? `${qty} kg` : '-'}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.detailSectionLabel}>ราคา</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>฿{price || '0'}</Text>
            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>ต่อ kg</Text>
            </View>
          </View>

          {harvestDate ? (
            <>
              <View style={styles.divider} />
              <Text style={styles.detailSectionLabel}>วันเก็บเกี่ยว</Text>
              <View style={styles.dateRow}>
                <EvilIcons name="calendar" size={30} color={GREEN} />
                <Text style={styles.dateText}>{harvestDate}</Text>
              </View>
            </>
          ) : null}
        </View>

        {/* Buttons */}
        <TouchableOpacity style={styles.doneBtn} onPress={() => navigation.navigate('SellerHome')}>
          <Text style={styles.doneBtnText}>กลับหน้าหลัก  ✓</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.salesBtn} onPress={() => navigation.navigate('SellProduce')}>
          <Text style={styles.salesBtnText}>ลงประกาศอีกชิ้น</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  content: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 },
  outerCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#b1e4e7', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  innerCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  checkIcon: { fontSize: 44, color: '#fff', fontWeight: '800' },
  title: { fontSize: 28, fontWeight: '800', color: '#1A1A1A', marginBottom: 8 },
  subtitle: { fontSize: 15, color: GRAY, textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  detailCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, width: '100%', marginBottom: 20, borderWidth: 1, borderColor: '#E0E0E0', elevation: 1 },
  detailSectionLabel: { fontSize: 13, color: GRAY, marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  itemImg: { width: 64, height: 64, borderRadius: 10 },
  itemImgPlaceholder: { backgroundColor: '#b1e4e7', alignItems: 'center', justifyContent: 'center' },
  itemName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  itemQty: { fontSize: 14, color: GRAY, marginTop: 4 },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 12 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  price: { fontSize: 28, fontWeight: '800', color: GREEN },
  paidBadge: { backgroundColor: '#b1e4e7', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  paidText: { color: GREEN, fontWeight: '700', fontSize: 13 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dateText: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  doneBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  doneBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  salesBtn: { borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 30, paddingVertical: 16, width: '100%', alignItems: 'center' },
  salesBtnText: { color: GREEN, fontWeight: '700', fontSize: 16 },
});
