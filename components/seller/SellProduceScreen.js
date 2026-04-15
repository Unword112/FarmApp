import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Modal, Image, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

const DISCOUNT_OPTIONS = [5, 10, 15, 20];

export default function SellProduceScreen({ navigation }) {
  const { currentUser } = useUser();
  const [vegType, setVegType] = useState('');
  const [qty, setQty] = useState('');
  const [harvestDate, setHarvestDate] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [applyGroupOrder, setApplyGroupOrder] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [customDiscount, setCustomDiscount] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [imageUri, setImageUri] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [farmId, setFarmId] = useState(null);

  useEffect(() => {
    if (currentUser?.id) fetchFarmId(currentUser.id);
  }, [currentUser]);

  const fetchFarmId = async (userId) => {
    const { data } = await supabase
      .from('farms')
      .select('id')
      .eq('seller_id', userId)
      .maybeSingle();
    if (data) setFarmId(data.id);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('แจ้งเตือน', 'จำเป็นต้องอนุญาตการเข้าถึงรูปภาพ');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const handleSubmit = async () => {
    if (!vegType.trim() || !price || !qty) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกชื่อสินค้า ราคา และปริมาณ');
      return;
    }
    setSubmitting(true);
    try {
      let imageUrl = null;
      if (imageUri) {
        const ext = imageUri.split('.').pop().split('?')[0] || 'jpg';
        const fileName = `${currentUser.id}_${Date.now()}.${ext}`;
        const base64 = await FileSystem.readAsStringAsync(imageUri, {
          encoding: 'base64',
        });
        console.log('uploading...', fileName);
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, decode(base64), { contentType: `image/${ext}` });
        console.log('upload result:', JSON.stringify(uploadData), JSON.stringify(uploadError));
        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('product-images')
            .getPublicUrl(fileName);
          imageUrl = urlData.publicUrl;
          console.log('image url:', imageUrl);
        }
      }

      const discountValue = selectedDiscount === 'custom'
        ? parseFloat(customDiscount) || 0
        : selectedDiscount || 0;

      const { error } = await supabase.from('products').insert({
        farm_id: farmId,
        name: vegType.trim(),
        description: description.trim(),
        price: parseFloat(price),
        price_unit: 'kg',
        category: 'Vegetables',
        image_url: imageUrl,
        quantity: parseFloat(qty),
        harvest_date: harvestDate || null,
        is_group_order: applyGroupOrder,
        discount_percent: discountValue,
        is_active: true,
      });

      if (error) throw error;
      navigation.navigate('SaleConfirmed', {
        name: vegType.trim(),
        qty,
        price,
        imageUri,
        harvestDate,
      });
    } catch (err) {
      Alert.alert('เกิดข้อผิดพลาด', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sell Your Produce</Text>
      </View>

      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Product Details</Text>

        {/* Vegetable Type */}
        <Text style={styles.label}>Vegetable Type</Text>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Select vegetable"
            placeholderTextColor={GRAY}
            value={vegType}
            onChangeText={setVegType}
            style={styles.input}
          />
        </View>

        {/* Quantity + Harvest Date */}
        <View style={styles.twoCol}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Quantity (kg)</Text>
            <View style={styles.inputBox}>
              <TextInput placeholder="e.g. 50" placeholderTextColor={GRAY} value={qty} onChangeText={setQty} keyboardType="numeric" style={styles.input} />
            </View>
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Harvest Date</Text>
            <View style={styles.inputBox}>
              <TextInput placeholder="e.g. 50" placeholderTextColor={GRAY} value={harvestDate} onChangeText={setHarvestDate} style={styles.input} />
            </View>
          </View>
        </View>

        {/* Price */}
        <Text style={styles.label}>Price per kg</Text>
        <View style={styles.inputBox}>
          <TextInput placeholder="0.00" placeholderTextColor={GRAY} value={price} onChangeText={setPrice} keyboardType="decimal-pad" style={styles.input} />
        </View>

        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <View style={styles.inputBox}>
          <TextInput placeholder="รายละเอียดสินค้า" placeholderTextColor={GRAY} value={description} onChangeText={setDescription} style={styles.input} />
        </View>

        {/* Apply Group Order */}
        <TouchableOpacity style={styles.groupOrderRow} onPress={() => setApplyGroupOrder(v => !v)} activeOpacity={0.7}>
          <MaterialIcons name="group-add" size={22} color="#1A1A1A" style={{ marginRight: 10 }} />
          <Text style={styles.groupOrderText}>   Apply Group Order</Text>
          <View style={[styles.checkbox, applyGroupOrder && styles.checkboxChecked]}>
            {applyGroupOrder && <AntDesign name="check" size={14} color="#fff" />}
          </View>
        </TouchableOpacity>

        {/* Discount */}
        <Text style={styles.label}>Discount</Text>
        <View style={styles.discountRow}>
          {DISCOUNT_OPTIONS.map(pct => (
            <TouchableOpacity
              key={pct}
              style={[styles.discountBtn, selectedDiscount === pct && styles.discountBtnActive]}
              onPress={() => setSelectedDiscount(selectedDiscount === pct ? null : pct)}
            >
              <Text style={[styles.discountBtnText, selectedDiscount === pct && styles.discountBtnTextActive]}>
                {pct}%
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.discountBtn, styles.discountBtnCustom, selectedDiscount === 'custom' && styles.discountBtnActive]}
            onPress={() => setShowCustomModal(true)}
          >
            <Text style={[styles.discountBtnText, selectedDiscount === 'custom' && styles.discountBtnTextActive]}>
              {selectedDiscount === 'custom' && customDiscount ? `${customDiscount}%` : 'etc. %'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Custom Discount Modal */}
        <Modal visible={showCustomModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Enter Custom Discount</Text>
              <View style={styles.modalInputBox}>
                <TextInput
                  placeholder="e.g. 25"
                  placeholderTextColor={GRAY}
                  value={customDiscount}
                  onChangeText={setCustomDiscount}
                  keyboardType="numeric"
                  style={styles.input}
                  autoFocus
                />
                <Text style={styles.modalPercent}>%</Text>
              </View>
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalCancel} onPress={() => setShowCustomModal(false)}>
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalConfirm}
                  onPress={() => {
                    if (customDiscount) setSelectedDiscount('custom');
                    setShowCustomModal(false);
                  }}
                >
                  <Text style={styles.modalConfirmText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Drop Photo */}
        <TouchableOpacity style={styles.dropBox} onPress={pickImage}>
          <View style={styles.dropInner}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.dropImage} />
            ) : (
              <>
                <View style={styles.dropIconCircle}>
                  <AntDesign name="download" size={24} color="white" />
                </View>
                <Text style={styles.dropLabel}>แตะเพื่อเลือกรูป</Text>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={submitting}>
          {submitting
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.submitBtnText}>List Produce for Sale  →</Text>
          }
        </TouchableOpacity>
        <Text style={styles.secureNote}>  Secure transaction guaranteed</Text>

        <View style={{ height: 20 }} />
      </ScrollView>

      <SellerBottomNav activeTab="SellProduce" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingTop: 44, paddingBottom: 12, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 20, marginTop: 8 },
  label: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  inputBox: { backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  input: { fontSize: 15, color: '#1A1A1A' },
  twoCol: { flexDirection: 'row', gap: 10 },
  halfField: { flex: 1 },
  dropBox: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1.5, borderColor: GREEN, borderStyle: 'dashed', marginBottom: 20, padding: 20 },
  dropInner: { backgroundColor: BG, borderRadius: 12, height: 140, alignItems: 'center', justifyContent: 'center' },
  dropIconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  dropIcon: { fontSize: 28, color: '#fff' },
  dropLabel: { fontSize: 15, color: '#444', fontWeight: '500' },
  dropImage: { width: '100%', height: 140, borderRadius: 12, resizeMode: 'cover' },
  submitBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 16, alignItems: 'center', marginBottom: 10 },
  submitBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secureNote: { textAlign: 'center', color: GRAY, fontSize: 13 },
  // Group Order
  groupOrderRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, marginBottom: 20 },
  groupOrderText: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: '#C0C0C0', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxChecked: { backgroundColor: GREEN, borderColor: GREEN },
  // Discount
  discountRow: { flexDirection: 'row', gap: 8, marginBottom: 20, flexWrap: 'wrap' },
  discountBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: 'transparent' },
  discountBtnActive: { backgroundColor: GREEN },
  discountBtnCustom: {},
  discountBtnText: { fontSize: 14, fontWeight: '600', color: GREEN },
  discountBtnTextActive: { color: '#fff' },
  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#fff', borderRadius: 20, padding: 24, width: '80%' },
  modalTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 16 },
  modalInputBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 20 },
  modalPercent: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginLeft: 4 },
  modalActions: { flexDirection: 'row', gap: 10 },
  modalCancel: { flex: 1, paddingVertical: 12, borderRadius: 12, borderWidth: 1.5, borderColor: '#E0E0E0', alignItems: 'center' },
  modalCancelText: { fontWeight: '600', color: GRAY },
  modalConfirm: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: GREEN, alignItems: 'center' },
  modalConfirmText: { fontWeight: '700', color: '#fff' },
});
