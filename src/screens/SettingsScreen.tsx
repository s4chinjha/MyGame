import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';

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
          source={require('../../assets/char1.jpg')}
          style={{ width: 100, height: 100 }}
        />
        <Text>
          {selectedCharacter === 'char1' ? 'Selected' : 'Select Character 1'}
        </Text>
      </Pressable>

      <Pressable onPress={() => setSelectedCharacter('char2')}>
        <Image
          source={require('../../assets/char2.png')}
          style={{ width: 100, height: 100 }}
        />
        <Text>
          {selectedCharacter === 'char2' ? 'Selected' : 'Select Character 2'}
        </Text>
      </Pressable>
    </View>
  );
}

export default SettingsScreen;
