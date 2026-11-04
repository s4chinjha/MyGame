import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

import LevelCard from '../components/LevelCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Welcome to My Game</Text>

        <Pressable
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.settingsIcon}>⚙️</Text>
        </Pressable>
      </View>

      {/* Level Selection */}
      <Text style={styles.subheading}>Choose your level</Text>

      <Pressable
        style={styles.levelButton}
        onPress={() => navigation.navigate('Level1')}
      >
        <LevelCard level={1} title="Beginner" />
      </Pressable>

      <Pressable style={styles.levelButton}>
        <LevelCard level={2} title="Advanced" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
  },

  settingsButton: {
    padding: 10,
  },

  settingsIcon: {
    fontSize: 24,
  },

  subheading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 25,
  },

  levelButton: {
    width: '100%',
    marginBottom: 15,
  },
});

export default HomeScreen;
