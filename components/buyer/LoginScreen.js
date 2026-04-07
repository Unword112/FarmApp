import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';

const GREEN = '#4CAF50';
const GRAY = '#888';
const BG = '#F5F5F5';

export default function LoginScreen({ navigate }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  return (
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.title}>Login to{'\n'}Market</Text>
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
              value={email}
              onChangeText={setEmail}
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
              placeholder="Enter Code"
              placeholderTextColor={GRAY}
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
            />
          </View>
          <TouchableOpacity style={styles.sendCodeBtn}>
            <Text style={styles.sendCodeText}>Send Code</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginBtn} onPress={() => navigate('BuyerHome')}>
          <Text style={styles.loginBtnText}>Login Now  →</Text>
        </TouchableOpacity>

        {/* Create Account Card */}
        <TouchableOpacity style={styles.createCard} onPress={() => navigate('SignUp')}>
          <Text style={styles.createIcon}>👤+</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 },
  welcome: { fontSize: 16, color: GRAY },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A1A1A', lineHeight: 38 },
  avatarCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#EEEEEE', alignItems: 'center', justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff', borderRadius: 16,
    borderWidth: 1, borderColor: '#E0E0E0',
    padding: 16, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  inputWrapper: {
    backgroundColor: BG, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14,
  },
  input: { fontSize: 16, color: '#1A1A1A' },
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
  createIcon: { fontSize: 40, marginBottom: 12, color: GREEN },
  newHere: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  createAccount: { fontSize: 16, color: GREEN, fontWeight: '600', marginTop: 4 },
  support: { textAlign: 'center', color: GREEN, fontSize: 13 },
});
