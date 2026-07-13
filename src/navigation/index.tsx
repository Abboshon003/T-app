import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen} from '../screens/HomeScreen';
import {ReceiptsScreen} from '../screens/ReceiptsScreen';
import {FlexScreen} from '../screens/FlexScreen';
import {LogMomentScreen} from '../screens/LogMomentScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {useStore} from '../state/store';
import {palette} from '../theme';
import type {RootStackParamList, TabParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabParamList>();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: palette.bg,
    card: palette.bgElevated,
    text: palette.text,
    border: 'rgba(255,255,255,0.08)',
    primary: palette.accent,
  },
};

function tabIcon(emoji: string) {
  return ({focused}: {focused: boolean}) => (
    <Text style={[styles.icon, !focused && styles.iconDim]}>{emoji}</Text>
  );
}

function HomeTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: palette.text,
        tabBarInactiveTintColor: palette.textFaint,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tabs.Screen
        name="Home"
        component={HomeScreen}
        options={{title: 'aura', tabBarIcon: tabIcon('🔮')}}
      />
      <Tabs.Screen
        name="Receipts"
        component={ReceiptsScreen}
        options={{title: 'receipts', tabBarIcon: tabIcon('🧾')}}
      />
      <Tabs.Screen
        name="Flex"
        component={FlexScreen}
        options={{title: 'flex', tabBarIcon: tabIcon('🚀')}}
      />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const {hydrated, profile} = useStore();

  if (!hydrated) {
    return null;
  }

  return (
    <NavigationContainer theme={theme}>
      {profile === null ? (
        <OnboardingScreen />
      ) : (
        <Stack.Navigator screenOptions={{headerShown: false}}>
          <Stack.Screen name="Tabs" component={HomeTabs} />
          <Stack.Screen
            name="LogMoment"
            component={LogMomentScreen}
            options={{presentation: 'modal'}}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  icon: {fontSize: 20},
  iconDim: {opacity: 0.45},
  tabBar: {
    backgroundColor: palette.bgElevated,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  tabLabel: {fontSize: 11, fontWeight: '700'},
});
