// OnboardingScreen.js

import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Dimensions,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import { onboardingSlides } from '../../helpers/onboarding-data';

const { width } = Dimensions.get('window');

type SlideItem = {
  id: string;
  image: string;
  title: string;
  button: string;
};
export default function OnboardingScreen({ navigation }: any) {
  const flatListRef = useRef<FlatList<SlideItem>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const handleNext = () => {
    if (currentIndex < onboardingSlides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
      });
    } else {
      navigation.replace('Main');
    }
  };

  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.slide}>
        {/* IMAGE */}
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />

        {/* TITLE */}
        <Text style={styles.title}>{item.title}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      <FlatList
        ref={flatListRef}
        data={onboardingSlides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={item => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
      />

      {/* PAGINATION */}
      <View style={styles.pagination}>
        {onboardingSlides.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={handleNext}
      >
        <Text style={styles.buttonText}>
          {onboardingSlides[currentIndex]?.button || 'Next'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  slide: {
    width,
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  image: {
    width: width * 0.9,
    height: 360,
    marginTop: 50,
    marginBottom: 70,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
    lineHeight: 42,
    paddingHorizontal: 10,
  },

  pagination: {
    flexDirection: 'row',
    marginTop: 40,
    marginBottom: 70,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9D9D9',
    marginHorizontal: 4,
  },

  activeDot: {
    width: 32,
    backgroundColor: '#7B2CF5',
  },

  button: {
    width: width - 48,
    height: 62,
    backgroundColor: '#7B2CF5',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#7B2CF5',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,

    marginBottom: 24,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
