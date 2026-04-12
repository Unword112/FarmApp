import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BORDER = '#E0E0E0';

const NAV_ITEMS = [
  { label: 'SellerHome', iconName: 'home-outline', activeIcon: 'home', route: 'SellerHome' },
  { label: 'LiveSetup', iconName: 'radio-outline', activeIcon: 'radio', route: 'LiveSetup' },
  { label: 'SellProduce', iconName: 'pricetag-outline', activeIcon: 'pricetag', route: 'SellProduce', isCenter: true },
  { label: 'DealManagement', iconName: 'receipt-outline', activeIcon: 'receipt', route: 'DealManagement' },
  { label: 'SellerProfile', iconName: 'person-outline', activeIcon: 'person', route: 'SellerProfile' },
];

export default function SellerBottomNav({ activeTab, navigation }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {NAV_ITEMS.map((item) => {
          if (item.isCenter) return <View key={item.label} style={{ width: 75 }} />;
          const isActive = activeTab === item.label;
          return (
            <TouchableOpacity key={item.label} style={styles.navItem} onPress={() => navigation.navigate(item.route)}>
              <Ionicons name={isActive ? item.activeIcon : item.iconName} size={24} color={isActive ? '#17cf26' : '#94a3b8'} />
              <Text style={[styles.navLabel, isActive && styles.activeLabel]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.sellBtn} onPress={() => navigation.navigate('SellProduce')} activeOpacity={0.8}>
        <View style={[styles.marketCircle, activeTab === 'SellProduce' && styles.marketCircleActive]}>
          {/* แก้ตรงนี้ครับ จาก name="storefront" เป็น name="pricetag" */}
          <Ionicons name="pricetag" size={30} color="#fff" />
        </View>
        {/* ส่วนของ Text ถ้าอยากให้เปลี่ยนตามไอคอนก็แก้ตรงนี้ด้วยครับ */}
        <Text style={[styles.marketLabel, activeTab === 'SellProduce' && styles.activeLabel]}>Sell</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', bottom: 0, width: '100%', alignItems: 'center' },
  bar: { width: '100%', height: 70, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f1f5f9', elevation: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  navItem: { flex: 1, alignItems: 'center' },
  navLabel: { fontSize: 10, fontWeight: 'bold', color: '#94a3b8', marginTop: 4 },
  activeLabel: { color: '#17cf26', fontWeight: '700' },
  sellBtn: { position: 'absolute', top: -30, alignItems: 'center', zIndex: 10 },
  marketCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#17cf26', justifyContent: 'center', alignItems: 'center', elevation: 8 },
  marketCircleActive: { backgroundColor: '#059669' },
  marketLabel: { fontSize: 11, fontWeight: '700', color: '#94a3b8', marginTop: 4 }
});