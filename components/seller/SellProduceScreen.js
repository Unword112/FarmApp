import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Modal, Image, Alert, ActivityIndicator, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SellerBottomNav from '../shared/SellerBottomNav';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';

const GREEN = '#1e95d4';
const GRAY = '#888';
const BG = '#F5F5F5';

const DISCOUNT_OPTIONS = [5, 10, 15, 20];

const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน',
  'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม',
  'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];

const ITEM_HEIGHT = 48;

function PickerColumn({ data, selectedIndex, onSelect, labelKey }) {
  const flatRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      flatRef.current?.scrollToOffset({ offset: selectedIndex * ITEM_HEIGHT, animated: false });
    }, 80);
  }, []);

  return (
    <FlatList
      ref={flatRef}
      data={data}
      keyExtractor={(_, i) => String(i)}
      showsVerticalScrollIndicator={false}
      style={{ height: ITEM_HEIGHT * 5 }}
      contentContainerStyle={{ paddingVertical: ITEM_HEIGHT * 2 }}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      getItemLayout={(_, index) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * 2 + ITEM_HEIGHT * index,
        index,
      })}
      onMomentumScrollEnd={(e) => {
        const index = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
        onSelect(Math.min(Math.max(index, 0), data.length - 1));
      }}
      renderItem={({ item, index }) => {
        const isSelected = index === selectedIndex;
        return (
          <TouchableOpacity
            style={[styles.pickerItem, isSelected && styles.pickerItemSelected]}
            onPress={() => {
              onSelect(index);
              flatRef.current?.scrollToOffset({ offset: index * ITEM_HEIGHT, animated: true });
            }}
          >
            <Text style={[styles.pickerItemText, isSelected && styles.pickerItemTextSelected]}>
              {labelKey ? item[labelKey] : item}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

export default function SellProduceScreen({ navigation }) {
  const { currentUser } = useUser();
  const [vegType, setVegType] = useState('');
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [applyGroupOrder, setApplyGroupOrder] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [customDiscount, setCustomDiscount] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [imageUri, setImageUri] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [farmId, setFarmId] = useState(null);

  // Date picker state
  const today = new Date();
  const currentYear = today.getFullYear();
  const YEARS = Array.from({ length: 6 }, (_, i) => currentYear + i);
  const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerDay, setPickerDay] = useState(today.getDate() - 1);       // index
  const [pickerMonth, setPickerMonth] = useState(today.getMonth());       // index
  const [pickerYear, setPickerYear] = useState(0);                        // index in YEARS
  const [harvestDate, setHarvestDate] = useState('');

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

  const confirmDate = () => {
    const day = DAYS[pickerDay];
    const isoDate = `${YEARS[pickerYear]}-${String(pickerMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setHarvestDate(isoDate);
    setShowDatePicker(false);
  };

  const displayDate = () => {
    if (!harvestDate) return '';
    const [y, m, d] = harvestDate.split('-');
    return `${parseInt(d)} ${THAI_MONTHS[parseInt(m) - 1]} ${parseInt(y) + 543}`;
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
        const base64 = await FileSystem.readAsStringAsync(imageUri, { encoding: 'base64' });
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, decode(base64), { contentType: `image/${ext}` });
        if (!uploadError) {
          const { data: urlData } = supabase.storage.from('product-images').getPublicUrl(fileName);
          imageUrl = urlData.publicUrl;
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
      navigation.navigate('SaleConfirmed', { name: vegType.trim(), qty, price, imageUri, harvestDate });
    } catch (err) {
      Alert.alert('เกิดข้อผิดพลาด', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ลงขายสินค้า</Text>
      </View>

      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>รายละเอียดสินค้า</Text>

        {/* ชื่อสินค้า */}
        <Text style={styles.label}>ชื่อสินค้า</Text>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="เช่น มะม่วงน้ำดอกไม้, ผักบุ้ง"
            placeholderTextColor={GRAY}
            value={vegType}
            onChangeText={setVegType}
            style={styles.input}
          />
        </View>

        {/* ปริมาณ + วันเก็บเกี่ยว */}
        <View style={styles.twoCol}>
          <View style={styles.halfField}>
            <Text style={styles.label}>ปริมาณ (กก.)</Text>
            <View style={styles.inputBox}>
              <TextInput
                placeholder="เช่น 50"
                placeholderTextColor={GRAY}
                value={qty}
                onChangeText={setQty}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>วันเก็บเกี่ยว</Text>
            <TouchableOpacity style={styles.dateBox} onPress={() => setShowDatePicker(true)}>
              <Text style={harvestDate ? styles.dateText : styles.datePlaceholder}>
                {harvestDate ? displayDate() : 'เลือกวันที่'}
              </Text>
              <Ionicons name="calendar-outline" size={18} color={GREEN} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ราคา */}
        <Text style={styles.label}>ราคาต่อกิโลกรัม (บาท)</Text>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="0.00"
            placeholderTextColor={GRAY}
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
            style={styles.input}
          />
        </View>

        {/* รายละเอียด */}
        <Text style={styles.label}>รายละเอียดสินค้า</Text>
        <View style={[styles.inputBox, { paddingVertical: 12 }]}>
          <TextInput
            placeholder="บอกรายละเอียดเพิ่มเติม เช่น ปลอดสารพิษ, เก็บสด"
            placeholderTextColor={GRAY}
            value={description}
            onChangeText={setDescription}
            style={[styles.input, { minHeight: 60 }]}
            multiline
          />
        </View>

        {/* กลุ่มออเดอร์ */}
        <TouchableOpacity style={styles.groupOrderRow} onPress={() => setApplyGroupOrder(v => !v)} activeOpacity={0.7}>
          <MaterialIcons name="group-add" size={22} color="#1A1A1A" style={{ marginRight: 10 }} />
          <Text style={styles.groupOrderText}>เปิดรับออเดอร์แบบกลุ่ม</Text>
          <View style={[styles.checkbox, applyGroupOrder && styles.checkboxChecked]}>
            {applyGroupOrder && <AntDesign name="check" size={14} color="#fff" />}
          </View>
        </TouchableOpacity>

        {/* ส่วนลด */}
        <Text style={styles.label}>ส่วนลด</Text>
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
            style={[styles.discountBtn, selectedDiscount === 'custom' && styles.discountBtnActive]}
            onPress={() => setShowCustomModal(true)}
          >
            <Text style={[styles.discountBtnText, selectedDiscount === 'custom' && styles.discountBtnTextActive]}>
              {selectedDiscount === 'custom' && customDiscount ? `${customDiscount}%` : 'กำหนดเอง'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Modal ส่วนลดกำหนดเอง */}
        <Modal visible={showCustomModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>กำหนดส่วนลดเอง</Text>
              <View style={styles.modalInputBox}>
                <TextInput
                  placeholder="เช่น 25"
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
                  <Text style={styles.modalCancelText}>ยกเลิก</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalConfirm}
                  onPress={() => {
                    if (customDiscount) setSelectedDiscount('custom');
                    setShowCustomModal(false);
                  }}
                >
                  <Text style={styles.modalConfirmText}>ยืนยัน</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Modal เลือกวันที่ */}
        <Modal visible={showDatePicker} transparent animationType="slide">
          <View style={styles.dateModalOverlay}>
            <View style={styles.dateModalBox}>
              <View style={styles.dateModalHeader}>
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Text style={styles.dateModalCancel}>ยกเลิก</Text>
                </TouchableOpacity>
                <Text style={styles.dateModalTitle}>เลือกวันที่</Text>
                <TouchableOpacity onPress={confirmDate}>
                  <Text style={styles.dateModalConfirm}>ตกลง</Text>
                </TouchableOpacity>
              </View>

              {/* แถวหัวข้อคอลัมน์ */}
              <View style={styles.pickerLabelsRow}>
                <View style={styles.pickerCol}>
                  <Text style={styles.pickerColLabel}>วัน</Text>
                </View>
                <View style={[styles.pickerCol, { flex: 2 }]}>
                  <Text style={styles.pickerColLabel}>เดือน</Text>
                </View>
                <View style={styles.pickerCol}>
                  <Text style={styles.pickerColLabel}>ปี (พ.ศ.)</Text>
                </View>
              </View>

              {/* FlatList columns + highlight ในกรอบเดียวกัน */}
              <View style={{ position: 'relative' }}>
                <View style={styles.pickerRow}>
                  <View style={styles.pickerCol}>
                    <PickerColumn
                      data={DAYS}
                      selectedIndex={pickerDay}
                      onSelect={setPickerDay}
                    />
                  </View>
                  <View style={[styles.pickerCol, { flex: 2 }]}>
                    <PickerColumn
                      data={THAI_MONTHS}
                      selectedIndex={pickerMonth}
                      onSelect={setPickerMonth}
                    />
                  </View>
                  <View style={styles.pickerCol}>
                    <PickerColumn
                      data={YEARS.map(y => y + 543)}
                      selectedIndex={pickerYear}
                      onSelect={setPickerYear}
                    />
                  </View>
                </View>
                {/* เส้นไฮไลท์ตรงกลาง — top = 2 items จากบน */}
                <View pointerEvents="none" style={styles.pickerHighlight} />
              </View>
            </View>
          </View>
        </Modal>

        {/* เลือกรูป */}
        <TouchableOpacity style={styles.dropBox} onPress={pickImage}>
          <View style={styles.dropInner}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.dropImage} />
            ) : (
              <>
                <View style={styles.dropIconCircle}>
                  <Ionicons name="cloud-upload-outline" size={28} color="white" />
                </View>
                <Text style={styles.dropLabel}>แตะเพื่อเลือกรูปสินค้า</Text>
                <Text style={[styles.dropLabel, { fontSize: 12, color: GRAY, marginTop: 4 }]}>JPG, PNG ขนาดไม่เกิน 5MB</Text>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* ปุ่มลงขาย */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={submitting}>
          {submitting
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.submitBtnText}>ลงขายสินค้า  →</Text>
          }
        </TouchableOpacity>
        <Text style={styles.secureNote}>🔒 ธุรกรรมปลอดภัยและได้รับการรับรอง</Text>

        <View style={{ height: 100 }} />
      </ScrollView>

      <SellerBottomNav activeTab="SellProduce" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingTop: 12, paddingBottom: 12, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 20, marginTop: 8 },
  label: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  inputBox: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 0, height: 52, justifyContent: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  input: { fontSize: 15, color: '#1A1A1A', height: 52 },
  twoCol: { flexDirection: 'row', gap: 10 },
  halfField: { flex: 1 },

  // Date picker button
  dateBox: {
    backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 0,
    height: 52, marginBottom: 16, borderWidth: 1, borderColor: '#E0E0E0',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  dateText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  datePlaceholder: { fontSize: 14, color: GRAY },

  // Date Modal
  dateModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  dateModalBox: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 30 },
  dateModalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dateModalTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  dateModalCancel: { fontSize: 15, color: GRAY },
  dateModalConfirm: { fontSize: 15, color: GREEN, fontWeight: '700' },
  pickerLabelsRow: { flexDirection: 'row', paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4 },
  pickerRow: { flexDirection: 'row', paddingHorizontal: 12 },
  pickerCol: { flex: 1, alignItems: 'center' },
  pickerColLabel: { fontSize: 12, color: GRAY, fontWeight: '600', textAlign: 'center' },
  pickerItem: { height: ITEM_HEIGHT, justifyContent: 'center', alignItems: 'center', width: '100%' },
  pickerItemSelected: {},
  pickerItemText: { fontSize: 16, color: '#9CA3AF' },
  pickerItemTextSelected: { fontSize: 18, color: '#1A1A1A', fontWeight: '700' },
  pickerHighlight: {
    position: 'absolute', left: 12, right: 12,
    top: ITEM_HEIGHT * 2,   // ตรงกับ item กลางของ FlatList พอดี
    height: ITEM_HEIGHT,
    borderTopWidth: 1.5, borderBottomWidth: 1.5, borderColor: GREEN,
  },

  // Image drop
  dropBox: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1.5, borderColor: GREEN, borderStyle: 'dashed', marginBottom: 20, padding: 16 },
  dropInner: { backgroundColor: BG, borderRadius: 12, height: 140, alignItems: 'center', justifyContent: 'center' },
  dropIconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  dropLabel: { fontSize: 14, color: '#444', fontWeight: '500' },
  dropImage: { width: '100%', height: 140, borderRadius: 12, resizeMode: 'cover' },

  // Submit
  submitBtn: { backgroundColor: GREEN, borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginBottom: 10 },
  submitBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secureNote: { textAlign: 'center', color: GRAY, fontSize: 13 },

  // Group Order
  groupOrderRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, marginBottom: 20, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, borderWidth: 1, borderColor: '#E0E0E0' },
  groupOrderText: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: '#C0C0C0', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxChecked: { backgroundColor: GREEN, borderColor: GREEN },

  // Discount
  discountRow: { flexDirection: 'row', gap: 8, marginBottom: 20, flexWrap: 'wrap' },
  discountBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: GREEN, backgroundColor: '#fff' },
  discountBtnActive: { backgroundColor: GREEN },
  discountBtnText: { fontSize: 14, fontWeight: '600', color: GREEN },
  discountBtnTextActive: { color: '#fff' },

  // Custom discount modal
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
