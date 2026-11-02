import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { Dispatch, SetStateAction } from 'react';

import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import Level1Screen from '../screens/Level1Screen';

export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Level1: undefined;
};

type AppNavigatorProps = {
  selectedCharacter: 'char1' | 'char2';
  setSelectedCharacter: Dispatch<SetStateAction<'char1' | 'char2'>>;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator({
  selectedCharacter,
  setSelectedCharacter,
}: AppNavigatorProps) {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />

      <Stack.Screen name="Settings">
        {() => (
          <SettingsScreen
            selectedCharacter={selectedCharacter}
            setSelectedCharacter={setSelectedCharacter}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Level1">
        {() => <Level1Screen selectedCharacter={selectedCharacter} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default AppNavigator;
