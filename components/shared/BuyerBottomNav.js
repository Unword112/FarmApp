import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const NAV_ITEMS = [
  { label: 'Home', iconName: 'home-outline', activeIcon: 'home', route: 'BuyerHome' },
  { label: 'Discussion', iconName: 'people-outline', activeIcon: 'people', route: 'Discussion' },
  { label: 'Marketplace', iconName: 'storefront-outline', activeIcon: 'storefront', route: 'Marketplaceket', isCenter: true },
  { label: 'Orders', iconName: 'cart-outline', activeIcon: 'cart', route: 'MyOrders' },
  { label: 'Profile', iconName: 'person-outline', activeIcon: 'person', route: 'BuyerProfile' },
];

export default function BuyerBottomNav({ navigation, activeTab, currentUser }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {NAV_ITEMS.map((item) => {
          if (item.isCenter) return <View key={item.label} style={{ width: 75 }} />;
          const isActive = activeTab === item.label;
          return (
            <TouchableOpacity key={item.label} style={styles.navItem} onPress={() => navigation.navigate(item.route, { currentUser })}>
              <Ionicons name={isActive ? item.activeIcon : item.iconName} size={24} color={isActive ? '#17cf26' : '#94a3b8'} />
              <Text style={[styles.navLabel, isActive && styles.activeLabel]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.marketBtn} onPress={() => navigation.navigate('Marketplace', { currentUser })} activeOpacity={0.8}>
        <View style={[styles.marketCircle, activeTab === 'Marketplace' && styles.marketCircleActive]}>
          <Ionicons name="storefront" size={30} color="#fff" />
        </View>
        <Text style={[styles.marketLabel, activeTab === 'Marketplace' && styles.activeLabel]}>Market</Text>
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
  marketBtn: { position: 'absolute', top: -30, alignItems: 'center', zIndex: 10 },
  marketCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#17cf26', justifyContent: 'center', alignItems: 'center', elevation: 8 },
  marketCircleActive: { backgroundColor: '#059669' },
  marketLabel: { fontSize: 11, fontWeight: '700', color: '#94a3b8', marginTop: 4 }
});