import React from 'react';
import { View, Text, Image } from 'react-native';

type Props = {
  selectedCharacter: 'char1' | 'char2';
};

function Level1Screen({ selectedCharacter }: Props) {
  return (
    <View>
      <Text>Welcome to Level 1</Text>

      <Image
        source={
          selectedCharacter === 'char1'
            ? require('../../assets/char1.jpg')
            : require('../../assets/char2.png')
        }
        style={{ width: 150, height: 150 }}
      />
    </View>
  );
}

export default Level1Screen;
