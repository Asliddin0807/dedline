// LanguageScreen.js

import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

const suggestedLanguages = ['English (US)', 'English (UK)'];

const languages = [
  'Mandarin',
  'Hindi',
  'Spanish',
  'French',
  'Arabic',
  'Bengali',
  'Russian',
  'Indonesia',
];

export default function LanguageScreen({ navigation }: any) {
  const [selectedLanguage, setSelectedLanguage] = useState('English (US)');

  const renderItem = ({ item }: any) => {
    const isSelected = selectedLanguage === item;

    return (
      <TouchableOpacity
        style={styles.languageItem}
        activeOpacity={0.7}
        onPress={() => setSelectedLanguage(item)}
      >
        <Text style={styles.languageText}>{item}</Text>

        {/* RADIO */}
        <View
          style={[styles.radioOuter, isSelected && styles.radioOuterActive]}
        >
          {isSelected && <View style={styles.radioInner} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={28} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Language</Text>
      </View>

      {/* SUGGESTED */}
      <Text style={styles.sectionTitle}>Suggested</Text>

      {suggestedLanguages.map(item => (
        <View key={item}>{renderItem(item)}</View>
      ))}

      {/* DIVIDER */}
      <View style={styles.divider} />

      {/* LANGUAGES */}
      <Text style={styles.sectionTitle}>Language</Text>

      <FlatList
        data={languages}
        keyExtractor={item => item}
        renderItem={({ item }) => renderItem(item)}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 24,
    paddingTop: 18,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 42,
  },

  backButton: {
    marginRight: 14,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 18,
  },

  languageItem: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  languageText: {
    fontSize: 18,
    color: 'green',
    fontWeight: '500',
  },

  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#7B2CF5',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  radioOuterActive: {
    borderColor: '#7B2CF5',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#7B2CF5',
  },

  divider: {
    height: 1,
    backgroundColor: '#ECECEC',
    marginVertical: 18,
  },
});
