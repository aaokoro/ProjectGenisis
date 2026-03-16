import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import MapScreen from '../screens/MapScreen';
import CommunityScreen from '../screens/CommunityScreen';
import BusinessScreen from '../screens/BusinessScreen';
import RetrofitScreen from '../screens/RetrofitScreen';
import { TEAL, BORDER_TEAL, TEXT_MUTED } from '../constants/colors';

export type MainTabParamList = {
  Map: undefined;
  Community: undefined;
  Business: undefined;
  Retrofit: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(6,12,9,0.95)',
          borderTopWidth: 0.5,
          borderTopColor: BORDER_TEAL,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: TEAL,
        tabBarInactiveTintColor: TEXT_MUTED,
        tabBarLabelStyle: { fontSize: 11 },
        tabBarShowLabel: true,
      }}
    >
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>🗺</Text>,
        }}
      />
      <Tab.Screen
        name="Community"
        component={CommunityScreen}
        options={{
          tabBarLabel: 'Impact',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>👥</Text>,
        }}
      />
      <Tab.Screen
        name="Business"
        component={BusinessScreen}
        options={{
          tabBarLabel: 'Model',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>💲</Text>,
        }}
      />
      <Tab.Screen
        name="Retrofit"
        component={RetrofitScreen}
        options={{
          tabBarLabel: 'Fleet',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⚡</Text>,
        }}
      />
    </Tab.Navigator>
  );
}
