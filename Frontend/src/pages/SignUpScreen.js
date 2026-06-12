import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import Header from '../components/Header';

export default function SignUpScreen({ navigate, language, setLanguage }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const isEn = language === 'EN';

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} showBack onBack={() => navigate('Welcome')} />
      
      <View style={styles.formContainer}>
        <Text style={styles.title}>{isEn ? 'Create Your\nAccount.' : 'नयाँ खाता\nखोल्नुहोस्।'}</Text>

        <TextInput style={styles.input} placeholder={isEn ? "Full Name" : "पूरा नाम"} placeholderTextColor="#A0AEC0" value={fullName} onChangeText={setFullName} />
        <TextInput style={styles.input} placeholder={isEn ? "Phone Number" : "फोन नम्बर"} placeholderTextColor="#A0AEC0" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <TextInput style={styles.input} placeholder={isEn ? "Password" : "पासवर्ड"} placeholderTextColor="#A0AEC0" secureTextEntry value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.submitButton} onPress={() => navigate('Login')}>
          <Text style={styles.submitButtonText}>{isEn ? 'Sign Up' : 'दर्ता गर्नुहोस्'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('Login')} style={styles.footerLink}>
          <Text style={styles.footerLinkText}>
            {isEn ? 'Already have an account? ' : 'पहिले नै खाता छ? '}
            <Text style={{ color: '#3A7D8C', fontWeight: '700' }}>{isEn ? 'Log In' : 'लग इन'}</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  formContainer: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  title: { fontSize: 36, fontWeight: '800', color: '#0A2540', lineHeight: 44, marginBottom: 30 },
  input: { backgroundColor: '#FFFFFF', height: 54, borderRadius: 12, paddingHorizontal: 16, fontSize: 15, fontWeight: '500', color: '#1A202C', borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 16 },
  submitButton: { backgroundColor: '#3A7D8C', height: 54, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 24 },
  submitButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  footerLink: { alignItems: 'center', marginTop: 'auto', paddingBottom: 30 },
  footerLinkText: { color: '#718096', fontSize: 14, fontWeight: '500' }
});