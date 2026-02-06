import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { TabsParamList } from '../types/types';
import HomeStack from './HomeStack';
import RidesStack from './RidesStack';
import UserStack from './UserStack';

const Tab = createBottomTabNavigator<TabsParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator initialRouteName="Home">
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="Rides"
        component={RidesStack}
        options={{ title: 'Rides' }}
      />
      <Tab.Screen
        name="Users"
        component={UserStack}
        options={{ title: 'Users' }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
