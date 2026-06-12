import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Header from '../components/Header';

export default function DashboardScreen({ navigate, language, setLanguage }) {
  const isEn = language === 'EN';

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} title={isEn ? "Seller Hub" : "विक्रेता हब"} />
      
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={styles.welcomeTitle}>{isEn ? 'Seller Hub.' : 'विक्रेता हब।'}</Text>
        
        <View style={styles.grid}>
          <View style={styles.metricCard}>
            <Text style={styles.iconGraphic}>📦</Text>
            <Text style={styles.metricLabel}>{isEn ? 'Listings' : 'सूचीहरू'}</Text>
            <Text style={styles.metricVal}>12 <Text style={styles.subVal}>Active</Text></Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.iconGraphic}>🛍️</Text>
            <Text style={styles.metricLabel}>{isEn ? 'Sold' : 'बिक्री भयो'}</Text>
            <Text style={styles.metricVal}>4 <Text style={styles.subVal}>Items</Text></Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.iconGraphic}>💼</Text>
            <Text style={styles.metricLabel}>{isEn ? 'Balance' : 'बाँकी मौज्दात'}</Text>
            <Text style={styles.metricVal}>रू २५,०००</Text>
            <Text style={styles.escrowSub}>Held (Escrow)</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.iconGraphic}>💬</Text>
            <Text style={styles.metricLabel}>{isEn ? 'Chat' : 'च्याट'}</Text>
            <Text style={styles.metricVal}>3 <Text style={styles.subVal}>New</Text></Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Circle Button */}
      <TouchableOpacity style={styles.fabButton} activeOpacity={0.85}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Navigation Deck */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Home')}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>{isEn ? 'Home' : 'गृह'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Dashboard')}>
          <Text style={styles.navIcon}>📊</Text>
          <Text style={styles.navText}>{isEn ? 'Dashboard' : 'ड्यासबोर्ड'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigate('Chat')}>
          <Text style={styles.navIcon}>💬</Text>
          <Text style={styles.navText}>{isEn ? 'Chat' : 'च्याट'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  body: { padding: 20, paddingBottom: 100 },
  welcomeTitle: { fontSize: 32, fontWeight: '800', color: '#0A2540', marginBottom: 25, letterSpacing: -0.5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  metricCard: { backgroundColor: '#FFFFFF', width: '48%', borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.03, shadowRadius: 10, elevation: 2 },
  iconGraphic: { fontSize: 22, marginBottom: 12 },
  metricLabel: { fontSize: 13, fontWeight: '600', color: '#718096', marginBottom: 4 },
  metricVal: { fontSize: 18, fontWeight: '800', color: '#0A2540' },
  subVal: { fontSize: 11, color: '#4A5568', fontWeight: '500' },
  escrowSub: { fontSize: 10, color: '#E67E22', fontWeight: '700', marginTop: 2 },
  fabButton: { position: 'absolute', bottom: 85, alignSelf: 'center', backgroundColor: '#3A7D8C', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', shadowColor: '#3A7D8C', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 4 },
  fabText: { color: '#FFFFFF', fontSize: 28, fontWeight: '300', marginTop: -2 },
  navBar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#FFFFFF', height: 64, borderTopWidth: 1, borderColor: '#E2E8F0', position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center' },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 18, marginBottom: 2 },
  navText: { fontSize: 10, fontWeight: '700', color: '#4A5568' }
});