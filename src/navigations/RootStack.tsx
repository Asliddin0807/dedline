import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from '../screen/onboarding/onboarding-screen';
import { StackNavigate } from './stack.navigate';
import FillProfileScreen from '../screen/auth/fill-profile';

const RootStack = createNativeStackNavigator();

export const OnboardNavigate = () => {
  return (
    <RootStack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
      }}
    >
      <RootStack.Screen name="Onboard" component={FillProfileScreen} />
      <RootStack.Screen name="Main" component={StackNavigate} />
    </RootStack.Navigator>
  );
};
