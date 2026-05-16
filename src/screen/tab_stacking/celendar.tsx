// CalendarScreen.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const dates = [
  [1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19, 20, 21],
  [22, 23, 24, 25, 26, 27, 28],
  [29, 30, 31, '', '', '', ''],
];

export default function CalendarScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoWrapper}>
            <Text style={styles.logoText}>h</Text>
          </View>

          <Text style={styles.title}>My Calendar</Text>

          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="ellipsis-horizontal" size={22} color="#111" />
          </TouchableOpacity>
        </View>
        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <Text style={styles.month}>December 2024</Text>

            <View style={styles.arrows}>
              <Ionicons
                name="chevron-back"
                size={18}
                color="#111"
                style={{ marginRight: 8 }}
              />
              <Ionicons name="chevron-forward" size={18} color="#7B2CF5" />
            </View>
          </View>

          {/* Days */}
          <View style={styles.daysRow}>
            {days.map(day => (
              <Text key={day} style={styles.dayText}>
                {day}
              </Text>
            ))}
          </View>

          {/* Dates */}
          {dates.map((week, index) => (
            <View key={index} style={styles.weekRow}>
              {week.map((date, idx) => {
                const isSelected = date === 19;

                return (
                  <View key={idx} style={styles.dateCell}>
                    {date !== '' && (
                      <View
                        style={[
                          styles.dateCircle,
                          isSelected && styles.selectedDate,
                        ]}
                      >
                        <Text
                          style={[
                            styles.dateText,
                            isSelected && styles.selectedDateText,
                          ]}
                        >
                          {date}
                        </Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
        {/* Service Booking */}
        <Text style={styles.sectionTitle}>Service Booking (0)</Text>
        <View style={styles.emptyWrapper}>
          {/* Illustration */}
          <View style={styles.cardsContainer}>
            <View style={styles.backCard}>
              <View style={styles.clip} />
            </View>

            <View style={styles.frontCard}>
              <View style={styles.clipCircle} />
              <View style={styles.topClip} />
              <View style={styles.placeholder} />
            </View>
          </View>

          <Text style={styles.emptyTitle}>You have no service booking</Text>

          <Text style={styles.emptySubtitle}>
            You don't have a service booking on this date
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 24,
    paddingTop: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },

  logoWrapper: {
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

  title: {
    flex: 1,
    fontSize: 32,
    fontWeight: '700',
    color: '#111',
  },

  menuButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#DADADA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  calendarCard: {
    backgroundColor: '#EEE5FA',
    borderRadius: 24,
    padding: 20,
    marginBottom: 28,
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  month: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
  },

  arrows: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  dayText: {
    width: 40,
    textAlign: 'center',
    fontSize: 14,
    color: '#111',
    fontWeight: '600',
  },

  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  dateCell: {
    width: 40,
    alignItems: 'center',
  },

  dateCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDate: {
    backgroundColor: '#7B2CF5',
  },

  dateText: {
    fontSize: 16,
    color: '#222',
  },

  selectedDateText: {
    color: '#fff',
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 28,
  },

  emptyWrapper: {
    alignItems: 'center',
    marginTop: 12,
  },

  cardsContainer: {
    width: 180,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  backCard: {
    position: 'absolute',
    width: 110,
    height: 140,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CFCFCF',
    backgroundColor: '#F5F5F5',
    transform: [{ rotate: '-14deg' }],
    left: 25,
  },

  clip: {
    position: 'absolute',
    top: -8,
    alignSelf: 'center',
    width: 42,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#7B2CF5',
  },

  frontCard: {
    width: 120,
    height: 150,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#888',
    backgroundColor: '#F9F9F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  clipCircle: {
    position: 'absolute',
    top: -14,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#7B2CF5',
    backgroundColor: '#fff',
  },

  topClip: {
    position: 'absolute',
    top: 0,
    width: 56,
    height: 18,
    borderRadius: 4,
    backgroundColor: '#7B2CF5',
  },

  placeholder: {
    width: 72,
    height: 92,
    backgroundColor: '#E4E4E4',
    borderRadius: 4,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 10,
    textAlign: 'center',
  },

  emptySubtitle: {
    fontSize: 15,
    color: '#444',
    textAlign: 'center',
    lineHeight: 26,
    paddingHorizontal: 20,
  },

  tabBar: {
    position: 'absolute',
    bottom: 18,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  tabItem: {
    alignItems: 'center',
  },

  tabText: {
    fontSize: 12,
    marginTop: 4,
    color: '#9B9B9B',
  },

  activeTabText: {
    color: '#7B2CF5',
    fontWeight: '700',
  },
});
