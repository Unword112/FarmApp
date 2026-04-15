import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Pressable,
  TextInput,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import BuyerBottomNav from "../shared/BuyerBottomNav";
import { supabase } from "../../lib/supabase";

import { useUser } from "../../context/UserContext";

const GREEN = "#1ECA5B";
const GRAY = "#888";
const BG = "#F9FAFB";

const CATEGORIES = [
  "All",
  "Vegetables",
  "Fruits",
  "Beverages",
  "Processed goods",
];

const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    title: "📢 เปิดหารค่าส่ง!",
    desc: "อ้อยคั้นน้ำสุพรรณบุรี50 ขาดอีก 50 kg ด่วน!",
    time: "10 นาทีที่แล้ว",
    isRead: false,
  },
  {
    id: "2",
    title: "📦 ออเดอร์กำลังจัดส่ง",
    desc: "ออเดอร์ #OD1234 ของคุณกำลังเดินทาง",
    time: "2 ชั่วโมงที่แล้ว",
    isRead: true,
  },
  {
    id: "3",
    title: "🔴 Live สดเริ่มแล้ว",
    desc: "ฟาร์มลุงปรีดี เริ่มไลฟ์สดแล้ว แวะไปดูเลย!",
    time: "1 วันที่แล้ว",
    isRead: true,
  },
];

