import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  Dimensions,
  ActivityIndicator
} from 'react-native';
import Header from '../components/Header';
import { supabase } from '../lib/supabase';

const { width } = Dimensions.get('window');

const MOCK_PRODUCTS = [
  { id: '1', title: 'iPhone 13 - उत्कृष्ट अवस्था', price: 64000, price_ne: '६४,०००', location: 'Kathmandu', category: 'Phones', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?q=80&w=400' },
  { id: '2', title: 'MacBook Air M1 (8/256GB)', price: 95000, price_ne: '९५,०००', location: 'Lalitpur', category: 'Laptops', image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=400' },
  { id: '3', title: 'Samsung S23 Ultra', price: 90000, price_ne: '९०,०००', location: 'Bhaktapur', category: 'Phones', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=400' },
];

export default function HomeScreen({ navigate, language, setLanguage, setSelectedProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState({});
  const isEn = language === 'EN';

  const categories = isEn 
    ? ['All', 'Phones', 'Laptops', 'Accessories', 'Repair'] 
    : ['सबै', 'फोन', 'लैपटप', 'एक्सेसरीज', 'मर्मत'];

  const categoryMapping = {
    'सबै': 'All', 'फोन': 'Phones', 'लैपटप': 'Laptops', 'एक्सेसरीज': 'Accessories', 'मर्मत': 'Repair'
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data && data.length > 0 ? data : MOCK_PRODUCTS);
    } catch (err) {
      setProducts(MOCK_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const activeCategory = isEn ? selectedCategory : (categoryMapping[selectedCategory] || selectedCategory);

  const renderProductCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.9}
      onPress={() => {
        setSelectedProduct(item.id);
        navigate('ProductDetail');
      }}
    >
      <Image source={{ uri: item.image || item.image_url }} style={styles.productImage} />
      <TouchableOpacity style={styles.heartButton} onPress={() => setFavorites(p => ({...p, [item.id]: !p[item.id]}))}>
        <Text style={styles.heartIcon}>{favorites[item.id] ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
      
      <View style={styles.cardDetails}>
        <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.locationTag}>📍 {item.location}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.priceEn}>Rs. {item.price.toLocaleString()}</Text>
          <Text style={styles.priceNe}>रू {item.price_ne || item.price}</Text>
        </View>
        <View style={styles.cardActions}>
          <Text style={styles.actionLink}>👍 Like</Text>
          <Text style={styles.actionLink}>💬 Chat</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header language={language} setLanguage={setLanguage} />

      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput}
          placeholder={isEn ? "Search Rasoo..." : "सामान खोज्नुहोस्..."}
          placeholderTextColor="#A0AEC0"
        />
        <Text style={styles.micIcon}>🎙️</Text>
      </View>

      <View style={{ maxHeight: 50, marginBottom: 10 }}>
        <FlatList 
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.categoryPill, selectedCategory === item && styles.categoryPillActive]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.categoryText, selectedCategory === item && styles.categoryTextActive]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3A7D8C" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={products.filter(p => activeCategory === 'All' || p.category === activeCategory)}
          renderItem={renderProductCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.feedContainer}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Embedded Bottom Sticky Navigation Deck */}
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
  searchContainer: { flexDirection: 'row', backgroundColor: '#FFFFFF', marginHorizontal: 20, borderRadius: 14, alignItems: 'center', paddingHorizontal: 14, height: 48, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2, marginBottom: 15 },
  searchInput: { flex: 1, fontSize: 15, fontWeight: '500', color: '#1A202C' },
  micIcon: { fontSize: 18, color: '#A0AEC0' },
  categoriesList: { paddingHorizontal: 20, alignItems: 'center' },
  categoryPill: { backgroundColor: '#E2E8F0', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  categoryPillActive: { backgroundColor: '#3A7D8C' },
  categoryText: { fontSize: 13, fontWeight: '700', color: '#4A5568' },
  categoryTextActive: { color: '#FFFFFF' },
  feedContainer: { paddingHorizontal: 14, paddingBottom: 80 },
  gridRow: { justifyContent: 'space-between' },
  card: { backgroundColor: '#FFFFFF', width: (width - 40) / 2, borderRadius: 16, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 2, overflow: 'hidden', position: 'relative' },
  productImage: { width: '100%', height: 130, backgroundColor: '#EDF2F7' },
  heartButton: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.9)', padding: 5, borderRadius: 15 },
  heartIcon: { fontSize: 12 },
  cardDetails: { padding: 10 },
  productTitle: { fontSize: 13, fontWeight: '700', color: '#1A202C', marginBottom: 2 },
  locationTag: { fontSize: 10, fontWeight: '500', color: '#718096', marginBottom: 4 },
  priceContainer: { marginBottom: 6 },
  priceEn: { fontSize: 14, fontWeight: '800', color: '#0A2540' },
  priceNe: { fontSize: 11, fontWeight: '600', color: '#E67E22' },
  cardActions: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: '#EDF2F7', paddingTop: 6, marginTop: 4 },
  actionLink: { fontSize: 11, fontWeight: '600', color: '#718096' },
  navBar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#FFFFFF', height: 64, borderTopWidth: 1, borderColor: '#E2E8F0', position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center' },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 18, marginBottom: 2 },
  navText: { fontSize: 10, fontWeight: '700', color: '#4A5568' }
});