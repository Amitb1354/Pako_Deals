import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import Header from '../components/Header';

export default function ProductDetailScreen({ navigate, language, setLanguage, productId, setActiveChat }) {
  const [activeTab, setActiveTab] = useState('Details');
  const [escrowStatus, setEscrowStatus] = useState('Idle'); // Idle, Processing, Held
  const isEn = language === 'EN';

  // Local schema structural mapping to maintain decoupling
  const item = {
    title: 'iPhone 13 - उत्कृष्ट अवस्था',
    price: 64000,
    price_ne: '६४,०००',
    seller: 'रमेश श्रेष्ठ (Kathmandu)',
    rating: '⭐⭐⭐⭐⭐',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?q=80&w=600',
    description: 'Battery health 90%. No scratches, looks and works completely like brand new. Original box and cable included.'
  };

  const handleEscrowAction = () => {
    if (escrowStatus === 'Idle') {
      setEscrowStatus('Processing');
      setTimeout(() => setEscrowStatus('Held'), 1500);
    }
  };

  const getEscrowButtonText = () => {
    if (escrowStatus === 'Idle') return isEn ? 'Place Order (Escrow)' : 'अर्डर गर्नुहोस् (एस्क्रो)';
    if (escrowStatus === 'Processing') return isEn ? 'Securing Transaction...' : 'प्रक्रियामा छ...';
    return isEn ? '🔒 Funds Held in Escrow' : '🔒 रकम एस्क्रोमा सुरक्षित छ';
  };

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} showBack onBack={() => navigate('Home')} title="Product View" />
      
      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: item.image }} style={styles.heroImage} />
        
        <View style={styles.infoBlock}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemPrice}>रू {item.price_ne} <Text style={styles.subPrice}>/ Rs. {item.price.toLocaleString()}</Text></Text>
          <Text style={styles.sellerName}>👤 Seller: {item.seller}</Text>
          
          <View style={styles.ratingRow}>
            {styles.ratingRow && <Text style={styles.stars}>{item.rating}</Text>}
            <Text style={styles.ratingText}>User ratings</Text>
          </View>

          {/* Navigation Segments Tab Panel Layout */}
          <View style={styles.tabContainer}>
            {['Details', 'Seller Info', 'Reviews'].map((tab) => (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.tabContentContainer}>
            {activeTab === 'Details' && <Text style={styles.bodyParagraph}>{item.description}</Text>}
            {activeTab === 'Seller Info' && <Text style={styles.bodyParagraph}>Verified Top Seller. Member since 2023. Fast response rate.</Text>}
            {activeTab === 'Reviews' && <Text style={styles.bodyParagraph}>Positive transaction feedback (98%). Reliable shipping metrics.</Text>}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Context Action Deck */}
      <View style={styles.bottomCallToAction}>
        <TouchableOpacity 
          style={styles.chatActionBtn}
          onPress={() => {
            setActiveChat({ name: 'रमेश श्रेष्ठ' });
            navigate('Chat');
          }}
        >
          <Text style={styles.chatActionText}>{isEn ? 'Chat with Seller' : 'विक्रेतासँग च्याट'}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.escrowActionBtn, escrowStatus === 'Held' && styles.escrowHeldBtn]}
          onPress={handleEscrowAction}
          disabled={escrowStatus === 'Processing'}
        >
          <Text style={styles.escrowActionText}>{getEscrowButtonText()}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollBody: { paddingBottom: 100 },
  heroImage: { width: '100%', height: 260, backgroundColor: '#E2E8F0' },
  infoBlock: { padding: 20 },
  itemTitle: { fontSize: 22, fontWeight: '800', color: '#0A2540', marginBottom: 8 },
  itemPrice: { fontSize: 20, fontWeight: '800', color: '#E67E22', marginBottom: 12 },
  subPrice: { fontSize: 14, color: '#718096', fontWeight: '500' },
  sellerName: { fontSize: 13, fontWeight: '600', color: '#4A5568', marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EDF2F7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  stars: { fontSize: 12, marginRight: 6 },
  ratingText: { fontSize: 11, fontWeight: '700', color: '#718096' },
  tabContainer: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#E2E8F0', marginBottom: 15 },
  tabButton: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  tabButtonActive: { borderBottomWidth: 3, borderColor: '#3A7D8C' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#718096' },
  tabTextActive: { color: '#3A7D8C', fontWeight: '700' },
  tabContentContainer: { minHeight: 80 },
  bodyParagraph: { fontSize: 14, color: '#4A5568', lineHeight: 22, fontWeight: '500' },
  bottomCallToAction: { flexDirection: 'column', position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', padding: 16, borderTopWidth: 1, borderColor: '#E2E8F0' },
  chatActionBtn: { backgroundColor: '#3A7D8C', height: 46, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  chatActionText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  escrowActionBtn: { backgroundColor: '#E67E22', height: 46, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  escrowHeldBtn: { backgroundColor: '#2F855A' },
  escrowActionText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' }
});