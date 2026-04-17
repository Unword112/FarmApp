import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "../../lib/supabase";

// นำเข้า useUser แทน UserContext
import { useUser } from "../../context/UserContext";

const GREEN = "#1ECA5B";
const GRAY = "#888";
const BG = "#F9FAFB";

export default function CheckoutScreen({ route, navigation }) {
  const { cartItems } = route.params || { cartItems: [] };

  const { currentUser, setCart } = useUser();

  const [payment, setPayment] = useState("promptpay");
  // เพิ่ม State สำหรับจัดการรูปแบบการจัดส่ง (ค่าเริ่มต้นคือ จัดส่งมาตรฐาน)
  const [shippingMethod, setShippingMethod] = useState("standard");
  
  const [items, setItems] = useState(cartItems);

  const [userData, setUserData] = useState(null);
  const [address, setAddress] = useState(null);
  const [loadingAddress, setLoadingAddress] = useState(true);

  useEffect(() => {
    if (currentUser?.id) {
      fetchUserDataAndAddress(currentUser.id);
    } else {
      setLoadingAddress(false);
    }
  }, [currentUser]);

  const fetchUserDataAndAddress = async (userId) => {
    setLoadingAddress(true);
    try {
      const { data: userRes, error: userErr } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();
      if (!userErr && userRes) setUserData(userRes);

      const { data: addrRes, error: addrErr } = await supabase
        .from("addresses")
        .select("*")
        .eq("user_id", userId)
        .limit(1);
      if (!addrErr && addrRes && addrRes.length > 0) {
        setAddress(addrRes[0]);
      } else {
        setAddress(null);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingAddress(false);
    }
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    setCart(updated);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => {
      const qty = item.selectedQuantity || 1;
      return sum + parseFloat(item.price) * qty;
    }, 0);
  };

  const SHIPPING_RULES = {
    standard: { base: 45, freeThreshold: 500 },
    preorder: { base: 30, freeThreshold: 300 },
  };

  const subtotal = calculateSubtotal();
  const rule = SHIPPING_RULES[shippingMethod] || SHIPPING_RULES.standard;
  const shippingFee = subtotal >= rule.freeThreshold ? 0 : rule.base;
  const total = subtotal + shippingFee;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Marketplace")}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>การชำระเงิน</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>สรุปรายการสั่งซื้อ</Text>
            <Text style={styles.itemCount}>{items.length} รายการ</Text>
          </View>

          {items.length > 0 ? (
            items.map((item, index) => (
              <View key={`${item.id}-${index}`} style={styles.itemCard}>
                <Image
                  source={{
                    uri: item.image_url || "https://via.placeholder.com/100",
                  }}
                  style={styles.itemImg}
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemSubtitle} numberOfLines={1}>
                    {item.description || "ไม่มีคำอธิบาย"}
                  </Text>
                  <Text style={styles.itemPrice}>{item.price} ฿</Text>
                </View>
                <View style={styles.itemRight}>
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeItem(index)}
                  >
                    <Ionicons name="trash-outline" size={16} color="#EF4444" />
                  </TouchableOpacity>
                  <View style={styles.qtyBox}>
                    <Text style={styles.qtyText}>
                      x{item.selectedQuantity || 1}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>ไม่มีสินค้าในตะกร้า</Text>
          )}
        </View>

        {/* Group Order Promotion Card */}
        <View style={[styles.section, styles.groupCard]}>
          <Text style={styles.groupNeighbors}>
            พบเพื่อนบ้าน 3 คนในละแวกนี้สนใจสินค้าเดียวกับคุณ!
          </Text>
          <View style={styles.iconRowText}>
            <Ionicons
              name="car-outline"
              size={16}
              color={GREEN}
              style={{ marginRight: 6 }}
            />
            <Text style={styles.groupJoin}>
              เข้าร่วมกลุ่มเพื่อรับส่วนลดและค่าส่งฟรี
            </Text>
          </View>
          <TouchableOpacity
            style={styles.joinBtn}
            onPress={() =>
              navigation.navigate("GroupCheckout", { cartItems: items })
            }
          >
            <Ionicons
              name="people-outline"
              size={20}
              color="#fff"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.joinBtnText}>เข้าร่วม Group Order</Text>
          </TouchableOpacity>
          <Text style={styles.groupNote}>
            *ระบบจะหักเงินเมื่อรวบรวมสมาชิกครบตามจำนวนที่กำหนดเท่านั้น
          </Text>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <View style={styles.addrHeaderRow}>
            <Ionicons
              name="location"
              size={20}
              color={GREEN}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>ที่อยู่จัดส่ง</Text>
          </View>

          <View style={styles.addressCard}>
            {loadingAddress ? (
              <ActivityIndicator
                size="small"
                color={GREEN}
                style={{ marginVertical: 20 }}
              />
            ) : address ? (
              <View>
                <Text style={styles.label}>ชื่อผู้รับ</Text>
                <Text style={styles.value}>{userData?.full_name || "-"}</Text>

                <Text style={styles.label}>ประเภทที่อยู่</Text>
                <Text style={styles.value}>{address.address_type || "-"}</Text>

                <Text style={styles.label}>ที่อยู่</Text>
                <Text style={styles.value}>{address.location || "-"}</Text>

                <Text style={styles.label}>เบอร์โทร</Text>
                <Text style={styles.value}>
                  {address.phone || userData?.phone || "-"}
                </Text>

                <TouchableOpacity style={styles.changeBtn} onPress={() => Alert.alert('เร็วๆ นี้', 'ฟีเจอร์เปลี่ยนที่อยู่กำลังพัฒนา')}>
                  <Text style={styles.changeBtnText}>เปลี่ยนที่อยู่</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.noAddressContainer}>
                <Ionicons
                  name="location-outline"
                  size={36}
                  color={GRAY}
                  style={{ marginBottom: 8 }}
                />
                <Text style={styles.emptyText}>
                  คุณยังไม่มีข้อมูลที่อยู่สำหรับจัดส่ง
                </Text>
                <TouchableOpacity style={styles.addAddressBtn}>
                  <Ionicons
                    name="add-circle-outline"
                    size={20}
                    color="#fff"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.addAddressBtnText}>
                    เพิ่มที่อยู่จัดส่ง
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* รูปแบบการจัดส่ง (Shipping Method) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>รูปแบบการจัดส่ง</Text>
          <View style={{ marginTop: 12 }}>
            {[
              {
                key: "standard",
                icon: "bicycle-outline",
                title: "จัดส่งมาตรฐานแบบปกติ",
                sub: "จัดส่งตามรอบปกติ (ไม่เข้า Group Order)",
              },
              {
                key: "preorder",
                icon: "calendar-outline",
                title: "สั่งซื้อล่วงหน้า (Pre-Order)",
                sub: "จองสินค้า รอรอบเก็บเกี่ยว/ผลิตรอบถัดไป",
              },
            ].map((s) => (
              <TouchableOpacity
                key={s.key}
                style={[
                  styles.optionCard,
                  shippingMethod === s.key && styles.optionCardActive,
                ]}
                onPress={() => setShippingMethod(s.key)}
              >
                <Ionicons
                  name={s.icon}
                  size={24}
                  color={shippingMethod === s.key ? GREEN : GRAY}
                  style={{ marginRight: 12 }}
                />
                <View style={styles.optionInfo}>
                  <Text
                    style={[
                      styles.optionTitle,
                      shippingMethod === s.key && { color: GREEN },
                    ]}
                  >
                    {s.title}
                  </Text>
                  <Text style={styles.optionSub}>{s.sub}</Text>
                </View>
                <View
                  style={[
                    styles.radio,
                    shippingMethod === s.key && styles.radioActive,
                  ]}
                >
                  {shippingMethod === s.key && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>วิธีการชำระเงิน</Text>
          <View style={{ marginTop: 12 }}>
            {[
              {
                key: "promptpay",
                icon: "qr-code-outline",
                title: "พร้อมเพย์ (PromptPay)",
                sub: "สะดวก รวดเร็ว และปลอดภัย",
              },
              {
                key: "card",
                icon: "card-outline",
                title: "บัตรเครดิต / เดบิต",
                sub: "Visa, Mastercard, JCB",
              },
            ].map((p) => (
              <TouchableOpacity
                key={p.key}
                style={[
                  styles.optionCard,
                  payment === p.key && styles.optionCardActive,
                ]}
                onPress={() => setPayment(p.key)}
              >
                <Ionicons
                  name={p.icon}
                  size={24}
                  color={payment === p.key ? GREEN : GRAY}
                  style={{ marginRight: 12 }}
                />
                <View style={styles.optionInfo}>
                  <Text
                    style={[
                      styles.optionTitle,
                      payment === p.key && { color: GREEN },
                    ]}
                  >
                    {p.title}
                  </Text>
                  <Text style={styles.optionSub}>{p.sub}</Text>
                </View>
                <View
                  style={[
                    styles.radio,
                    payment === p.key && styles.radioActive,
                  ]}
                >
                  {payment === p.key && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary Details */}
        <View style={styles.section}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>รวมราคาสินค้า</Text>
            <Text style={styles.summaryValue}>{subtotal.toFixed(2)} ฿</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>ค่าจัดส่ง</Text>
            <Text style={[styles.summaryValue, { color: shippingFee === 0 ? GREEN : '#1A1A1A' }]}>
              {shippingFee === 0 ? 'ฟรี' : `${shippingFee.toFixed(2)} ฿`}
            </Text>
          </View>
          <View
            style={[
              styles.summaryRow,
              {
                marginTop: 12,
                borderTopWidth: 1,
                borderTopColor: "#F3F4F6",
                paddingTop: 12,
              },
            ]}
          >
            <Text style={styles.totalLabel}>ยอดรวมที่ต้องชำระ</Text>
            <Text style={styles.totalValue}>{total.toFixed(2)} ฿</Text>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.confirmBtn,
            items.length === 0 && { backgroundColor: "#CCC" },
          ]}
          onPress={() => {
            if (items.length > 0) {
              // ส่งข้อมูลทั้งหมดรวมถึงรูปแบบการจัดส่งไปยังหน้า ReviewOrder
              navigation.navigate("ReviewOrder", {
                cartItems: items,
                address: address,
                subtotal: subtotal,
                shippingFee: shippingFee,
                total: total,
                shippingMethod: shippingMethod,
                paymentMethod: payment,
              });
            }
          }}
          disabled={items.length === 0}
        >
          <Text style={styles.confirmBtnText}>ยืนยันการชำระเงิน </Text>
          <Ionicons name="lock-closed" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#1A1A1A" },
  scroll: { flex: 1 },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1A1A1A" },
  itemCount: { color: GREEN, fontWeight: "700", fontSize: 13 },
  itemCard: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: "#F3F4F6",
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: "700", color: "#1A1A1A" },
  itemSubtitle: { fontSize: 12, color: GRAY, marginTop: 2 },
  itemPrice: { fontSize: 15, fontWeight: "700", color: GREEN, marginTop: 4 },
  itemRight: { alignItems: 'center', gap: 6 },
  removeBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: '#FEF2F2',
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBox: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  qtyText: { fontSize: 11, fontWeight: "700", color: "#4B5563" },
  emptyText: { textAlign: "center", color: GRAY, marginBottom: 10 },
  groupCard: {
    backgroundColor: "#F0FDF4",
    borderWidth: 1,
    borderColor: "#DCFCE7",
  },
  groupNeighbors: {
    fontSize: 14,
    color: "#166534",
    fontWeight: "600",
    marginBottom: 6,
  },
  iconRowText: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  groupJoin: { color: GREEN, fontWeight: "700", fontSize: 13 },
  joinBtn: {
    flexDirection: "row",
    backgroundColor: GREEN,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  joinBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  groupNote: { fontSize: 11, color: "#991B1B", lineHeight: 16 },
  addressCard: { marginTop: 5 },
  addrHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  label: { fontSize: 12, color: GRAY, marginTop: 10 },
  value: { fontSize: 15, fontWeight: "600", color: "#1A1A1A", marginTop: 2 },
  changeBtn: {
    backgroundColor: BG,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 15,
  },
  changeBtnText: { fontSize: 13, fontWeight: "700", color: "#1A1A1A" },
  noAddressContainer: { alignItems: "center", paddingVertical: 20 },
  addAddressBtn: {
    flexDirection: "row",
    backgroundColor: GREEN,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 10,
    alignItems: "center",
  },
  addAddressBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
  },
  optionCardActive: { borderColor: GREEN, backgroundColor: "#F0FDF4" },
  optionInfo: { flex: 1 },
  optionTitle: { fontSize: 15, fontWeight: "700", color: "#1A1A1A" },
  optionSub: { fontSize: 12, color: GRAY, marginTop: 2 },
  
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: GREEN },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: GREEN },
  
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 14, color: "#6B7280" },
  summaryValue: { fontSize: 14, fontWeight: "600", color: "#1A1A1A" },
  totalLabel: { fontSize: 17, fontWeight: "800", color: "#1A1A1A" },
  totalValue: { fontSize: 18, fontWeight: "800", color: GREEN },
  footer: {
    padding: 20,
    paddingBottom: 35,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  confirmBtn: {
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: GREEN,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: GREEN,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  confirmBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});