// CleaningServicesScreen.tsx

import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import { ProfileDetail } from './worker_profile';

const services = [
  {
    name: 'Jenny Wilson',
    service: 'Uy tozalash',
    price: '$20',
    rating: '4.8',
    reviews: '4,479',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800',
  },
  {
    name: 'Willard Purnell',
    service: 'Pol tozalash',
    price: '$23',
    rating: '4.9',
    reviews: '6,182',
    image:
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?q=80&w=800',
  },
  {
    name: 'Willard Purnell',
    service: 'Pol tozalash',
    price: '$23',
    rating: '4.9',
    reviews: '6,182',
    image:
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?q=80&w=800',
  },
];

export const Workers = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Cleaning</Text>

        <TouchableOpacity style={styles.searchBtn}>
          <Text style={styles.searchIcon}>⌕</Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {services.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.card}
            onPress={() => navigation.navigate(ProfileDetail)}
          >
            {/* IMAGE */}
            <Image source={{ uri: item.image }} style={styles.image} />

            {/* CONTENT */}
            <View style={styles.content}>
              <View style={styles.topRow}>
                <Text style={styles.name}>{item.name}</Text>

                <TouchableOpacity>
                  <Text style={styles.bookmark}>🔖</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.service}>{item.service}</Text>

              <Text style={styles.price}>{item.price}</Text>

              <View style={styles.bottomRow}>
                <Text style={styles.star}>⭐</Text>

                <Text style={styles.rating}>{item.rating}</Text>

                <Text style={styles.separator}>|</Text>

                <Text style={styles.reviews}>{item.reviews} reviews</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const PURPLE = '#7B2CFF';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
  },

  header: {
    marginTop: 16,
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

  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchIcon: {
    fontSize: 28,
    color: '#111',
  },

  scrollContent: {
    paddingTop: 30,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 28,
    padding: 16,
    marginBottom: 22,
    flexDirection: 'row',

    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 2,
  },

  image: {
    width: 122,
    height: 122,
    borderRadius: 24,
  },

  content: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    fontSize: 15,
    color: '#777',
    fontWeight: '500',
  },

  bookmark: {
    fontSize: 20,
  },

  service: {
    marginTop: 10,
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },

  price: {
    marginTop: 10,
    fontSize: 30,
    fontWeight: '700',
    color: PURPLE,
  },

  bottomRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  star: {
    fontSize: 14,
  },

  rating: {
    marginLeft: 6,
    fontSize: 15,
    color: '#555',
    fontWeight: '600',
  },

  separator: {
    marginHorizontal: 10,
    color: '#AAA',
  },

  reviews: {
    fontSize: 15,
    color: '#777',
  },
});