export default function MarketplaceScreen({ navigation }) {
  const { cart, setCart } = useUser();

  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalVisible, setIsProductModalVisible] = useState(false);
  const [modalQuantity, setModalQuantity] = useState(1);
  const [isNotifVisible, setIsNotifVisible] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [activeCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("products")
        .select("*, farms!products_farm_id_fkey(name)");

      if (activeCategory !== "All") {
        query = query.eq("category", activeCategory);
      }
      const { data, error } = await query;
      if (error) throw error;
      if (data) setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setModalQuantity(1);
    setIsProductModalVisible(true);
  };

  const addToCart = (product, quantity) => {
    const cartItem = { ...product, selectedQuantity: quantity };
    setCart((prevCart) => [...prevCart, cartItem]);
    setIsProductModalVisible(false);
  };

  const displayProducts = products.filter((p) => {
    if (!searchQuery) return true;
    const lowerCaseQuery = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(lowerCaseQuery) ||
      (p.description && p.description.toLowerCase().includes(lowerCaseQuery))
    );
  });

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.catChip,
                activeCategory === cat && styles.catChipActive,
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text
                style={[
                  styles.catText,
                  activeCategory === cat && styles.catTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={GREEN}
            style={{ marginTop: 50 }}
          />
        ) : (
          <View style={styles.productsGrid}>
            {displayProducts.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={styles.productCard}
                activeOpacity={0.9}
                onPress={() => openProductDetail(p)}
              >
                <Image
                  source={{
                    uri:
                      p.image_url ||
                      "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png",
                  }}
                  style={styles.productImg}
                  contentFit="cover"
                />
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>
                    {p.name}
                  </Text>

                  {/* แสดงชื่อฟาร์มที่ดึงมาจาก Database */}
                  <View style={styles.farmRow}>
                    <Ionicons name="storefront" size={12} color={GREEN} />
                    <Text style={styles.farmText} numberOfLines={1}>
                      {p.farms?.name || "ฟาร์มอิสระ"}
                    </Text>
                  </View>

                  <Text style={styles.productSubtitle} numberOfLines={1}>
                    {p.description || "ไม่มีคำอธิบาย"}
                  </Text>

                  <View style={styles.priceRow}>
                    <View style={styles.priceBlock}>
                      <Text style={styles.productPrice}>{p.price}</Text>
                      <Text style={styles.productUnit}>
                        baht/{p.price_unit}
                      </Text>
                    </View>

                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        style={[styles.actionBtn, styles.chatBtn]}
                        onPress={() =>
                          navigation.navigate("BuyerChat", { product: p })
                        }
                      >
                        <Ionicons
                          name="chatbubble-ellipses-outline"
                          size={16}
                          color="#4B5563"
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.actionBtn}
                        onPress={() => openProductDetail(p)}
                      >
                        <Ionicons name="cart" size={16} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
            {displayProducts.length === 0 && !loading && (
              <Text
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginTop: 20,
                  color: GRAY,
                }}
              >
                ไม่พบสินค้าที่ค้นหา
              </Text>
            )}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isProductModalVisible}
        onRequestClose={() => setIsProductModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setIsProductModalVisible(false)}
        >
          <Pressable style={styles.modalContent}>
            <View style={styles.modalHandle} />
            {selectedProduct && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Image
                  source={{ uri: selectedProduct.image_url }}
                  style={styles.modalImg}
                  contentFit="cover"
                />
                <View style={styles.modalTextContainer}>
                  <View style={styles.modalHeaderRow}>
                    <Text style={styles.modalName}>{selectedProduct.name}</Text>
                    <Text style={styles.modalPrice}>
                      {selectedProduct.price} ฿
                    </Text>
                  </View>

                  <View style={styles.farmRow}>
                    <Ionicons name="storefront" size={14} color={GREEN} />
                    <Text
                      style={[styles.farmText, { fontSize: 14 }]}
                      numberOfLines={1}
                    >
                      {selectedProduct.farms?.name || "ฟาร์มอิสระ"}
                    </Text>
                  </View>

                  <Text style={styles.modalDesc}>
                    {selectedProduct.description || "ไม่มีรายละเอียดเพิ่มเติม"}
                  </Text>
                  <View style={styles.modalQtySection}>
                    <Text style={styles.modalDescTitle}>
                      เลือกจำนวน ({selectedProduct.price_unit})
                    </Text>
                    <View style={styles.modalStepper}>
                      <TouchableOpacity
                        style={styles.modalStepBtn}
                        onPress={() =>
                          setModalQuantity((q) => Math.max(1, q - 1))
                        }
                      >
                        <Ionicons name="remove" size={24} color="#333" />
                      </TouchableOpacity>
                      <Text style={styles.modalQtyText}>{modalQuantity}</Text>
                      <TouchableOpacity
                        style={styles.modalStepBtn}
                        onPress={() => setModalQuantity((q) => q + 1)}
                      >
                        <Ionicons name="add" size={24} color="#333" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.modalAddBtn}
                  onPress={() => addToCart(selectedProduct, modalQuantity)}
                >
                  <Text style={styles.modalAddBtnText}>
                    เพิ่มลงตะกร้า •{" "}
                    {(selectedProduct.price * modalQuantity).toFixed(2)} ฿
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isNotifVisible}
        onRequestClose={() => setIsNotifVisible(false)}
      >
        <Pressable
          style={styles.notifOverlay}
          onPress={() => setIsNotifVisible(false)}
        >
          <Pressable style={styles.notifBox}>
            <Text style={styles.notifHeader}>การแจ้งเตือน</Text>
            {MOCK_NOTIFICATIONS.map((notif) => (
              <View
                key={notif.id}
                style={[styles.notifItem, !notif.isRead && styles.notifUnread]}
              >
                <View style={styles.notifIconCircle}>
                  <Ionicons
                    name={
                      notif.isRead ? "notifications-outline" : "notifications"
                    }
                    size={20}
                    color={GREEN}
                  />
                </View>
                <View style={styles.notifTextContent}>
                  <Text style={styles.notifTitle}>{notif.title}</Text>
                  <Text style={styles.notifDesc} numberOfLines={2}>
                    {notif.desc}
                  </Text>
                  <Text style={styles.notifTime}>{notif.time}</Text>
                </View>
                {!notif.isRead && <View style={styles.unreadDot} />}
              </View>
            ))}
          </Pressable>
        </Pressable>
      </Modal>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marketplace</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setIsNotifVisible(true)}
          >
            <View>
              <Ionicons name="notifications" size={24} color="#374151" />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>1</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate("Checkout", { cartItems: cart })}
          >
            <View>
              <Ionicons name="cart" size={24} color="#374151" />
              {cart.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cart.length}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Ionicons
          name="search"
          size={20}
          color={GRAY}
          style={{ marginRight: 8 }}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search seeds, tools, or fertilizers..."
          placeholderTextColor={GRAY}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <BuyerBottomNav navigation={navigation} activeTab="Market" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 8,
    backgroundColor: "#fff",
    zIndex: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: "800", color: "#1F2937" },
  headerIcons: { flexDirection: "row", gap: 4 },
  iconBtn: { padding: 8 },
  badge: {
    position: "absolute",
    right: -4,
    top: -4,
    backgroundColor: "#FF3B30",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "white", fontSize: 10, fontWeight: "bold" },

  searchBar: {
    position: "absolute",
    top: 96,
    left: 16,
    right: 16,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: { flex: 1, fontSize: 14, color: "#1F2937", height: 24 },

  scroll: { flex: 1, marginTop: 155 },
  categoryRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    flexWrap: "wrap",
  },
  catChip: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  catChipActive: { backgroundColor: GREEN, borderColor: GREEN },
  catText: { fontSize: 13, color: "#4B5563", fontWeight: "600" },
  catTextActive: { color: "#fff", fontWeight: "700" },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%",
    backgroundColor: "#fff",
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  productImg: { width: "100%", height: 150, backgroundColor: "#E5E7EB" },
  productInfo: { padding: 12 },
  productName: { fontSize: 14, fontWeight: "700", color: "#111827" },

  farmRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 2,
  },
  farmText: { fontSize: 11, color: GREEN, marginLeft: 4, fontWeight: "600" },

  productSubtitle: { fontSize: 11, color: GRAY, marginTop: 2 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 8,
  },
  priceBlock: { flexDirection: "column" },
  productPrice: { fontSize: 18, fontWeight: "800", color: GREEN },
  productUnit: { fontSize: 9, fontWeight: "700", color: GREEN, marginTop: -2 },

  actionRow: { flexDirection: "row", alignItems: "center" },
  actionBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  chatBtn: { backgroundColor: "#E5E7EB", marginRight: 6 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: "85%",
  },
  modalHandle: {
    width: 40,
    height: 5,
    backgroundColor: "#E5E7EB",
    borderRadius: 5,
    alignSelf: "center",
    marginBottom: 15,
  },
  modalImg: { width: "100%", height: 250, borderRadius: 16, marginBottom: 15 },
  modalTextContainer: { marginBottom: 20 },
  modalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalName: { fontSize: 22, fontWeight: "800", color: "#111827" },
  modalPrice: { fontSize: 22, fontWeight: "800", color: GREEN },
  modalDescTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 20,
    marginBottom: 10,
  },
  modalDesc: { fontSize: 14, color: "#4B5563", lineHeight: 20, marginTop: 10 },
  modalQtySection: {
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: "#F3F4F6",
    paddingTop: 15,
  },
  modalStepper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  modalStepBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  modalQtyText: { fontSize: 22, fontWeight: "bold", marginHorizontal: 30 },
  modalAddBtn: {
    backgroundColor: GREEN,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  modalAddBtnText: { color: "#fff", fontSize: 17, fontWeight: "bold" },

  notifOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingTop: 90,
    alignItems: "center",
  },
  notifBox: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  notifHeader: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  notifItem: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#F3F4F6",
    alignItems: "center",
  },
  notifUnread: {
    backgroundColor: "#F0FDF4",
    borderRadius: 8,
    paddingHorizontal: 8,
    marginHorizontal: -8,
  },
  notifIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  notifTextContent: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: "700", color: "#111827" },
  notifDesc: { fontSize: 12, color: GRAY, marginTop: 2 },
  notifTime: { fontSize: 10, color: "#9CA3AF", marginTop: 4 },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: GREEN,
    marginLeft: 8,
  },
});
