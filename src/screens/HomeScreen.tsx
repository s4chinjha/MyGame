import React from 'react';
import { View, Text, Pressable } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

import LevelCard from '../components/LevelCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: Props) {
  return (
    <View>
      <View>
        <Text>Welcome to My Game</Text>

        <Pressable onPress={() => navigation.navigate('Settings')}>
          <Text>⚙️</Text>
        </Pressable>
      </View>

      <Text>Choose your level</Text>

      <Pressable onPress={() => navigation.navigate('Level1')}>
        <LevelCard level={1} title="Beginner" />
      </Pressable>

      <Pressable>
        <LevelCard level={2} title="Advanced" />
      </Pressable>
    </View>
  );
}

export default HomeScreen;
