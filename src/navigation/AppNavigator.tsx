import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CowListScreen from '@screens/CowListScreen';
import AddCowScreen from '@screens/AddCowScreen';
import CowDetailScreen from '@screens/CowDetailScreen';

export type RootStackParamList = {
  CowList: undefined;
  AddCow: undefined;
  CowDetail: {
    cow: {
      id: string;
      earTag: string;
      sex: 'Male' | 'Female';
      pen: string;
      status: 'Active' | 'In Treatment' | 'Deceased';
      weight?: number;
      createdAt: string;
      lastEventDate: string;
    };
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CowList"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="CowList" component={CowListScreen} />
        <Stack.Screen name="AddCow" component={AddCowScreen} />
        <Stack.Screen name="CowDetail" component={CowDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
