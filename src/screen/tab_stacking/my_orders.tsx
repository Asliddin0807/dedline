import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Icons } from '../../components/icons';

const bookings = [
  {
    id: '1',
    title: 'Plumbing Repair',
    provider: 'Chantal Shelburne',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400',
    status: 'Ishlanmoqda',
  },
  {
    id: '2',
    title: 'Appliance Service',
    provider: 'Benny Spanbauer',
    image:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=400',
    status: 'Bajarilgan',
  },
  {
    id: '3',
    title: 'Laundry Services',
    provider: 'Phyllis Godley',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400',
    status: 'Olib tashlangan',
  },
];

const tab = [
  {
    id: 1,
    name: 'Ishlanmoqda',
  },
  {
    id: 2,
    name: 'Bajarilgan',
  },
  {
    id: 3,
    name: 'Olib tashlangan',
  },
];

const My_Orders = ({ item }: any) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Image source={{ uri: item?.image }} style={styles.avatar} />

        <View style={styles.infoContainer}>
          <Text style={styles.serviceTitle}>{item?.title}</Text>
          <Text style={styles.provider}>{item?.provider}</Text>

          <View
            style={{
              ...styles.cancelBadge,
              backgroundColor:
                item.status === 'Bajarilgan'
                  ? 'green'
                  : item.status === 'Ishlanmoqda'
                  ? 'blue'
                  : 'red',
            }}
          >
            <Text style={styles.cancelText}>{item.status}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.chatButton}>
          <Icons name="chatbox-ellipses-outline" size={22} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <TouchableOpacity style={styles.expandButton}>
        <Icons name="chevron-down-circle-outline" size={22} color="#222" />
      </TouchableOpacity>
    </View>
  );
};

export const MyBookingsScreen = () => {
  const [activeTab, setActiveTab] = useState<string>('Ishlanmoqda');
  const findActive = bookings.filter(c => c.status == activeTab);
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.headerTitle}>Mening buyurtmalarim</Text>
        </View>

        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="search" size={22} color="#111" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Icon name="more-horizontal" size={22} color="#111" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tab.map((item, idx) => (
          <TouchableOpacity
            style={styles.tabButton}
            onPress={() => setActiveTab(item.name)}
            key={idx}
          >
            <Text style={styles.inactiveTab}>{item.name}</Text>
            {item.name === activeTab ? <View style={styles.activeLine} /> : ''}
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={findActive}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <My_Orders item={item} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  logoText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    marginLeft: 12,
  },

  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 26,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },

  tabButton: {
    alignItems: 'center',
    paddingBottom: 14,
  },

  inactiveTab: {
    fontSize: 17,
    color: '#9B9B9B',
    fontWeight: '500',
  },

  activeTab: {
    fontSize: 17,
    color: '#7C3AED',
    fontWeight: '700',
  },

  activeLine: {
    width: 95,
    height: 4,
    backgroundColor: '#7C3AED',
    borderRadius: 10,
    marginTop: 12,
  },

  listContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 120,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 28,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 22,
  },

  infoContainer: {
    flex: 1,
    marginLeft: 16,
  },

  serviceTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  provider: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },

  cancelBadge: {
    marginTop: 16,
    backgroundColor: '#FF5A5F',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },

  cancelText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 13,
  },

  chatButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#F1E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: '#ECECEC',
    marginTop: 20,
  },

  expandButton: {
    alignItems: 'center',
    paddingTop: 14,
  },

  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
  },

  navItem: {
    alignItems: 'center',
  },

  navLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },

  activeNavLabel: {
    fontSize: 12,
    color: '#7C3AED',
    marginTop: 4,
    fontWeight: '700',
  },
});
