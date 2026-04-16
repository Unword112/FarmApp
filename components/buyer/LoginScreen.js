import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useUser } from '../../context/UserContext';

const GREEN = '#17CF26';
const GRAY = '#4B4B4B';
const BG = '#F9FAFB';

export default function LoginScreen({ navigation }) {
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { setCurrentUser } = useUser();

  const handleSendCode = async () => {
    /*if (!input.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกอีเมลหรือเบอร์โทร');
      return;
    }

    setLoading(true);
    const isEmail = input.includes('@');
    
    const { error } = await supabase.auth.signInWithOtp({
      [isEmail ? 'email' : 'phone']: input.trim(),
    });

    setLoading(false);

    if (error) {
      Alert.alert('ผิดพลาด', error.message);
    } else {
      Alert.alert('สำเร็จ', 'รหัส OTP ถูกส่งไปแล้ว กรุณาตรวจสอบข้อความของคุณ');
    }*/
  };

  /*const handleLogin = async () => {
    if (!input.trim() || !code.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    setLoading(true);
    const isEmail = input.includes('@');

    // ยืนยันรหัส OTP
    const { data, error } = await supabase.auth.verifyOtp({
      [isEmail ? 'email' : 'phone']: input.trim(),
      token: code.trim(),
      type: 'email',
    });

    if (error) {
      setLoading(false);
      Alert.alert('ผิดพลาด', 'รหัส OTP ไม่ถูกต้องหรือหมดอายุ');
      return;
    }

    const { data: profile } = await supabase
      .from('users')
      .select('*')
      .or(`email.eq.${input.trim()},phone.eq.${input.trim()}`)
      //.eq('id', data.user.id)
      .single();

    setLoading(false);
    
    if (profile) {
      setCurrentUser(profile);
      navigation.navigate('BuyerHome');
    } else {
      navigation.navigate('SignUp', { userId: data.user.id });
    }
  };*/

  const handleLogin = async () => {
    if (!input.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกอีเมลหรือเบอร์โทร');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .or(`email.eq.${input.trim()},phone.eq.${input.trim()}`)
      .single();
    setLoading(false);

    if (error || !data) {
      Alert.alert('ไม่พบข้อมูล', 'ไม่พบอีเมลหรือเบอร์โทรนี้ในระบบ');
      return;
    }

    setCurrentUser(data);
    navigation.navigate('BuyerHome', { currentUser: data });
  };

  return (
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.title}>Login to Market</Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={{ fontSize: 28 }}>👤</Text>
          </View>
        </View>

        {/* Email Input Card */}
        <View style={styles.card}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Email or phone number"
              placeholderTextColor={GRAY}
              value={input}
              onChangeText={setInput}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Code Input Card */}
        <View style={styles.card}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter Code (OTP)"
              placeholderTextColor={GRAY}
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
            />
          </View>
          <TouchableOpacity style={styles.sendCodeBtn} onPress={handleSendCode}>
            <Text style={styles.sendCodeText}>Send Code</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.loginBtnText}>Login Now  →</Text>
          }
        </TouchableOpacity>

        {/* Create Account Card */}
        <TouchableOpacity style={styles.createCard} onPress={() => navigation.navigate('SignUp')}>
          <View style={styles.createIcon}>
            <Ionicons name="person-add" size={42} color={GREEN}></Ionicons>
          </View>
          <Text style={styles.newHere}>New here?</Text>
          <Text style={styles.createAccount}>Create Account</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.support}>Need help? Call support at 1-800-FARM-HELP</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 24, paddingTop: 44 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 35, paddingTop: 35 },
  welcome: { fontSize: 16, color: GRAY },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A1A1A', lineHeight: 38 },
  avatarCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#EEEEEE', alignItems: 'center', justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff', borderRadius: 16,
    borderWidth: 0.2, borderColor: '#E0E0E0',
    padding: 16, marginBottom: 16,
    elevation: 1,
  },
  inputWrapper: {
    backgroundColor: '#F9FAFB', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14,
  },
  input: { fontSize: 16, color: '#475569' },
  sendCodeBtn: { alignSelf: 'flex-end', marginTop: 12 },
  sendCodeText: { color: '#1A1A1A', fontWeight: '600', fontSize: 15, textDecorationLine: 'underline' },
  loginBtn: {
    backgroundColor: GREEN, borderRadius: 30,
    paddingVertical: 16, alignItems: 'center', marginBottom: 24,
  },
  loginBtnText: { color: '#fff', fontWeight: '700', fontSize: 17 },
  createCard: {
    backgroundColor: '#fff', borderRadius: 16,
    borderWidth: 1, borderColor: '#E0E0E0',
    padding: 32, alignItems: 'center', marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  createIcon: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#e6fce8', borderRadius: 50, width: 70, height: 70, marginBottom: 20 },
  newHere: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  createAccount: { fontSize: 16, color: GREEN, fontWeight: '600', marginTop: 4 },
  support: { textAlign: 'center', color: GREEN, fontSize: 13 },
});
