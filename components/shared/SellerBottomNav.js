import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BORDER = '#E0E0E0';

const TABS = [
  { key: 'SellerHome', icon: '🏠', label: 'Home' },
  { key: 'LiveSetup', icon: '📡', label: 'Live' },
  { key: 'SellProduce', icon: '🤝', label: 'Sell' },
  { key: 'DealManagement', icon: '🧾', label: 'Deal' },
  { key: 'SellerProfile', icon: '👤', label: 'Profile' },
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
                <Text style={styles.iconActive}>{tab.icon}</Text>
              </View>
            ) : (
              <Text style={styles.icon}>{tab.icon}</Text>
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
  icon: { fontSize: 22 },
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
  iconActive: { fontSize: 24 },
  label: { fontSize: 11, color: GRAY, marginTop: 2 },
  labelActive: { color: GREEN, fontWeight: '600' },
});
