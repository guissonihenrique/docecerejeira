import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider } from './CartContext';
import { AuthProvider } from './AuthContext';

import SplashScreen from './SplashScreen';
import LoginScreen from './LoginScreen';
import MenuScreen from './MenuScreen';
import CartScreen from './CartScreen';
import PaymentScreen from './PaymentScreen';
import OrderStatusScreen from './OrderStatusScreen';
import ProfileScreen from './ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Cardápio')
            iconName = focused ? 'cafe' : 'cafe-outline';
          else if (route.name === 'Status')
            iconName = focused ? 'time' : 'time-outline';
          else if (route.name === 'Perfil')
            iconName = focused ? 'person' : 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#C27B6B', // Terracota da logo
        tabBarInactiveTintColor: '#A3B18A', // Verde da logo
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopWidth: 0,
          elevation: 10,
          height: 60,
          paddingBottom: 10,
        },
      })}>
      <Tab.Screen name="Cardápio" component={MenuScreen} />
      <Tab.Screen name="Status" component={OrderStatusScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Main" component={HomeTabs} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}
