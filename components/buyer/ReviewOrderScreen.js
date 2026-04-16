import React, { useState } from "react";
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
import { useUser } from "../../context/UserContext";

const GREEN = "#1ECA5B";
const GRAY = "#888";
const BG = "#F9FAFB";

export default function ReviewOrderScreen({ route, navigation }) {
  const { cartItems, address, subtotal = 0, shippingFee = 0, total = 0, shippingMethod = 'standard', paymentMethod = 'promptpay' } = route.params || {};

  const PAYMENT_INFO = {
    promptpay: { badge: 'Prompt Pay', sub: 'สแกน QR Code', icon: 'qr-code-outline', showQR: true },
    card:      { badge: 'บัตรเครดิต/เดบิต', sub: 'Visa, Mastercard, JCB', icon: 'card-outline', showQR: false },
  };
  const pm = PAYMENT_INFO[paymentMethod] || PAYMENT_INFO.promptpay;
  const { currentUser, setCart } = useUser();
  const [loading, setLoading] = useState(false);

  const generateGroupId = () =>
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });

  const handleConfirmOrder = async () => {
    if (!currentUser?.id) {
      Alert.alert("ข้อผิดพลาด", "กรุณาเข้าสู่ระบบก่อนสั่งซื้อ");
      return;
    }
    setLoading(true);
    try {
      const groupId = generateGroupId(); // UUID เดียวสำหรับ order ทั้งหมดใน session นี้
      const insertRows = cartItems.map((item) => ({
        buyer_id: currentUser.id,
        product_id: item.id,
        quantity: item.selectedQuantity || 1,
        total_price: item.price * (item.selectedQuantity || 1),
        status: "pending",
        address_id: address?.id || null,
        group_id: groupId,
        payment_method: paymentMethod,
        shipping_fee: shippingFee,
        // snapshot ข้อมูลสินค้า ณ เวลาที่ซื้อ
        product_name:  item.name,
        product_price: item.price,
        product_image: item.image_url || null,
        product_unit:  item.price_unit || null,
      }));

      const { data, error } = await supabase
        .from("orders")
        .insert(insertRows)
        .select("id");

      if (error) throw error;

      setCart([]); // ล้างตะกร้าหลังสั่งซื้อสำเร็จ
      const firstOrderId = data?.[0]?.id || null;
      navigation.navigate("OrderStatus", { total, orderId: firstOrderId });
    } catch (err) {
      console.error("Error creating order:", err);
      Alert.alert("เกิดข้อผิดพลาด", "ไม่สามารถบันทึกคำสั่งซื้อได้ กรุณาลองใหม่");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ตรวจสอบรายการ</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate}
        ></TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="basket-outline"
              size={20}
              color={GREEN}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>สรุปรายการสั่งซื้อ</Text>
          </View>

          {cartItems.map((item, index) => (
            <View key={`${item.id}-${index}`} style={styles.itemRow}>
              <Image
                source={{
                  uri: item.image_url || "https://via.placeholder.com/100",
                }}
                style={styles.itemImg}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSub}>
                  {item.description || "ไม่มีรายละเอียด"} • {item.price_unit}
                </Text>
                <View style={styles.itemPriceRow}>
                  <Text style={styles.itemPrice}>{item.price} ฿</Text>
                </View>
              </View>
              <View style={styles.qtyBadge}>
                <Text style={styles.qtyText}>
                  x{item.selectedQuantity || 1}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="bus-outline"
              size={20}
              color={GREEN}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>ที่อยู่จัดส่ง</Text>
          </View>
          <View style={styles.addressCard}>
            {address ? (
              <View style={styles.addrRow}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={GRAY}
                  style={{ marginRight: 8 }}
                />
                <View style={styles.addrInfo}>
                  <Text style={styles.addrName}>{address.label}</Text>
                  <Text style={styles.addrText}>{address.location}</Text>
                  <Text style={styles.addrPhone}>{address.phone}</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Text style={styles.editText}>แก้ไข</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.emptyText}>ไม่พบข้อมูลที่อยู่</Text>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="wallet-outline"
              size={20}
              color={GREEN}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>วิธีการชำระเงิน</Text>
          </View>
          <View style={styles.paymentRow}>
            <View style={styles.ppBadge}>
              <Text style={styles.ppText}>{pm.badge}</Text>
            </View>
            <Text style={styles.paymentTitle}>{pm.sub}</Text>
            <Ionicons name="checkmark-circle" size={22} color={GREEN} />
          </View>
          {pm.showQR && (
            <View style={styles.qrBox}>
              <View style={styles.qrPlaceholder}>
                <Ionicons name="qr-code" size={60} color="#333" />
                <Text style={styles.qrLabel}>สแกนเพื่อชำระเงิน {total.toFixed(2)} ฿</Text>
              </View>
            </View>
          )}
          {!pm.showQR && (
            <View style={styles.qrBox}>
              <Ionicons name="card-outline" size={48} color="#6B7280" />
              <Text style={styles.qrLabel}>ชำระผ่านบัตร {total.toFixed(2)} ฿</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>ราคารวมสินค้า</Text>
            <Text style={styles.summaryValue}>{subtotal.toFixed(2)} ฿</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              ค่าจัดส่ง{shippingMethod === 'preorder' ? ' (Pre-Order)' : ''}
            </Text>
            <Text style={[styles.summaryValue, { color: shippingFee === 0 ? GREEN : '#1A1A1A' }]}>
              {shippingFee === 0 ? 'ฟรี' : `${shippingFee.toFixed(2)} ฿`}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>ยอดชำระสุทธิ</Text>
            <Text style={styles.totalValue}>{total.toFixed(2)} ฿</Text>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, loading && { opacity: 0.7 }]}
          onPress={handleConfirmOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.confirmText}>ยืนยันคำสั่งซื้อ →</Text>
          )}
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
  headerTitle: { fontSize: 17, fontWeight: "700" },
  scroll: { flex: 1 },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1A1A1A" },
  itemRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  itemImg: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: "700", color: "#1A1A1A" },
  itemSub: { fontSize: 11, color: GRAY },
  itemPriceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  itemPrice: { fontSize: 14, fontWeight: "700", color: GREEN },
  qtyBadge: {
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  qtyText: { fontSize: 12, fontWeight: "700", color: "#333" },
  addrRow: { flexDirection: "row", alignItems: "flex-start" },
  addrInfo: { flex: 1 },
  addrName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  addrText: { fontSize: 12, color: GRAY, lineHeight: 18 },
  addrPhone: { fontSize: 12, color: GRAY, marginTop: 4 },
  editText: { color: GREEN, fontWeight: "700", fontSize: 13 },
  paymentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  ppBadge: {
    backgroundColor: "#1565C0",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  ppText: { color: "#fff", fontWeight: "700", fontSize: 10 },
  paymentTitle: { fontSize: 14, fontWeight: "600", flex: 1 },
  qrBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  qrPlaceholder: { alignItems: "center" },
  qrLabel: { color: GRAY, fontSize: 12, marginTop: 10, fontWeight: "600" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 13, color: GRAY },
  summaryValue: { fontSize: 13, color: "#1A1A1A", fontWeight: "600" },
  totalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  totalLabel: { fontSize: 15, fontWeight: "700" },
  totalValue: { fontSize: 16, fontWeight: "700", color: GREEN },
  footer: {
    padding: 20,
    paddingBottom: 35,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  confirmBtn: {
    backgroundColor: GREEN,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
  },
  confirmText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  emptyText: { textAlign: "center", color: GRAY, fontSize: 12 },
});
