import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import Header from '../components/Header';
import { supabase } from '../lib/supabase';

export default function ChatScreen({ navigate, language, setLanguage, sellerInfo }) {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello Ramesh, is this negotiable?', sender: 'me', time: 'Today' },
    { id: '2', text: 'Thanks?', sender: 'me', time: 'Today' },
    { id: '3', text: 'Hello Ramesh, is in negotiable, is this negotiable?', sender: 'seller', time: 'Today' },
    { id: '4', text: 'What is the chate?', sender: 'me', time: '5:35 PM' },
    { id: '5', text: 'नमस्ते क्रेता, के यो कुराकानी गर्न बिना छ', sender: 'seller', time: '5:35 PM' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const name = sellerInfo?.name || 'रमेश श्रेष्ठ';

  useEffect(() => {
    // Supabase Real-Time Broadcast Sync Infrastructure Injection
    const chatChannel = supabase
      .channel('pako-chat-room')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
        setMessages(prev => [...prev, {
          id: payload.new.id.toString(),
          text: payload.new.message_text,
          sender: 'seller',
          time: 'Live'
        }]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(chatChannel);
    };
  }, []);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'me',
      time: 'Just Now'
    };
    setMessages(prev => [...prev, newMsg]);
    setInputMessage('');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <Header language={language} setLanguage={setLanguage} showBack onBack={() => navigate('Home')} title={`Chat with ${name}`} />
      
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.msgContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isMe = item.sender === 'me';
          return (
            <View style={[styles.bubbleWrapper, isMe ? styles.wrapperMe : styles.wrapperSeller]}>
              <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleSeller]}>
                <Text style={[styles.msgText, isMe ? styles.textMe : styles.textSeller]}>{item.text}</Text>
              </View>
              <Text style={styles.timestamp}>{item.time}</Text>
            </View>
          );
        }}
      />

      <View style={styles.entryPanel}>
        <TouchableOpacity style={styles.attachBtn}><Text style={styles.attachText}>📎</Text></TouchableOpacity>
        <TextInput 
          style={styles.chatInput} 
          placeholder="Type message..." 
          placeholderTextColor="#A0AEC0"
          value={inputMessage}
          onChangeText={setInputMessage}
        />
        <TouchableOpacity style={styles.micBtn}><Text style={styles.micText}>🎙️</Text></TouchableOpacity>
        <TouchableOpacity style={styles.sendBtn} onPress={handleSendMessage}>
          <Text style={styles.sendText}>➔</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111625' }, // Dark thematic chat canvas match
  msgContainer: { padding: 16, paddingBottom: 20 },
  bubbleWrapper: { marginBottom: 14, maxWidth: '80%' },
  wrapperMe: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  wrapperSeller: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 18 },
  bubbleMe: { backgroundColor: '#2C354A', borderTopRightRadius: 4 },
  bubbleSeller: { backgroundColor: '#1F2638', borderTopLeftRadius: 4 },
  msgText: { fontSize: 14, fontWeight: '500', lineHeight: 20 },
  textMe: { color: '#E2E8F0' },
  textSeller: { color: '#CBD5E1' },
  timestamp: { fontSize: 10, color: '#64748B', marginTop: 4, fontWeight: '600' },
  entryPanel: { flexDirection: 'row', backgroundColor: '#1F2638', padding: 12, alignItems: 'center', borderTopWidth: 1, borderColor: '#2D3748' },
  attachBtn: { marginRight: 10 },
  attachText: { fontSize: 18, color: '#94A3B8' },
  chatInput: { flex: 1, height: 40, backgroundColor: '#111625', borderRadius: 20, paddingHorizontal: 16, color: '#FFFFFF', fontSize: 14, fontWeight: '500' },
  micBtn: { marginHorizontal: 10 },
  micText: { fontSize: 18, color: '#94A3B8' },
  sendBtn: { backgroundColor: '#E67E22', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  sendText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' }
});