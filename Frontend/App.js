import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, StatusBar, ActivityIndicator, View } from 'react-native';
import { supabase } from './src/lib/supabase';

// Core Application Pages
import WelcomeScreen from './src/pages/WelcomeScreen';
import LoginScreen from './src/pages/LoginScreen';
import SignUpScreen from './src/pages/SignUpScreen';
import HomeScreen from './src/pages/HomeScreen';
import DashboardScreen from './src/pages/DashboardScreen';
import ProductDetailScreen from './src/pages/ProductDetailScreen';
import ChatScreen from './src/pages/ChatScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Welcome'); // Navigation state engine
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [language, setLanguage] = useState('EN'); // 'EN' or 'NE'
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [activeChatSeller, setActiveChatSeller] = useState(null);

  useEffect(() => {
    // Check initial session authentication status
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) setCurrentScreen('Home');
      setAuthLoading(false);
    });

    // Listen live for auth changes (sign in, sign out)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setCurrentScreen('Home');
      } else {
        setCurrentScreen('Welcome');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (authLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0A2540" />
      </View>
    );
  }

  // Navigation router engine simulation based on state switching
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Welcome':
        return <WelcomeScreen navigate={setCurrentScreen} language={language} setLanguage={setLanguage} />;
      case 'Login':
        return <LoginScreen navigate={setCurrentScreen} language={language} setLanguage={setLanguage} />;
      case 'SignUp':
        return <SignUpScreen navigate={setCurrentScreen} language={language} setLanguage={setLanguage} />;
      case 'Home':
        return (
          <HomeScreen 
            navigate={setCurrentScreen} 
            language={language} 
            setLanguage={setLanguage} 
            setSelectedProduct={setSelectedProductId}
          />
        );
      case 'Dashboard':
        return <DashboardScreen navigate={setCurrentScreen} language={language} setLanguage={setLanguage} />;
      case 'ProductDetail':
        return (
          <ProductDetailScreen 
            navigate={setCurrentScreen} 
            language={language} 
            setLanguage={setLanguage} 
            productId={selectedProductId}
            setActiveChat={setActiveChatSeller}
          />
        );
      case 'Chat':
        return (
          <ChatScreen 
            navigate={setCurrentScreen} 
            language={language} 
            setLanguage={setLanguage} 
            sellerInfo={activeChatSeller}
          />
        );
      default:
        return <WelcomeScreen navigate={setCurrentScreen} language={language} setLanguage={setLanguage} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  }
});