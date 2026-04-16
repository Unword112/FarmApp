import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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

export default function MarketplaceScreen({ route, navigation }) {
  const { cart, setCart, unreadCount } = useUser();
  const selectedFarmId = route?.params?.farmId || null;
  const selectedFarmName = route?.params?.farmName || "";

  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalVisible, setIsProductModalVisible] = useState(false);
  const [modalQuantity, setModalQuantity] = useState(1);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      const fetchProducts = async () => {
        setLoading(true);
        try {
          let query = supabase
            .from("products")
            .select("*, farms!products_farm_id_fkey(name)")
            .eq("is_active", true);

          if (activeCategory !== "All") {
            query = query.eq("category", activeCategory);
          }
          const { data, error } = await query;
          if (cancelled) return;
          if (error) throw error;
          if (data) setProducts(data);
        } catch (error) {
          console.error("Error fetching products:", error);
        } finally {
          if (!cancelled) setLoading(false);
        }
      };
      fetchProducts();
      return () => { cancelled = true; };
    }, [activeCategory])
  );
  useEffect(() => {
    fetchProducts();
  }, [activeCategory, selectedFarmId]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("products")
        .select("*, farms!products_farm_id_fkey(id, name)")
        .eq("is_active", true);

      if (activeCategory !== "All") {
        query = query.eq("category", activeCategory);
      }

      if (selectedFarmId) {
        query = query.eq("farm_id", selectedFarmId);
      }

      const { data, error } = await query;
      if (error) throw error;
      if (data) setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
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

  const clearFarmFilter = () => {
    navigation.setParams({
      farmId: undefined,
      farmName: undefined,
    });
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
        {selectedFarmId && (
          <View style={styles.filterBanner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.filterBannerLabel}>Showing products from</Text>
              <Text style={styles.filterBannerName}>
                {selectedFarmName || "Selected Farm"}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.clearFilterBtn}
              onPress={clearFarmFilter}
            >
              <Ionicons name="close" size={16} color={GREEN} />
              <Text style={styles.clearFilterText}>Clear</Text>
            </TouchableOpacity>
          </View>
        )}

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
                {selectedFarmId
                  ? `ไม่พบสินค้าของฟาร์ม ${selectedFarmName || ""}`
                  : "ไม่พบสินค้าที่ค้นหา"}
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

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {selectedFarmId && selectedFarmName
            ? selectedFarmName
            : "Marketplace"}
        </Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate("Conversations")}
          >
            <Ionicons name="chatbubble-ellipses" size={24} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate("Notifications")}
          >
            <View>
              <Ionicons name="notifications" size={24} color="#374151" />
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </Text>
                </View>
              )}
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

      <View style={[styles.searchBar, { top: insets.top + 56 }]}>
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
    paddingBottom: 8,
    backgroundColor: "#fff",
    zIndex: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: "800", color: "#1F2937", flex: 1 },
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
  filterBanner: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#ECFDF3",
    borderWidth: 1,
    borderColor: "#CDEED8",
    flexDirection: "row",
    alignItems: "center",
  },
  filterBannerLabel: {
    fontSize: 12,
    color: "#4B5563",
    marginBottom: 2,
  },
  filterBannerName: {
    fontSize: 16,
    fontWeight: "700",
    color: GREEN,
  },
  clearFilterBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D1FAE5",
  },
  clearFilterText: {
    color: GREEN,
    fontWeight: "700",
    marginLeft: 4,
    fontSize: 12,
  },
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
});
