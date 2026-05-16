import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { OnboardNavigate } from './src/navigations/onboard.navigate';
import { TabNavigate } from './src/navigations/tab.navigate';
import { StackNavigate } from './src/navigations/stack.navigate';
import { useUser } from './src/hooks/useUser';
import { AuthService } from './src/Service/auth';

function App() {
  const setUser = useUser(state => state.setUser);
  

  const getUser = async () => {
    const userResponse = await AuthService.getUser();
    const obj = {
      email: userResponse?.data?.email || undefined,
      fullName: userResponse?.data?.fullName || undefined,
      phone: userResponse?.data?.phone || undefined,
    };
    setUser(obj);
  };
  useEffect(() => {
    getUser();
  }, []);
  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        <OnboardNavigate />
      </NavigationContainer>
    </View>
  );
}

export default App;
