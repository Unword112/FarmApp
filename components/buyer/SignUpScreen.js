import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../lib/supabase';

const GREEN = '#4CAF50';
const GRAY = '#888';
const RED = '#E53935';
const BG = '#F5F5F5';

export default function SignUpScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [wantFarm, setWantFarm] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    farmName: '',
    location: '',
  });

  const updateForm = (key, value) => setForm({ ...form, [key]: value });

  const handleSignUp = async () => {
    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const email = form.email.trim().toLowerCase();

    if (!fullName || !phone || !email || !form.location.trim()) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกข้อมูลในช่องที่มี * ให้ครบถ้วน');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert('อีเมลไม่ถูกต้อง', 'กรุณากรอกอีเมลให้ถูกต้อง');
      return;
    }

    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      Alert.alert('เบอร์โทรไม่ถูกต้อง', 'กรุณากรอกเบอร์โทรให้ถูกต้อง');
      return;
    }

    if (!agreed) {
      Alert.alert('Terms of Service', 'กรุณายอมรับเงื่อนไขการใช้งาน');
      return;
    }

    setLoading(true);

    try {
      const { data: existingUser, error: checkError } = await supabase
        .from('users')
        .select('id')
        .or(`email.eq.${email},phone.eq.${phone}`)
        .maybeSingle();

      if (checkError) throw checkError;

      if (existingUser) {
        Alert.alert('สมัครสมาชิกไม่ได้', 'อีเมลหรือเบอร์โทรนี้ถูกใช้งานแล้ว');
        return;
      }

      const avatarUrl = `https://api.dicebear.com/7.x/initials/png?seed=${encodeURIComponent(fullName)}&backgroundColor=4CAF50,1e95d4,FF6B35,9C27B0,F44336&backgroundType=solid&fontSize=40&fontWeight=700`;

      const { error: dbError } = await supabase
        .from('users')
        .insert([{
          full_name: fullName,
          email,
          phone,
          user_type: 'both',
          active_role: 'buyer',
          is_verified: false,
          avatar_url: avatarUrl,
        }]);

      if (dbError) throw dbError;

      Alert.alert(
        'สมัครสมาชิกสำเร็จ',
        'บัญชีของคุณถูกสร้างเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ',
        [{ text: 'ตกลง', onPress: () => navigation.navigate('Login') }]
      );
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', error.message || 'ไม่สามารถสมัครสมาชิกได้');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>สมัครสมาชิก</Text>
        <View style={{ width: 32 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>สร้างบัญชีของคุณ</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>ชื่อ-นามสกุล</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="เช่น สมชาย ใจดี"
              placeholderTextColor={GRAY}
              value={form.fullName}
              onChangeText={(v) => updateForm('fullName', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>เบอร์โทรศัพท์</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="เช่น 0812345678"
              placeholderTextColor={GRAY}
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(v) => updateForm('phone', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>อีเมล</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="เช่น john@email.com"
              placeholderTextColor={GRAY}
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={(v) => updateForm('email', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>ที่อยู่</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="เช่น กรุงเทพมหานคร"
              placeholderTextColor={GRAY}
              value={form.location}
              onChangeText={(v) => updateForm('location', v)}
              style={styles.input}
            />
          </View>
        </View>

        {/* Farm Checkbox */}
        <TouchableOpacity style={styles.farmCheckRow} onPress={() => setWantFarm(!wantFarm)}>
          <View style={[styles.checkbox, wantFarm && styles.checkboxChecked]}>
            {wantFarm && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
          </View>
          <Text style={styles.farmCheckLabel}>ต้องการสร้างฟาร์มของฉัน</Text>
        </TouchableOpacity>

        {wantFarm && (
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>ชื่อฟาร์ม</Text>
            <View style={styles.inputBox}>
              <TextInput
                placeholder="เช่น ฟาร์มสีเขียว"
                placeholderTextColor={GRAY}
                value={form.farmName}
                onChangeText={(v) => updateForm('farmName', v)}
                style={styles.input}
              />
            </View>
          </View>
        )}

        {/* Terms */}
        <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(!agreed)}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            ฉันยอมรับ <Text style={{ color: GREEN, fontWeight: '700' }}>เงื่อนไขการใช้งาน</Text> และนโยบายความเป็นส่วนตัว
          </Text>
        </TouchableOpacity>


        {/* Create Account Button */}
        <TouchableOpacity style={styles.createBtn} onPress={handleSignUp} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.createBtnText}>สร้างบัญชี  →</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}>
            มีบัญชีอยู่แล้ว?<Text style={{ color: GREEN, fontWeight: '700' }}> เข้าสู่ระบบ</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#E0E0E0',
  },
  back: { fontSize: 24, color: '#1A1A1A' },
  topTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scroll: { padding: 20 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 24 },
  fieldGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 6 },
  inputBox: {
    backgroundColor: BG, borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
  },
  input: { fontSize: 15, color: '#1A1A1A' },
  farmCheckRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  farmCheckLabel: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 24 },
  checkbox: {
    width: 22, height: 22, borderRadius: 4,
    borderWidth: 2, borderColor: '#CCC',
    alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 2,
  },
  checkboxChecked: { backgroundColor: GREEN, borderColor: GREEN },
  termsText: { flex: 1, fontSize: 14, color: '#444' },
  createBtn: {
    backgroundColor: GREEN, borderRadius: 30,
    paddingVertical: 16, alignItems: 'center', marginBottom: 20,
  },
  createBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  loginLink: { textAlign: 'center', fontSize: 14, color: GRAY },
});
