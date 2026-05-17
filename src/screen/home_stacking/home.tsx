// HomeScreen.js
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';

import { useAuth } from '../../hooks/useAuth';
import {
  getFirestore,
  doc,
  setDoc,
  collection,
  addDoc,
} from '@react-native-firebase/firestore';
import { useUser } from '../../hooks/useUser';
import { image_data } from '../../constants/image-data';

const services = [
  { title: 'Referat', icon: '📘', color: '#F1E9FF' },
  { title: 'NB qayta ishlash', icon: '🛠️', color: '#FFF3E3' },
  { title: 'Konspektlar', icon: '📝', color: '#EAF3FF' },
  { title: 'Taqdimotlar', icon: '📊', color: '#FFF9E5' },
  { title: 'Kurs ishi', icon: '🎓', color: '#FFECEC' },
  { title: 'Diplom ishi', icon: '📚', color: '#EEF9EE' },
  { title: 'Dasturlash', icon: '💻', color: '#E8F9FF' },
  { title: 'More', icon: '✨', color: '#F3EAFF' },
];

type RootStackParamList = {
  Home: undefined;
  Notifications: undefined;
  Services: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

export default function HomeScreen({ navigation }: Props) {
  const user = useUser(state => state.user);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.userRow}>
            <Image
              source={{
                uri: 'https://i.postimg.cc/qBDRfkZY/man-a.png',
              }}
              style={styles.avatar}
            />

            <View>
              <Text style={styles.greeting}>Hayirli kun 👋</Text>
              <Text style={styles.name}>{user?.fullName}</Text>
            </View>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.iconBtn}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.7} style={styles.iconBtn}>
              <Text style={styles.iconText}>🔖</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            placeholder="Search"
            placeholderTextColor="#B0B0B0"
            style={styles.input}
          />

          <TouchableOpacity>
            <Text style={styles.filterIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* SPECIAL OFFERS */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Maxsus taklif</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Barchasi</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.discount}>30%</Text>
            <Text style={styles.today}>Today's Special!</Text>

            <Text style={styles.bannerDesc}>
              Get discount for every order, only valid for today
            </Text>
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?q=80&w=800',
            }}
            style={styles.bannerImage}
          />
        </View>

        {/* SERVICES */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Xizmatlar</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Services')}>
            <Text style={styles.seeAll}>Barchasi</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.servicesGrid}>
          {services.map((item, index) => (
            <TouchableOpacity key={index} style={styles.serviceItem}>
              <View
                style={[styles.serviceCircle, { backgroundColor: item.color }]}
              >
                <Text style={styles.serviceIcon}>{item.icon}</Text>
              </View>

              <Text style={styles.serviceText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const PURPLE = '#7B2CFF';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    marginTop: 20,
  },

  header: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 14,
  },

  greeting: {
    fontSize: 15,
    color: '#7A7A7A',
  },

  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginTop: 2,
  },

  searchBox: {
    marginTop: 28,
    backgroundColor: '#F5F5F5',
    borderRadius: 18,
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },

  filterIcon: {
    fontSize: 18,
  },

  sectionRow: {
    marginTop: 34,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
  },

  seeAll: {
    color: PURPLE,
    fontSize: 16,
    fontWeight: '600',
  },

  banner: {
    marginTop: 20,
    height: 190,
    borderRadius: 28,
    backgroundColor: '#8B3DFF',
    overflow: 'hidden',
    flexDirection: 'row',
    padding: 24,
  },

  bannerContent: {
    flex: 1,
    justifyContent: 'center',
  },

  discount: {
    fontSize: 52,
    fontWeight: '800',
    color: '#FFF',
  },

  today: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 4,
  },

  bannerDesc: {
    marginTop: 14,
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.85)',
    width: 170,
  },

  bannerImage: {
    width: 150,
    height: '100%',
    borderRadius: 20,
    alignSelf: 'flex-end',
  },

  servicesGrid: {
    marginTop: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  serviceItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 28,
  },

  serviceCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },

  serviceIcon: {
    fontSize: 28,
  },

  serviceText: {
    marginTop: 10,
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
    textAlign: 'center',
  },

  popularHeader: {
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    paddingTop: 28,
    marginBottom: 120,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    height: 92,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 14,
  },

  tabItem: {
    alignItems: 'center',
  },

  activeTab: {
    fontSize: 22,
  },

  activeTabText: {
    marginTop: 4,
    color: PURPLE,
    fontWeight: '700',
    fontSize: 13,
  },

  tab: {
    fontSize: 22,
    opacity: 0.55,
  },

  tabText: {
    marginTop: 4,
    color: '#8E8E8E',
    fontSize: 13,
  },

  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    zIndex: 999,
  },

  iconText: {
    fontSize: 22,
  },
});
