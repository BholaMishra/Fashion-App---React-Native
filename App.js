import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import screens - make sure these files exist
import CollectionsScreen from './src/screens/CollectionsScreen';
import OutfitsScreen from './src/screens/OutfitsScreen';
import ItemsScreen from './src/screens/ItemsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Collections') {
                iconName = 'home-outline';
              } else if (route.name === 'Outfits') {
                iconName = 'library-outline';
              } else if (route.name === 'Items') {
                iconName = 'bookmark-outline';
              }

              return <Ionicons name={iconName} size={22} color={color} />;
            },
            tabBarActiveTintColor: '#FF6B6B',
            tabBarInactiveTintColor: '#B0B0B0',
            headerShown: false,
            tabBarShowLabel: false,
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopWidth: 0,
              elevation: 8,
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: -2,
              },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              paddingBottom: 8,
              paddingTop: 8,
              height: 65,
            },
          })}
        >
          <Tab.Screen 
            name="Collections" 
            component={CollectionsScreen}
            options={{
              tabBarIcon: ({ focused, size }) => (
                <Ionicons 
                  name="home-outline" 
                  size={22} 
                  color={focused ? '#FF6B6B' : '#B0B0B0'} 
                />
              ),
            }}
          />
          <Tab.Screen 
            name="Outfits" 
            component={OutfitsScreen}
            options={{
              tabBarIcon: ({ focused, size }) => (
                <Ionicons 
                  name="library-outline" 
                  size={22} 
                  color={focused ? '#FF6B6B' : '#B0B0B0'} 
                />
              ),
            }}
          />
          <Tab.Screen 
            name="Items" 
            component={ItemsScreen}
            options={{
              tabBarIcon: ({ focused, size }) => (
                <Ionicons 
                  name="bookmark-outline" 
                  size={22} 
                  color={focused ? '#FF6B6B' : '#B0B0B0'} 
                />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}