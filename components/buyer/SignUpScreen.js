import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#4CAF50';
const GRAY = '#888';
const RED = '#E53935';
const BG = '#F5F5F5';

export default function SignUpScreen({ navigation }) {
  const { setCurrentUser } = useUser();
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    farmName: '',
    location: '',
  });

  const updateForm = (key, value) => setForm({ ...form, [key]: value });

  const handleSignUp = async () => {
    // Validation เบื้องต้น
    if (!form.fullName || !form.phone || !form.email || !form.location) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกข้อมูลในช่องที่มี * ให้ครบถ้วน');
      return;
    }
    if (!agreed) {
      Alert.alert('Terms of Service', 'กรุณายอมรับเงื่อนไขการใช้งาน');
      return;
    }

    setLoading(true);

    try {
      // ขั้นตอนที่ 1: สร้าง User ใน Supabase Auth (แบบ OTP)
      const { data: authData, error: authError } = await supabase.auth.signInWithOtp({
        email: form.email.trim(),
      });

      if (authError) throw authError;

      // ขั้นตอนที่ 2: บันทึกโปรไฟล์ลงตาราง users (ใช้ Email เป็นตัวเชื่อมชั่วคราว หรือใช้ ID ถ้ามี)
      // หมายเหตุ: ในระบบ OTP ของ Supabase, user id จะเกิดขึ้นจริงเมื่อ verify otp สำเร็จ
      // แต่ในที่นี้เราจะ insert ข้อมูลรอไว้ก่อน หรือรอสมัครหลัง verify ก็ได้
      // เพื่อความง่าย เราจะใช้แนวทาง "Insert ข้อมูลลงตาราง users ของเราตรงๆ"
      
      const { data: newUser, error: dbError } = await supabase
        .from('users')
        .insert([{
          full_name: form.fullName,
          email: form.email.trim(),
          phone: form.phone,
          user_type: 'both',
          active_role: 'buyer',
          is_verified: false,
          // farm_name: form.farmName (ถ้าในตาราง users มีคอลัมน์นี้)
        }])
        .select()
        .single();

      if (dbError) throw dbError;

      Alert.alert(
        'สมัครสมาชิกสำเร็จ',
        'กรุณาตรวจสอบอีเมลของคุณเพื่อยืนยันตัวตน',
        [{ text: 'ตกลง', onPress: () => navigation.navigate('Login') }]
      );

    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', error.message);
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
        <Text style={styles.topTitle}>Sign Up</Text>
        <View style={{ width: 32 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create Your{'\n'}Account</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>Full Name</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="e.g. John Doe"
              value={form.fullName}
              onChangeText={(v) => updateForm('fullName', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>Phone Number</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="e.g. 0812345678"
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(v) => updateForm('phone', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>Email</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="e.g. john@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={(v) => updateForm('email', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Farm Name</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="e.g. Green Valley Farm"
              value={form.farmName}
              onChangeText={(v) => updateForm('farmName', v)}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}><Text style={{ color: RED }}>*</Text>Location</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="e.g. Bangkok, Thailand"
              value={form.location}
              onChangeText={(v) => updateForm('location', v)}
              style={styles.input}
            />
          </View>
        </View>

        {/* Terms */}
        <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(!agreed)}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the <Text style={{ color: GREEN, fontWeight: '700' }}>Terms of Service</Text> and Privacy Policy.
          </Text>
        </TouchableOpacity>

        {/* Create Account Button */}
        <TouchableOpacity style={styles.createBtn} onPress={handleSignUp} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.createBtnText}>Create Account  →</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}>
            Already have an account?<Text style={{ color: GREEN, fontWeight: '700' }}> Log In</Text>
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
