// App.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import semua screen
import RegisterScreen from './screens/RegisterScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import OrderScreen from './screens/OrderScreen';      // ✅ pastikan file ini ada
import ProfileScreen from './screens/ProfileScreen'; // ✅ pastikan file ini ada

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Simulasi data user (bisa diganti dengan state/auth nanti)
const mockUser = {
  name: 'Muhammad Muharrom',
  email: 'muharrom@example.com',
  phone: '081234567890',
};

function MainMenu() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Orders') iconName = 'list';
          else if (route.name === 'Profile') iconName = 'person';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#009966',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      {/* Gunakan children untuk passing props, bukan inline function di 'component' */}
      <Tab.Screen name="Home" options={{ title: 'Beranda' }}>
        {props => <HomeScreen {...props} user={mockUser} />}
      </Tab.Screen>

      <Tab.Screen name="Orders" options={{ title: 'Pesanan' }}>
        {props => <OrderScreen {...props} user={mockUser} />}
      </Tab.Screen>

      <Tab.Screen name="Profile" options={{ title: 'Profil' }}>
        {props => <ProfileScreen {...props} user={mockUser} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainMenu" component={MainMenu} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}