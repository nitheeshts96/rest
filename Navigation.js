    // App.js or NavigationStack.js
    import * as React from 'react';
    import { NavigationContainer } from '@react-navigation/native';
    import { createNativeStackNavigator } from '@react-navigation/native-stack';
    import HomeScreen from './HomeScreen';
    import WelcomeScreen from './WelcomeScreen'; // Assuming you have a WelcomeScreen
    import SingleItem from './SingleItem';
    const Stack = createNativeStackNavigator();

    const Nav = () => {
      return (
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: 'Welcome' }} />
            <Stack.Screen name="Mypage" component={SingleItem} options={{ title: 'Mypage' }} />
        </Stack.Navigator>
        </NavigationContainer>
      );
    };
export default Nav;