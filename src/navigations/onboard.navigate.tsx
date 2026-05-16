import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screen/onboarding/splash-screen';
import OnboardingScreen from '../screen/onboarding/onboarding-screen';
import { TabNavigate } from './tab.navigate';
import SignUpScreen from '../screen/auth/sign-up';
import FillProfileScreen from '../screen/auth/fill-profile';
import { StackNavigate } from './stack.navigate';
import SignInScreen from '../screen/auth/sign-in';
import { useOnboard } from '../hooks/useOnbard';

const Stack = createNativeStackNavigator();


export const OnboardNavigate = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />

      <Stack.Screen name="Onboarding" component={OnboardingScreen} />

      <Stack.Screen name="Main" component={SignUpScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />

      <Stack.Screen name="Fill" component={FillProfileScreen} />
      <Stack.Screen name="MainApp" component={StackNavigate} />
    </Stack.Navigator>
  );
};
