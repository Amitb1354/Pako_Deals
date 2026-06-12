import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Header({ language, setLanguage, showBack, onBack, title }) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftRow}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backArrow}>◁</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.logoText}>
          {title ? title : <>Pako<Text style={{ color: '#E67E22' }}>.</Text></>}
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.langToggle} 
        activeOpacity={0.8}
        onPress={() => setLanguage(language === 'EN' ? 'NE' : 'EN')}
      >
        <Text style={styles.langText}>
          {language === 'EN' ? '文 EN' : '文 नेपाली'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#F8F9FA',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  backArrow: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0A2540',
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0A2540',
    letterSpacing: -0.5,
  },
  langToggle: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  langText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A5568',
  },
});