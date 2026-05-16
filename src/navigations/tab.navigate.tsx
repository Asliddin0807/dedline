import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import HomeScreen from '../screen/home_stacking/home';
import { StackNavigate } from './stack.navigate';
import { MyBookingsScreen } from '../screen/tab_stacking/my_orders';
import CalendarScreen from '../screen/tab_stacking/celendar';

import { Icons } from '../components/icons';
import ProfileScreen from '../screen/tab_stacking/user-profile';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LanguageScreen from '../screen/tab_stacking/language';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export const TabNavigate = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, focused, size }) => {
          let iconName = 'Home';
          if (route.name == 'Bosh sahifa') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name == 'Buyurtmalar') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name == 'Kalendar') {
            iconName = 'calendar';
          } else if (route.name == 'Foydalanuvchi') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Icons name={iconName} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Bosh sahifa" component={HomeScreen} />
      <Tab.Screen name="Buyurtmalar" component={MyBookingsScreen} />
      <Tab.Screen name="Kalendar" component={CalendarScreen} />
      <Tab.Screen name="Foydalanuvchi" component={StackNav} />
    </Tab.Navigator>
  );
};

const StackNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="Lang" component={LanguageScreen} />
    </Stack.Navigator>
  );
};
