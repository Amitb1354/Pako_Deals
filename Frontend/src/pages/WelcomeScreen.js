import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Header from '../components/Header';

export default function WelcomeScreen({ navigate, language, setLanguage }) {
  const isEn = language === 'EN';

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} />
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Pako<Text style={styles.logoDot}>o</Text></Text>
          <View style={styles.chipGraphic} />
        </View>

        <Text style={styles.subtitle}>
          {isEn ? 'Welcome to Pako-\nYour Tech Hub.' : 'पाकोमा स्वागत छ-\nतपाईंको प्राविधिक हब।'}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          activeOpacity={0.9}
          onPress={() => navigate('SignUp')}
        >
          <Text style={styles.primaryButtonText}>{isEn ? 'Sign Up' : 'दर्ता गर्नुहोस्'}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton} 
          activeOpacity={0.9}
          onPress={() => navigate('Login')}
        >
          <Text style={styles.secondaryButtonText}>{isEn ? 'Log in' : 'लग इन गर्नुहोस्'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', justifyContent: 'space-between' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  logoContainer: { position: 'relative', marginBottom: 20, alignItems: 'center' },
  logoText: { fontSize: 56, fontWeight: '900', color: '#0A2540', letterSpacing: -1 },
  logoDot: { color: '#E67E22' },
  chipGraphic: { width: 40, height: 6, backgroundColor: '#3A7D8C', borderRadius: 3, marginTop: -4 },
  subtitle: { fontSize: 24, fontWeight: '700', color: '#2D3748', textAlign: 'center', lineHeight: 34, marginTop: 15 },
  buttonContainer: { paddingHorizontal: 24, paddingBottom: 50, alignItems: 'center' },
  primaryButton: { backgroundColor: '#3A7D8C', width: '100%', height: 54, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 12, shadowColor: '#3A7D8C', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondaryButton: { backgroundColor: '#E2E8F0', width: '100%', height: 54, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#CBD5E1' },
  secondaryButtonText: { color: '#0A2540', fontSize: 16, fontWeight: '700' }
});