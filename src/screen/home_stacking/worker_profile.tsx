// ServiceDetailsScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { OrderDetailsScreen } from './order';

const gallery = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800',
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800',
  'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800',
  'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?q=80&w=800',
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=800',
  'https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=800',
];

const reviews = [
  {
    name: 'Laurdlee Quintero',
    rating: 5,
    text: 'Ajoyib xizmat! Hammaga tavsiya qilaman ❤️❤️❤️',
    likes: 724,
    time: '3 hafta oldin',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },

  {
    name: 'Clinton Mcclure',
    rating: 4,
    text: 'Ishchilar juda professional va natija zo‘r! 💯',
    likes: 783,
    time: '1 hafta oldin',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },

  {
    name: 'Chieko Chute',
    rating: 5,
    text: 'Birinchi marta foydalandim va natija ajoyib bo‘ldi 👍',
    likes: 597,
    time: '2 hafta oldin',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

export const ProfileDetail = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO IMAGE */}
        <View style={styles.heroWrapper}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200',
            }}
            style={styles.heroImage}
          />
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          {/* TITLE */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>House Cleaning</Text>

            <TouchableOpacity>
              <Text style={styles.bookmark}>🔖</Text>
            </TouchableOpacity>
          </View>

          {/* USER */}
          <View style={styles.userRow}>
            <Text style={styles.userName}>Jenny Wilson</Text>

            <Text style={styles.star}>⭐</Text>

            <Text style={styles.rating}>4.8 (4,479 reviews)</Text>
          </View>

          {/* TAG + LOCATION */}
          <View style={styles.infoRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Cleaning</Text>
            </View>

            <Text style={styles.location}>
              📍 255 Grand Park Avenue, New York
            </Text>
          </View>

          {/* PRICE */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>$20</Text>

            <Text style={styles.floorPrice}>(Floor price)</Text>
          </View>

          <View style={styles.divider} />

          {/* ABOUT */}
          <Text style={styles.sectionTitle}>About me</Text>

          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim nisi ut aliquip.
            <Text style={styles.readMore}> Read more...</Text>
          </Text>

          {/* PHOTOS */}
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Photos & Videos</Text>

            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.gallery}>
            {gallery.map((item, index) => (
              <Image
                key={index}
                source={{ uri: item }}
                style={[styles.galleryImage, index === 0 && styles.bigImage]}
              />
            ))}
          </View>

          {/* REVIEWS */}
          <View style={styles.sectionRow}>
            <Text style={styles.reviewTitle}>⭐ 4.8 (4,479 reviews)</Text>

            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* FILTERS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filters}
          >
            {['All', '5', '4', '3', '2'].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.filterBtn, index === 0 && styles.activeFilter]}
              >
                <Text
                  style={[
                    styles.filterText,
                    index === 0 && styles.activeFilterText,
                  ]}
                >
                  ⭐ {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* REVIEWS LIST */}
          {reviews.map((item, index) => (
            <View key={index} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewUser}>
                  <Image source={{ uri: item.avatar }} style={styles.avatar} />

                  <View>
                    <Text style={styles.reviewName}>{item.name}</Text>
                  </View>
                </View>

                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingBadgeText}>⭐ {item.rating}</Text>
                </View>
              </View>

              <Text style={styles.reviewText}>{item.text}</Text>

              <View style={styles.reviewBottom}>
                <Text style={styles.like}>❤️ {item.likes}</Text>

                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          ))}

          {/* BUTTONS */}
          <View style={styles.bottomButtons}>
            <TouchableOpacity style={styles.messageBtn}>
              <Text style={styles.messageText}>Message</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bookBtn}
              onPress={() => navigation.navigate(OrderDetailsScreen)}
            >
              <Text style={styles.bookText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const PURPLE = '#6C2BFF';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  heroWrapper: {
    position: 'relative',
  },

  heroImage: {
    width: '100%',
    height: 360,
  },

  backBtn: {
    position: 'absolute',
    top: 60,
    left: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: {
    fontSize: 24,
    color: '#111',
  },

  content: {
    padding: 24,
    marginTop: -20,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111',
  },

  bookmark: {
    fontSize: 24,
  },

  userRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  userName: {
    fontSize: 18,
    color: PURPLE,
    fontWeight: '700',
  },

  star: {
    marginLeft: 14,
  },

  rating: {
    marginLeft: 6,
    fontSize: 16,
    color: '#555',
  },

  infoRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  tag: {
    backgroundColor: '#F3EAFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },

  tagText: {
    color: PURPLE,
    fontWeight: '700',
    fontSize: 13,
  },

  location: {
    marginLeft: 14,
    color: '#555',
    fontSize: 15,
  },

  priceRow: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  price: {
    fontSize: 48,
    color: PURPLE,
    fontWeight: '700',
  },

  floorPrice: {
    marginLeft: 10,
    marginBottom: 10,
    color: '#666',
    fontSize: 16,
  },

  divider: {
    marginVertical: 26,
    height: 1,
    backgroundColor: '#EEE',
  },

  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },

  description: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 28,
    color: '#555',
  },

  readMore: {
    color: PURPLE,
    fontWeight: '700',
  },

  sectionRow: {
    marginTop: 34,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seeAll: {
    color: PURPLE,
    fontWeight: '700',
    fontSize: 16,
  },

  gallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  galleryImage: {
    width: '48%',
    height: 150,
    borderRadius: 22,
    marginBottom: 16,
  },

  bigImage: {
    height: 320,
  },

  reviewTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },

  filters: {
    marginBottom: 24,
  },

  filterBtn: {
    borderWidth: 2,
    borderColor: PURPLE,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 12,
  },

  activeFilter: {
    backgroundColor: PURPLE,
  },

  filterText: {
    color: PURPLE,
    fontWeight: '700',
  },

  activeFilterText: {
    color: '#FFF',
  },

  reviewCard: {
    marginBottom: 30,
  },

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  reviewUser: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 14,
  },

  reviewName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  ratingBadge: {
    borderWidth: 2,
    borderColor: PURPLE,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  ratingBadgeText: {
    color: PURPLE,
    fontWeight: '700',
  },

  reviewText: {
    marginTop: 16,
    fontSize: 17,
    lineHeight: 28,
    color: '#444',
  },

  reviewBottom: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },

  like: {
    color: '#444',
    fontWeight: '600',
  },

  time: {
    marginLeft: 24,
    color: '#777',
  },

  bottomButtons: {
    marginTop: 20,
    marginBottom: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  messageBtn: {
    width: '47%',
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EFE4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  messageText: {
    color: PURPLE,
    fontWeight: '700',
    fontSize: 18,
  },

  bookBtn: {
    width: '47%',
    height: 62,
    borderRadius: 31,
    backgroundColor: PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bookText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 18,
  },
});
