// NotificationScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const notifications = [
  {
    title: "To'lov muvaffaqiyatli!",
    description: 'Siz xizmat uchun to‘lovni amalga oshirdingiz',
    icon: '💳',
    color: '#7B2CFF',
    date: 'Bugun',
  },
  {
    title: 'Yangi xizmat kategoriyasi!',
    description: 'Endi santexnika xizmati mavjud',
    icon: '🧰',
    color: '#FF5C7A',
    date: 'Bugun',
  },
  {
    title: 'Bugungi maxsus takliflar',
    description: 'Bugun siz uchun maxsus promo mavjud!',
    icon: '🎁',
    color: '#FFD233',
    date: 'Kecha',
  },
  {
    title: 'Karta muvaffaqiyatli ulandi!',
    description: 'Bank kartangiz tizimga ulandi',
    icon: '💳',
    color: '#7B2CFF',
    date: '22 Dekabr, 2024',
  },
  {
    title: 'Akkaunt muvaffaqiyatli yaratildi!',
    description: 'Hisobingiz muvaffaqiyatli yaratildi',
    icon: '👤',
    color: '#47D67B',
    date: '22 Dekabr, 2024',
  },
];

const grouped = notifications.reduce((acc: any, item) => {
  if (!acc[item.date]) acc[item.date] = [];
  acc[item.date].push(item);
  return acc;
}, {});

export default function NotificationScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Bildirishnomalar</Text>

        <TouchableOpacity style={styles.menuBtn}>
          <Text style={styles.menu}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {Object.keys(grouped).map((date, idx) => (
          <View key={idx}>
            <Text style={styles.date}>{date}</Text>

            {grouped[date].map((item: any, index: any) => (
              <View key={index} style={styles.card}>
                {/* ICON */}
                <View
                  style={[styles.iconWrapper, { backgroundColor: item.color }]}
                >
                  <Text style={styles.icon}>{item.icon}</Text>

                  {/* decorative dots */}
                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: item.color,
                        top: -5,
                        left: 12,
                      },
                    ]}
                  />

                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: item.color,
                        top: 10,
                        right: -5,
                      },
                    ]}
                  />

                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: item.color,
                        bottom: -5,
                        left: 20,
                      },
                    ]}
                  />
                </View>

                {/* TEXT */}
                <View style={styles.textBox}>
                  <Text style={styles.title}>{item.title}</Text>

                  <Text style={styles.description}>{item.description}</Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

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

  menu: {
    fontSize: 22,
    color: '#111',
  },

  date: {
    marginTop: 34,
    marginBottom: 18,
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 28,
    padding: 18,
    marginBottom: 20,
    flexDirection: 'row',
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

  iconWrapper: {
    width: 74,
    height: 74,
    borderRadius: 37,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  icon: {
    fontSize: 30,
    color: '#FFF',
  },

  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  textBox: {
    flex: 1,
    marginLeft: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },

  description: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
  },
});
