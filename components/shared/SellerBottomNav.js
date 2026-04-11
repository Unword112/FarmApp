import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BORDER = '#E0E0E0';

const TABS = [
  { key: 'SellerHome', iconName: 'home-outline', activeIcon: 'home', label: 'Home' },
  { key: 'LiveSetup', iconName: 'radio-outline', activeIcon: 'radio', label: 'Live' },
  { key: 'SellProduce', iconName: 'pricetag-outline', activeIcon: 'pricetag', label: 'Sell' },
  { key: 'DealManagement', iconName: 'receipt-outline', activeIcon: 'receipt', label: 'Deal' },
  { key: 'SellerProfile', iconName: 'person-outline', activeIcon: 'person', label: 'Profile' },
];

export default function SellerBottomNav({ active, navigation }) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = active === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.item}
            onPress={() => navigation.navigate(tab.key)}
          >
            {isActive ? (
              <View style={styles.activeCircle}>
                <Ionicons name={tab.activeIcon} size={24} color="#fff" />
              </View>
            ) : (
              <Ionicons name={tab.iconName} size={24} color={GRAY} />
            )}
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: BORDER,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  activeCircle: {
    backgroundColor: GREEN,
    borderRadius: 28,
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    marginTop: -20,
  },
  label: { fontSize: 11, color: GRAY, marginTop: 2 },
  labelActive: { color: GREEN, fontWeight: '600' },
});
