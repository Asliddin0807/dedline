// ProfileScreen.js

import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
  ScrollView,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import LogoutModal from '../../components/modals/modal';
import { useUser } from '../../hooks/useUser';
import { UserModal, UserType } from '../../components/modals/profile-modal';
import { image_data } from '../../constants/image-data';

const menuItems = [
  {
    icon: 'eye-outline',
    title: 'Dark Mode',
    switch: true,
  },
  {
    icon: 'lock-closed-outline',
    title: 'Privacy Policy',
    name: 'Privacy',
  },
  {
    icon: 'information-circle-outline',
    title: 'Help Center',
    name: 'Help',
  },
  {
    icon: 'people-outline',
    title: 'Invite Friends',
    name: 'Share',
  },
];

export default function ProfileScreen({ navigation }: any) {
  const [darkMode, setDarkMode] = useState(false);
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [visible, setVisible] = useState(false);

  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);

  const user = useUser(state => state.user);
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>

          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="ellipsis-horizontal" size={22} color="#111" />
          </TouchableOpacity>
        </View>

        {/* PROFILE */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: selectedUser?.image,
              }}
              style={styles.avatar}
            />

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setVisible(true)}
            >
              <Ionicons name="pencil" size={16} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>{user?.fullName}</Text>

          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.divider} />

        {/* MENU */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Lang')}
            >
              <View style={styles.leftSection}>
                <Ionicons name={item.icon} size={24} color="#111" />

                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>

              {item.switch ? (
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{
                    false: '#E3E3E3',
                    true: '#7B2CF5',
                  }}
                  thumbColor="#fff"
                />
              ) : item.name ? (
                <View style={styles.rightSection}>
                  <Text style={styles.languageText}>{item.name}</Text>

                  <Ionicons name="chevron-forward" size={20} color="#111" />
                </View>
              ) : (
                <Ionicons name="chevron-forward" size={20} color="#111" />
              )}
            </TouchableOpacity>
          ))}

          {/* LOGOUT */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setLogoutVisible(true)}
          >
            <Ionicons name="log-out-outline" size={24} color="#FF4D4F" />

            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <LogoutModal
        visible={logoutVisible}
        onClose={() => setLogoutVisible(false)}
        onLogout={() => {
          setLogoutVisible(false);

          navigation.replace('Splash');
        }}
      />
      <UserModal
        visible={visible}
        onClose={() => setVisible(false)}
        users={image_data}
        onSelect={user => {
          setSelectedUser(user);
          setVisible(false);
        }}
        selectedUser={selectedUser}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 24,
    paddingTop: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 34,
  },

  logoBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#7B2CF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  logoText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  headerTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },

  menuButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 26,
  },

  avatarWrapper: {
    position: 'relative',
    marginBottom: 18,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  editButton: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#7B2CF5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },

  name: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },

  email: {
    fontSize: 18,
    color: '#444',
  },

  divider: {
    height: 1,
    backgroundColor: '#EAEAEA',
    marginBottom: 12,
  },

  menuContainer: {
    flex: 1,
  },

  menuItem: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuTitle: {
    fontSize: 18,
    color: '#111',
    marginLeft: 16,
    fontWeight: '500',
  },

  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  languageText: {
    fontSize: 16,
    color: '#111',
    marginRight: 8,
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 20,
  },

  logoutText: {
    fontSize: 18,
    color: '#FF4D4F',
    marginLeft: 16,
    fontWeight: '500',
  },
});
