// FillProfileScreen.js

import React from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';

import { useAuth } from '../../hooks/useAuth';

import { Icons } from '../../components/icons';
import { AuthService } from '../../Service/auth';
import { useOnboard } from '../../hooks/useOnbard';

export default function FillProfileScreen({ navigation }: any) {
  const { email, password } = useAuth();
  const fullName = useAuth(state => state.fullName);
  const phone = useAuth(state => state.phone);
  const setFullname = useAuth(state => state.setFullname);
  const setPhone = useAuth(state => state.setPhone);
  const setOnboard = useOnboard(state => state.setView);

  const signUp = async () => {
    const signUpApi = await AuthService.signUp({
      email,
      password,
      fullName,
      phone,
    });
    if (signUpApi.status == '200') {
      navigation.replace('MainApp');
      setOnboard(false);
    } else {
      Alert.alert(signUpApi.message);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Icons name="arrow-back" size={28} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Fill Your Profile</Text>
      </View>

      {/* AVATAR */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/847/847969.png',
          }}
          style={styles.avatar}
        />

        <TouchableOpacity style={styles.editButton}>
          <Icons name="pencil" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        {/* FULL NAME */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={fullName}
            onChangeText={setFullname}
          />
        </View>

        {/* PHONE */}
        <View style={styles.inputContainer}>
          <View style={styles.phoneLeft}>
            <Text style={styles.flag}>🇺🇸</Text>

            <Icons name="chevron-down" size={16} color="#666" />
          </View>

          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            style={styles.phoneInput}
            value={phone}
            onChangeText={setPhone}
          />
        </View>
      </View>
      {/* BUTTON */}
      <TouchableOpacity style={styles.continueButton} onPress={signUp}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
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

  avatarContainer: {
    alignItems: 'center',
    marginBottom: 36,
    position: 'relative',
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.25,
  },

  editButton: {
    position: 'absolute',
    bottom: 6,
    right: 110,
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#7B2CF5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  form: {
    flex: 1,
  },

  inputContainer: {
    height: 62,
    backgroundColor: '#F5F5F5',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 22,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },

  phoneLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },

  flag: {
    fontSize: 22,
    marginRight: 4,
  },

  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },

  continueButton: {
    height: 64,
    backgroundColor: '#7B2CF5',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#7B2CF5',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,

    marginBottom: 24,
  },

  continueText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});
