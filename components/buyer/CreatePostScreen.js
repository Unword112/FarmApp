import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView,
} from 'react-native';
import BuyerBottomNav from '../shared/BuyerBottomNav';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

const TAGS = ['Tips', 'Market Trends', 'Pest Control'];

export default function CreatePostScreen({ navigation }) {
  const [content, setContent] = useState('');
  const [selectedTag, setSelectedTag] = useState('Market Trends');

  return (
    <View style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.navigate('Social')}>
          <Text style={styles.closeBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Create Post</Text>
        <TouchableOpacity style={styles.postBtn}>
          <Text style={styles.postBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Text area */}
        <View style={styles.card}>
          <View style={styles.inputRow}>
            <View style={styles.avatarCircle} />
            <TextInput
              style={styles.textInput}
              placeholder="What's happening on your farm?"
              placeholderTextColor={GRAY}
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.mediaRow}>
            <TouchableOpacity style={styles.mediaBtn}>
              <Text style={styles.mediaIcon}>🖼  </Text>
              <Text style={styles.mediaText}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mediaBtn}>
              <Text style={styles.mediaIcon}>🎥  </Text>
              <Text style={styles.mediaText}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emojiBtn}>
              <Text style={{ fontSize: 24 }}>😊</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tag Category */}
        <View style={styles.tagSection}>
          <View style={styles.tagHeader}>
            <Text style={styles.tagIcon}>🏷</Text>
            <Text style={styles.tagTitle}>Tag Category</Text>
          </View>
          <View style={styles.tagRow}>
            {TAGS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[styles.tagChip, selectedTag === tag && styles.tagChipActive]}
                onPress={() => setSelectedTag(tag)}
              >
                <Text style={[styles.tagText, selectedTag === tag && styles.tagTextActive]}>
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIcon}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>i</Text>
            </View>
            <Text style={styles.infoTitle}>Posting to Community Feed</Text>
          </View>
          <Text style={styles.infoText}>
            Your update will be visible to all members.{'\n'}
            Tagging helps other farmers find your expert advice faster.
          </Text>
        </View>
      </ScrollView>

      <BuyerBottomNav navigation={navigation} activeTab="Social" />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 44, paddingBottom: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  closeBtn: { fontSize: 22, color: '#1A1A1A' },
  topTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  postBtn: { backgroundColor: GREEN, borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  postBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  scroll: { flex: 1, padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatarCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E8F5E9', marginRight: 12 },
  textInput: { flex: 1, fontSize: 16, color: '#1A1A1A', minHeight: 100 },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 12 },
  mediaRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mediaBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  mediaIcon: { fontSize: 16 },
  mediaText: { color: GREEN, fontWeight: '600', fontSize: 14 },
  emojiBtn: { marginLeft: 'auto' },
  tagSection: { marginBottom: 16 },
  tagHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  tagIcon: { fontSize: 20, marginRight: 6 },
  tagTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  tagRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  tagChip: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#fff' },
  tagChipActive: { borderColor: GREEN, backgroundColor: '#E8F5E9' },
  tagText: { fontSize: 14, color: '#1A1A1A' },
  tagTextActive: { color: GREEN, fontWeight: '600' },
  infoCard: { backgroundColor: '#E8F5E9', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#C8E6C9' },
  infoHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  infoIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  infoTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  infoText: { fontSize: 13, color: '#444', lineHeight: 20 },
});
