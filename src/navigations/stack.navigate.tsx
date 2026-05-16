import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screen/home_stacking/home';
import NotificationScreen from '../screen/home_stacking/notifications';
import { View } from 'react-native';
import AllServicesScreen from '../screen/home_stacking/services';
import { Workers } from '../screen/home_stacking/workers';
import { ProfileDetail } from '../screen/home_stacking/worker_profile';
import { OrderDetailsScreen } from '../screen/home_stacking/order';
import { TabNavigate } from './tab.navigate';


const Stack = createNativeStackNavigator();

export const StackNavigate = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={TabNavigate} />

      <Stack.Screen name="Notifications" component={NotificationScreen} />
      <Stack.Screen name="Services" component={AllServicesScreen} />
      <Stack.Screen name="Workers" component={Workers} />
      <Stack.Screen name="ProfileDetail" component={ProfileDetail} />
      <Stack.Screen name="OrderDetailsScreen" component={OrderDetailsScreen} />
      
    </Stack.Navigator>
  );
};

//
