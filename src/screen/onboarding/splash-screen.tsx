// SplashScreen.js

import React from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Icons } from '../../components/icons';
import OnboardingScreen from './onboarding-screen';
import { useOnboard } from '../../hooks/useOnbard';

export default function SplashScreen({ navigation }: any) {
  const view = useOnboard(state => state.view);
  console.log(view);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#7B2CF5" />

      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>Dedline</Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate(view ? 'Onboarding' : 'Main')}
      >
        <Text style={styles.textBtn}>Boshlash</Text>
        <Icons name={'arrow-forward-circle-outline'} color="black" size={30} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7B2CF5',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 140,
  },

  logoContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  logo: {
    fontSize: 100,
    color: '#fff',
    fontWeight: '700',
  },

  btn: {
    padding: 10,
    backgroundColor: 'white',
    width: '70%',
    borderRadius: 12,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 15,
  },
  textBtn: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
