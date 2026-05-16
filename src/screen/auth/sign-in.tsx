// SignInScreen.js

import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../../hooks/useAuth';
import { AuthService } from '../../Service/auth';
import { useOnboard } from '../../hooks/useOnbard';

export default function SignInScreen({ navigation }: any) {
  const [remember, setRemember] = useState(false);

  const [secureText, setSecureText] = useState(true);
  const email = useAuth(state => state.email);

  const password = useAuth(state => state.password);

  const setEmail = useAuth(state => state.setEmail);

  const setPassword = useAuth(state => state.setPassword);
  const setOnboard = useOnboard(state => state.setView);

  const signIn = async () => {
    const signApi = await AuthService.signIn(email, password);

    if (signApi.status === '200') {
      navigation.replace('MainApp');
      setOnboard(false);
    } else {
      Alert.alert('Error', signApi.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* BACK BUTTON */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={28} color="#111" />
      </TouchableOpacity>

      {/* TITLE */}
      <Text style={styles.title}>Tizimga kirish</Text>

      {/* FORM */}
      <View style={styles.form}>
        {/* EMAIL */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="mail"
            size={20}
            color="#999"
            style={styles.leftIcon}
          />

          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed"
            size={20}
            color="#999"
            style={styles.leftIcon}
          />

          <TextInput
            placeholder="Paarol"
            placeholderTextColor="#999"
            secureTextEntry={secureText}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity onPress={() => setSecureText(!secureText)}>
            <Ionicons
              name={secureText ? 'eye-off' : 'eye'}
              size={22}
              color="#999"
            />
          </TouchableOpacity>
        </View>

        {/* REMEMBER */}
        <TouchableOpacity
          style={styles.rememberContainer}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.activeCheckbox]}>
            {remember && <Ionicons name="checkmark" size={14} color="#fff" />}
          </View>

          <Text style={styles.rememberText}>Eslab qolish</Text>
        </TouchableOpacity>

        {/* BUTTON */}
        <TouchableOpacity style={styles.signUpButton} onPress={signIn}>
          <Text style={styles.signUpText}>Tizimga kirsh</Text>
        </TouchableOpacity>
      </View>

      {/* DIVIDER */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />

        <Text style={styles.orText}>yoki</Text>

        <View style={styles.line} />
      </View>

      {/* SOCIALS */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="logo-facebook" size={30} color="#1877F2" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.googleText}>G</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="logo-apple" size={30} color="#111" />
        </TouchableOpacity>
      </View>

      {/* SIGN IN */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Account yo'qmi?</Text>

        <TouchableOpacity>
          <Text style={styles.signInText}>Tizimdan ro'yxatdan o'tish</Text>
        </TouchableOpacity>
      </View>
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

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    marginBottom: 40,
  },

  title: {
    fontSize: 54,
    fontWeight: '700',
    color: '#111',
    lineHeight: 64,
    marginBottom: 48,
  },

  form: {
    marginBottom: 50,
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

  leftIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 34,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#7B2CF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  activeCheckbox: {
    backgroundColor: '#7B2CF5',
  },

  rememberText: {
    fontSize: 16,
    color: '#111',
    fontWeight: '500',
  },

  signUpButton: {
    height: 64,
    backgroundColor: '#7B2CF5',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#7B2CF5',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },

  signUpText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 38,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
  },

  orText: {
    marginHorizontal: 14,
    fontSize: 16,
    color: '#444',
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 52,
  },

  socialButton: {
    width: 88,
    height: 58,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    backgroundColor: '#fff',
  },

  googleText: {
    fontSize: 34,
    fontWeight: '700',
    color: '#EA4335',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    fontSize: 16,
    color: '#777',
    marginRight: 6,
  },

  signInText: {
    fontSize: 16,
    color: '#7B2CF5',
    fontWeight: '700',
  },
});
