import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';

import { CHARACTER_IMAGE_SOURCES } from '../config/characters';

type Props = {
  selectedCharacter: 'char1' | 'char2';
  setSelectedCharacter: (character: 'char1' | 'char2') => void;
};

function SettingsScreen({ selectedCharacter, setSelectedCharacter }: Props) {
  return (
    <View>
      <Text>Settings</Text>
      <Text>Choose your character</Text>

      <Pressable onPress={() => setSelectedCharacter('char1')}>
        <Image
          source={CHARACTER_IMAGE_SOURCES.char1}
          style={{ width: 100, height: 100 }}
          onError={event =>
            console.warn('Character 1 image failed:', event.nativeEvent.error)
          }
        />
        <Text>
          {selectedCharacter === 'char1' ? 'Selected' : 'Select Character 1'}
        </Text>
      </Pressable>

      <Pressable onPress={() => setSelectedCharacter('char2')}>
        <Image
          source={CHARACTER_IMAGE_SOURCES.char2}
          style={{ width: 100, height: 100 }}
          onError={event =>
            console.warn('Character 2 image failed:', event.nativeEvent.error)
          }
        />
        <Text>
          {selectedCharacter === 'char2' ? 'Selected' : 'Select Character 2'}
        </Text>
      </Pressable>
    </View>
  );
}

export default SettingsScreen;
