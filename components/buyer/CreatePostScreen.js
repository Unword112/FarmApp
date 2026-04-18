import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Linking,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Video, ResizeMode } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';

import { useUser } from '../../context/UserContext';

const TAG_OPTIONS = ['Tips', 'Market Trends', 'Pest Control', 'Group Order'];

const CreatePostScreen = ({ route, navigation }) => {
  const { currentUser } = useUser();

  const [postText, setPostText] = useState("");
  const [mediaUri, setMediaUri] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [mediaAsset, setMediaAsset] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [selectedTag, setSelectedTag] = useState(TAG_OPTIONS[0]);
  const [isPosting, setIsPosting] = useState(false);

  const pickMedia = async (type) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'ต้องขออนุญาต',
        'แอปจำเป็นต้องเข้าถึงคลังภาพของคุณเพื่ออัปโหลดรูป/วิดีโอ กรุณาเปิดสิทธิ์ในตั้งค่า',
        [
          { text: 'ยกเลิก', style: 'cancel' },
          { text: 'เปิดการตั้งค่า', onPress: () => Linking.openSettings() }
        ]
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: type === 'video' ? ImagePicker.MediaTypeOptions.Videos : ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const selectedAsset = result.assets[0];
      setMediaUri(selectedAsset.uri);
      setMediaType(selectedAsset.type);
      setMediaAsset(selectedAsset);
    }
  };

  const handlePost = async () => {
    if (postText.trim() === "" && !mediaUri) return;

    if (selectedTag === 'Group Order' && !selectedProductId) {
      Alert.alert('แจ้งเตือน', 'กรุณาเลือกสินค้าที่ต้องการเปิดกลุ่มออเดอร์');
      return;
    }

    if (!currentUser || !currentUser.id) {
      Alert.alert('แจ้งเตือน', 'กรุณาเข้าสู่ระบบก่อนทำการโพสต์');
      return;
    }

    setIsPosting(true);
    let publicMediaUrl = null;

    if (mediaUri) {
      try {
        const response = await fetch(mediaUri);
        const arrayBuffer = await response.arrayBuffer();

        const assetFileName = mediaAsset?.fileName || mediaUri.split('/').pop() || '';
        const matchedExt = assetFileName.match(/\.([a-zA-Z0-9]+)(?:\?|$)/);
        const fileExt = matchedExt?.[1]?.toLowerCase() || (mediaType === 'video' ? 'mp4' : 'jpg');
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 10)}.${fileExt}`;
        const fileContentType =
          mediaAsset?.mimeType ||
          (mediaType === 'video'
            ? fileExt === 'mov'
              ? 'video/quicktime'
              : 'video/mp4'
            : fileExt === 'png'
              ? 'image/png'
              : 'image/jpeg');

        const { error: uploadError } = await supabase.storage
          .from('post-media')
          .upload(fileName, arrayBuffer, {
            contentType: fileContentType,
            upsert: false,
          });

        if (uploadError) {
          console.error("Upload Error:", uploadError);
          Alert.alert('อัปโหลดไฟล์ไม่สำเร็จ', uploadError.message);
          setIsPosting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from('post-media')
          .getPublicUrl(fileName);

        publicMediaUrl = publicUrlData.publicUrl;
      } catch (error) {
        console.error("Processing Error:", error);
        Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถเตรียมไฟล์เพื่ออัปโหลดได้');
        setIsPosting(false);
        return;
      }
    }

    const payload = {
      content: postText,
      tag: selectedTag,
      media_url: publicMediaUrl,
      media_type: mediaUri ? mediaType : null,
      user_id: currentUser.id,
      likes: 0,
      product_id: selectedProductId,
    };

    const { error: insertError } = await supabase
      .from('community_posts')
      .insert([payload]);

    setIsPosting(false);

    if (!insertError) {
      navigation.navigate('Discussion');
    } else {
      console.error("Insert Error:", insertError);
      Alert.alert('ไม่สามารถโพสต์ได้', insertError.message);
    }
  };

  const fetchGroupProducts = async () => {
    setIsLoadingProducts(true);
    const { data, error } = await supabase
      .from('products')
      .select('id, name, price, price_unit, image_url')
      .eq('is_group_order', true)
      .eq('is_active', true);

    if (!error && data) {
      setProducts(data);
    }
    setIsLoadingProducts(false);
  };

  useEffect(() => {
    if (selectedTag === 'Group Order') {
      fetchGroupProducts();
    } else {
      setSelectedProductId(null);
    }
  }, [selectedTag]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} disabled={isPosting}>
          <Ionicons name="close" size={28} color="#64748b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>

        <TouchableOpacity
          style={[styles.postButton, isPosting && { backgroundColor: '#94a3b8' }]}
          onPress={handlePost}
          disabled={isPosting}
        >
          {isPosting ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.postButtonText}>Post</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.composerCard}>
          <TextInput
            style={styles.textInput}
            placeholder="What's happening on your farm?"
            multiline
            value={postText}
            onChangeText={setPostText}
            editable={!isPosting}
          />
          {mediaUri && (
            <View style={styles.previewContainer}>
              {mediaType === 'video' ? (
                <Video
                  source={{ uri: mediaUri }}
                  style={styles.previewMedia}
                  useNativeControls
                  resizeMode={ResizeMode.COVER}
                  isLooping
                />
              ) : (
                <Image
                  source={{ uri: mediaUri }}
                  style={styles.previewMedia}
                />
              )}
              {!isPosting && (
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => {
                    setMediaUri(null);
                    setMediaType(null);
                    setMediaAsset(null);
                  }}
                >
                  <Text style={{ color: '#fff' }}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          <View style={styles.mediaRow}>
            <TouchableOpacity style={styles.mediaBtn} onPress={() => pickMedia('image')} disabled={isPosting}>
              <Ionicons name="image" size={20} color={isPosting ? "#94a3b8" : "#11d432"} />
              <Text style={[styles.mediaText, isPosting && { color: '#94a3b8' }]}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mediaBtn} onPress={() => pickMedia('video')} disabled={isPosting}>
              <Ionicons name="videocam" size={20} color={isPosting ? "#94a3b8" : "#11d432"} />
              <Text style={[styles.mediaText, isPosting && { color: '#94a3b8' }]}>Video</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tagSection}>
          <View style={styles.tagHeaderRow}>
            <Ionicons name="pricetag" size={18} color="#11d432" />
            <Text style={styles.sectionTitle}>Tag Category</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagScroll}>
            {TAG_OPTIONS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[styles.tagBadge, selectedTag === tag && styles.tagBadgeActive]}
                onPress={() => setSelectedTag(tag)}
                disabled={isPosting}
              >
                <Text style={[styles.tagText, selectedTag === tag && styles.tagTextActive]}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {selectedTag === 'Group Order' && (
            <View style={styles.productPickerSection}>
              <View style={styles.tagHeaderRow}>
                <Ionicons name="cart" size={18} color="#11d432" />
                <Text style={styles.sectionTitle}>Select Group Product</Text>
              </View>

              {isLoadingProducts ? (
                <ActivityIndicator size="small" color="#11d432" />
              ) : (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productScroll}>
                  {products.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.productCard, // ✅ ใช้ Style ใหม่ที่เป็นแบบ Card
                        selectedProductId === item.id && styles.productCardActive
                      ]}
                      onPress={() => setSelectedProductId(item.id)}
                      disabled={isPosting}
                    >
                      <Image
                        source={{ uri: item.image_url || 'https://via.placeholder.com/150' }}
                        style={styles.productCardImage}
                      />
                      <View style={styles.productCardInfo}>
                        <Text style={[styles.productItemText, selectedProductId === item.id && styles.productItemTextActive]} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text style={[styles.productPriceText, selectedProductId === item.id && styles.productPriceTextActive]}>
                          {item.price} ฿ / {item.price_unit}
                        </Text>
                      </View>

                      {selectedProductId === item.id && (
                        <View style={styles.checkBadge}>
                          <Ionicons name="checkmark-circle" size={20} color="#11d432" />
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                  {products.length === 0 && (
                    <Text style={{ color: '#94a3b8', fontSize: 13, paddingLeft: 4 }}>
                      No products available for group order.
                    </Text>
                  )}
                </ScrollView>
              )}
            </View>
          )}
        </View>

        <View style={styles.infoBox}>
          <View style={styles.infoTitleRow}>
            <Ionicons name="information-circle" size={20} color="#11d432" />
            <Text style={styles.infoTitle}>Posting to Community Feed</Text>
          </View>
          <Text style={styles.infoDesc}>
            Your update will be visible to all members. Tagging helps other farmers find your expert advice faster.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6' },
  header: { height: 65, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#e7faea' },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  postButton: { backgroundColor: '#11d432', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  postButtonText: { color: '#fff', fontWeight: '700' },
  scrollContent: { padding: 16 },
  composerCard: { backgroundColor: '#fff', borderRadius: 20, padding: 16, borderWidth: 1, borderColor: '#f3fcf4' },
  textInput: { fontSize: 18, minHeight: 100, textAlignVertical: 'top' },
  previewContainer: { marginTop: 15, position: 'relative' },
  previewMedia: { width: '100%', height: 200, borderRadius: 12 },
  removeBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.5)', width: 25, height: 25, borderRadius: 12.5, justifyContent: 'center', alignItems: 'center' },
  mediaRow: { flexDirection: 'row', gap: 10, marginTop: 15, borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 15 },
  mediaBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3fcf4', padding: 10, borderRadius: 10, gap: 5 },
  mediaText: { color: '#11d432', fontWeight: '600' },
  tagSection: { marginTop: 24 },
  tagHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12, paddingHorizontal: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  tagScroll: { gap: 10, paddingBottom: 5 },
  tagBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0' },
  tagBadgeActive: { backgroundColor: '#e7faea', borderColor: '#e7faea' },
  tagText: { color: '#475569', fontWeight: '600' },
  tagTextActive: { color: '#11d432' },
  infoBox: { marginTop: 24, backgroundColor: '#f3fcf4', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#c4f3ce' },
  infoTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  infoTitle: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  infoDesc: { fontSize: 13, color: '#475569', lineHeight: 20, paddingLeft: 28 },
  productPickerSection: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  productItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 8,
  },
  productItemActive: {
    borderColor: '#11d432',
    backgroundColor: '#f0fdf4',
  },
  productItemText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
  productItemTextActive: {
    color: '#11d432',
    fontWeight: '700',
  },
  productScroll: {
    paddingBottom: 10,
    paddingHorizontal: 4,
    gap: 12,
  },
  productCard: {
    width: 140,
    backgroundColor: '#fff',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    position: 'relative',
  },
  productCardActive: {
    borderColor: '#11d432',
    backgroundColor: '#f0fdf4',
  },
  productCardImage: {
    width: '100%',
    height: 90,
    backgroundColor: '#f8fafc',
  },
  productCardInfo: {
    padding: 8,
  },
  productItemText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
  productItemTextActive: {
    color: '#11d432',
  },
  productPriceText: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  productPriceTextActive: {
    color: '#15803d',
    fontWeight: '700',
  },
  checkBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
});

export default CreatePostScreen;
