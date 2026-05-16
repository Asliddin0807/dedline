// AllServicesScreen.tsx

import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { Workers } from './workers';

const services = [
  { title: 'Referat', icon: '📘', color: '#F1E9FF' },
  { title: 'NB qayta ishlash', icon: '🛠️', color: '#FFF3E3' },
  { title: 'Konspektlar', icon: '📝', color: '#EAF3FF' },
  { title: 'Taqdimotlar', icon: '📊', color: '#FFF9E5' },
  { title: 'Kurs ishi', icon: '🎓', color: '#FFECEC' },
  { title: 'Diplom ishi', icon: '📚', color: '#EEF9EE' },
  { title: 'Dasturlash', icon: '💻', color: '#E8F9FF' },
  { title: 'Presentation', icon: '✂️', color: '#F3EAFF' },
  { title: 'AI Yordam', icon: '🤖', color: '#EEF8EE' },
  { title: 'Mobil ilova', icon: '📱', color: '#EEF1FF' },
  { title: 'Elektronika', icon: '🔌', color: '#FFF5E9' },
  { title: 'Dizayn', icon: '🎨', color: '#FFF0F0' },
  { title: 'Portfolio', icon: '🧑‍💼', color: '#F3EAFF' },
];

const AllServicesScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Barcha xizmatlar</Text>

        <TouchableOpacity style={styles.menuBtn}>
          <Text style={styles.menuText}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* SERVICES */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {services.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              style={styles.serviceItem}
              onPress={() => navigation.navigate(Workers)}
            >
              <View
                style={[styles.iconWrapper, { backgroundColor: item.color }]}
              >
                <Text style={styles.icon}>{item.icon}</Text>
              </View>

              <Text numberOfLines={1} style={styles.serviceTitle}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllServicesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
  },

  header: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  back: {
    fontSize: 28,
    color: '#111',
  },

  headerTitle: {
    flex: 1,
    marginLeft: 14,
    fontSize: 32,
    fontWeight: '700',
    color: '#111',
  },

  menuBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  menuText: {
    fontSize: 22,
    color: '#111',
  },

  scrollContent: {
    paddingTop: 34,
    paddingBottom: 40,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  serviceItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 34,
  },

  iconWrapper: {
    width: 74,
    height: 74,
    borderRadius: 37,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 32,
  },

  serviceTitle: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
    textAlign: 'center',
  },
});
