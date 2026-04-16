import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#1e95d4';

const NAV_ITEMS = [
  { label: 'หน้าหลัก', iconName: 'home-outline',    activeIcon: 'home',    route: 'SellerHome' },
  { label: 'ไลฟ์',     iconName: 'radio-outline',   activeIcon: 'radio',   route: 'LiveSetup' },
  null, // center placeholder
  { label: 'ออเดอร์',  iconName: 'receipt-outline', activeIcon: 'receipt', route: 'DealManagement' },
  { label: 'โปรไฟล์', iconName: 'person-outline',  activeIcon: 'person',  route: 'SellerProfile' },
];

export default function SellerBottomNav({ activeTab, navigation }) {
  const [open, setOpen] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    const toValue = open ? 0 : 1;
    Animated.spring(anim, {
      toValue,
      useNativeDriver: true,
      tension: 60,
      friction: 7,
    }).start();
    setOpen(!open);
  };

  const close = () => {
    Animated.spring(anim, { toValue: 0, useNativeDriver: true, tension: 60, friction: 7 }).start();
    setOpen(false);
  };

  const navigate = (route) => {
    close();
    navigation.navigate(route);
  };

  // ปุ่มซ้าย: เลื่อนซ้าย + ขึ้น
  const leftX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -70] });
  const leftY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -80] });
  // ปุ่มขวา: เลื่อนขวา + ขึ้น
  const rightX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 70] });
  const rightY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -80] });

  const subOpacity = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.6, 1] });
  const subScale  = anim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  const overlayOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

return (
    <View style={styles.wrapper} pointerEvents="box-none">

      {/* overlay ปิดเมื่อกดนอก */}
      {open && (
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]} pointerEvents="auto">
          <Pressable style={{ flex: 1 }} onPress={close} />
        </Animated.View>
      )}

      <View style={styles.bar}>
        {NAV_ITEMS.map((item) => {
          if (!item) return <View key="center" style={{ width: 75 }} />;
          const isActive = activeTab === item.route;
          return (
            <TouchableOpacity key={item.label} style={styles.navItem} onPress={() => navigation.navigate(item.route)}>
              <Ionicons name={isActive ? item.activeIcon : item.iconName} size={24} color={isActive ? GREEN : '#94a3b8'} />
              <Text style={[styles.navLabel, isActive && styles.activeLabel]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ปุ่มซ้าย — ลงขายสินค้า */}
      <Animated.View style={[
        styles.subBtnWrapper,
        { opacity: subOpacity, transform: [{ translateX: leftX }, { translateY: leftY }, { scale: subScale }] },
      ]}>
        <TouchableOpacity style={[styles.subBtn, { backgroundColor: GREEN }]} onPress={() => navigate('SellProduce')}>
          <Ionicons name="add-circle-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.subLabel}>ลงขาย</Text>
      </Animated.View>

      {/* ปุ่มขวา — จัดการสินค้า */}
      <Animated.View style={[
        styles.subBtnWrapper,
        { opacity: subOpacity, transform: [{ translateX: rightX }, { translateY: rightY }, { scale: subScale }] },
      ]}>
        <TouchableOpacity style={[styles.subBtn, { backgroundColor: '#EF4444' }]} onPress={() => navigate('ManageProducts')}>
          <Ionicons name="list-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.subLabel}>จัดการ</Text>
      </Animated.View>

      {/* ปุ่มกลาง */}
      <TouchableOpacity style={styles.sellBtn} onPress={toggle} activeOpacity={0.85}>
        <Animated.View style={[
          styles.marketCircle,
          (activeTab === 'SellProduce' || activeTab === 'ManageProducts') && styles.marketCircleActive,
        ]}>
          <Ionicons name="pricetag" size={28} color="#fff" />
        </Animated.View>
        <Text style={[styles.marketLabel, (activeTab === 'SellProduce' || activeTab === 'ManageProducts') && styles.activeLabel]}>
          ขาย
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', bottom: 0, width: '100%', alignItems: 'center' },
  overlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 1200, backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bar: {
    width: '100%', height: 70, backgroundColor: '#fff',
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: '#f1f5f9',
    elevation: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10,
  },
  navItem: { flex: 1, alignItems: 'center' },
  navLabel: { fontSize: 8, fontWeight: 'bold', color: '#94a3b8', marginTop: 4 },
  activeLabel: { color: GREEN, fontWeight: '700' },

  // ปุ่มกลาง
  sellBtn: { position: 'absolute', top: -28, alignItems: 'center', zIndex: 20 },
  marketCircle: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: GREEN,
    justifyContent: 'center', alignItems: 'center',
    elevation: 8, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8,
  },
  marketCircleActive: { backgroundColor: '#1478b0' },
  marketLabel: { fontSize: 11, fontWeight: '700', color: '#94a3b8', marginTop: 4 },

  // ปุ่มลูก
  subBtnWrapper: {
    position: 'absolute', top: -28,
    alignItems: 'center', zIndex: 15,
  },
  subBtn: {
    width: 52, height: 52, borderRadius: 26,
    alignItems: 'center', justifyContent: 'center',
    elevation: 6, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6,
  },
  subLabel: {
    fontSize: 10, fontWeight: '700', color: '#1A1A1A',
    marginTop: 4, textShadowColor: '#fff', textShadowRadius: 4,
  },
});
