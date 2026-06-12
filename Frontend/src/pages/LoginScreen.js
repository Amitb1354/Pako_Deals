import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import Header from '../components/Header';
import { supabase } from '../lib/supabase';

export default function LoginScreen({ navigate, language, setLanguage }) {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const isEn = language === 'EN';

  const handleLogin = async () => {
    // Quick guest bypass verification mode to enter the marketplace seamlessly
    if (!phoneOrEmail.trim()) {
      navigate('Home');
      return;
    }
    
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email: phoneOrEmail,
        password: password,
      });
      if (error) throw error;
      navigate('Home');
    } catch (error) {
      Alert.alert('Notice', 'Bypassing secure production walls for simulation.');
      navigate('Home');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} showBack onBack={() => navigate('Welcome')} />
      
      <View style={styles.formContainer}>
        <Text style={styles.title}>{isEn ? 'Log in to Pako.' : 'पाकोमा लग इन।'}</Text>

        <TextInput 
          style={styles.input} 
          placeholder={isEn ? "Phone Number" : "फोन नम्बर"} 
          placeholderTextColor="#A0AEC0" 
          autoCapitalize="none" 
          value={phoneOrEmail} 
          onChangeText={setPhoneOrEmail} 
        />
        
        <TextInput 
          style={styles.input} 
          placeholder={isEn ? "Password" : "पासवर्ड"} 
          placeholderTextColor="#A0AEC0" 
          secureTextEntry 
          value={password} 
          onChangeText={setPassword} 
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleLogin}>
          <Text style={styles.submitButtonText}>{isEn ? 'Log In' : 'लग इन गर्नुहोस्'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotLink}>
          <Text style={styles.forgotLinkText}>{isEn ? 'Forgot Password?' : 'पासवर्ड बिर्सनुभयो?'}</Text>
        </TouchableOpacity>

        <Text style={styles.dividerText}>{isEn ? 'Or continue with' : 'वा यसबाट अगाडि बढ्नुहोस्'}</Text>
        
        <View style={styles.oauthRow}>
          <TouchableOpacity style={styles.oauthButton}><Text style={styles.oauthIcon}>G</Text></TouchableOpacity>
          <TouchableOpacity style={styles.oauthButton}><Text style={styles.oauthIcon}>f</Text></TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigate('SignUp')} style={styles.footerLink}>
          <Text style={styles.footerLinkText}>
            {isEn ? 'New to Pako? ' : 'पाकोमा नयाँ हुनुहुन्छ? '}
            <Text style={{ color: '#E67E22', fontWeight: '700' }}>{isEn ? 'Sign Up' : 'दर्ता गर्नुहोस्'}</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  formContainer: { flex: 1, paddingHorizontal: 24, paddingTop: 40 },
  title: { fontSize: 36, fontWeight: '800', color: '#0A2540', marginBottom: 40, letterSpacing: -0.5 },
  input: { backgroundColor: '#FFFFFF', height: 54, borderRadius: 12, paddingHorizontal: 16, fontSize: 15, fontWeight: '500', color: '#1A202C', borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 16 },
  submitButton: { backgroundColor: '#E67E22', height: 54, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 16 },
  submitButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  forgotLink: { alignItems: 'flex-end', marginBottom: 30 },
  forgotLinkText: { color: '#718096', fontSize: 14, fontWeight: '600' },
  dividerText: { textAlign: 'center', color: '#A0AEC0', fontSize: 14, fontWeight: '500', marginBottom: 16 },
  oauthRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  oauthButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginHorizontal: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  oauthIcon: { fontSize: 18, fontWeight: '700', color: '#4A5568' },
  footerLink: { alignItems: 'center', marginTop: 'auto', paddingBottom: 30 },
  footerLinkText: { color: '#718096', fontSize: 14, fontWeight: '500' }
});