// OrderDetailsScreen.tsx

import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icons } from '../../components/icons';

export const OrderDetailsScreen = ({ navigation }: any) => {
  const [checked, setChecked] = useState(false);
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Buyurtma</Text>

        <TouchableOpacity style={styles.menuBtn}>
          <Text style={styles.menuText}>⋯</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBox}>
        <View style={styles.searchIcon}>
          <Icons name={'attach-outline'} color="gray" size={30} />
        </View>

        <TextInput
          placeholder="Mavzu nomini kiriting!"
          placeholderTextColor="#B0B0B0"
          style={styles.input}
        />
      </View>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
        }}
      >
        <View style={{ paddingHorizontal: 10, marginTop: 20 }}>
          <Text style={{ fontSize: 15, color: 'green' }}>
            1 sahifa = 1 000 so'm
          </Text>
        </View>
        <View style={styles.card}>
          {/* LEFT */}

          <View>
            <Text style={styles.title}>Referat</Text>

            <Text style={styles.subtitle}>{0} sahifa</Text>
          </View>

          {/* RIGHT */}

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionBtn}
              // onPress={() => decrease(item.id)}
            >
              <Text style={styles.actionText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.count}>{1}</Text>

            <TouchableOpacity
              style={styles.actionBtn}
              // onPress={() => increase(item.id)}
            >
              <Text style={styles.actionText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            ...styles.card,
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
            To'lov usulini tanlang!
          </Text>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              width: '100%',
            }}
            onPress={() => setChecked(!checked)}
          >
            <Text style={{ fontSize: 18 }}>Naqd pul bilan</Text>
            <Icons
              name={checked ? 'checkbox' : 'square-outline'}
              size={28}
              color="#2563eb"
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              width: '100%',
            }}
            onPress={() => setChecked(!checked)}
          >
            <Text style={{ fontSize: 18 }}>Plastik kartasi bilan</Text>
            <Icons
              name={checked ? 'checkbox' : 'square-outline'}
              size={28}
              color="#2563eb"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* BOTTOM */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity activeOpacity={0.9} style={styles.continueBtn}>
          <Text style={styles.continueText}>Davom etish — ${1}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const PURPLE = '#6C2BFF';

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

  description: {
    marginTop: 32,
    marginBottom: 24,
    fontSize: 17,
    lineHeight: 28,
    color: '#444',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 26,
    paddingHorizontal: 22,
    paddingVertical: 24,
    marginBottom: 20,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 2,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: '#777',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EFE4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionText: {
    fontSize: 24,
    color: PURPLE,
    fontWeight: '700',
  },

  count: {
    marginHorizontal: 20,
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    minWidth: 24,
    textAlign: 'center',
  },

  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 34,

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: -4,
    },

    elevation: 10,
  },

  continueBtn: {
    height: 64,
    borderRadius: 32,
    backgroundColor: PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  continueText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#111',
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
});
