import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GREEN = '#4CAF50';
const GRAY = '#888';
const RED = '#E53935';
const BG = '#F5F5F5';

export default function SignUpScreen({ navigation }) {
  const [agreed, setAgreed] = useState(false);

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

        {[
          { label: '*Full Name', placeholder: 'e.g. John Doe', required: true },
          { label: '*Phone Number', placeholder: 'e.g. +1 555-0123', keyboardType: 'phone-pad', required: true },
          { label: '*Email', placeholder: 'e.g. John_D@gmail.com', keyboardType: 'email-address', required: true },
          { label: 'Farm Name', placeholder: 'e.g. Green Valley Farm' },
          { label: '*Location', placeholder: 'e.g. Springfield, IL', required: true },
        ].map((field) => (
          <View key={field.label} style={styles.fieldGroup}>
            <Text style={styles.label}>
              {field.required && <Text style={{ color: RED }}>*</Text>}
              {field.label.replace('*', '')}
            </Text>
            <View style={styles.inputBox}>
              <TextInput
                placeholder={field.placeholder}
                placeholderTextColor={GRAY}
                keyboardType={field.keyboardType || 'default'}
                style={styles.input}
                autoCapitalize="none"
              />
            </View>
          </View>
        ))}

        {/* Terms */}
        <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(!agreed)}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            <Text style={{ color: GREEN, fontWeight: '700' }}>Terms of Service{'\n'}</Text>
            I agree to the  and .
          </Text>
        </TouchableOpacity>

        {/* Create Account */}
        <TouchableOpacity style={styles.createBtn} onPress={() => navigation.navigate('BuyerHome')}>
          <Text style={styles.createBtnText}>Create Account  →</Text>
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
