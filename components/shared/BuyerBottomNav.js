import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const NAV_ITEMS = [
  { label: 'BuyerHome',    iconName: 'home-outline',       activeIcon: 'home',       route: 'HomeBuyer' },
  { label: 'Social',  iconName: 'people-outline',     activeIcon: 'people',     route: 'FeedCommunity' },
  { label: 'Marketplace',  iconName: 'storefront-outline', activeIcon: 'storefront', route: 'Market', isCenter: true },
  { label: 'MyOrders',  iconName: 'cart-outline',       activeIcon: 'cart',       route: 'Orders' },
  { label: 'BuyerProfile', iconName: 'person-outline',     activeIcon: 'person',     route: 'ProfileBuyer' },
];

export default function BuyerBottomNav({ activeTab, navigation }) {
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

      <TouchableOpacity style={styles.marketBtn} onPress={() => navigation.navigate('Market')} activeOpacity={0.8}>
        <View style={[styles.marketCircle, activeTab === 'Market' && styles.marketCircleActive]}>
          <Ionicons name="storefront" size={30} color="#fff" />
        </View>
        <Text style={[styles.marketLabel, activeTab === 'Market' && styles.activeLabel]}>Market</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', bottom: 0, width: '100%', alignItems: 'center' },
  bar: { width: '100%', height: 70, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f1f5f9', elevation: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  navItem: { flex: 1, alignItems: 'center' },
  navLabel: { fontSize: 10, fontWeight: '600', color: '#94a3b8', marginTop: 4 },
  activeLabel: { color: '#17cf26', fontWeight: '700' },
  marketBtn: { position: 'absolute', top: -30, alignItems: 'center', zIndex: 10 },
  marketCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#17cf26', justifyContent: 'center', alignItems: 'center', elevation: 8 },
  marketCircleActive: { backgroundColor: '#059669' },
  marketLabel: { fontSize: 11, fontWeight: '700', color: '#94a3b8', marginTop: 4 }
});
