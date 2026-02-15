import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { AddProductScreen } from '../screens/AddProductScreen';
import { CompareScreen } from '../screens/CompareScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: 'transparent',
          },
          headerTransparent: true,
          headerTintColor: '#1f2937',
          headerTitleStyle: {
            fontFamily: 'Outfit_600SemiBold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="AddProduct" 
          component={AddProductScreen}
          options={{ 
            title: 'Add Product',
            presentation: 'modal'
          }}
        />
        <Stack.Screen 
          name="Compare" 
          component={CompareScreen}
          options={{ title: 'Comparisons' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};