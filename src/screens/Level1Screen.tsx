import React, { useRef } from 'react';

import {
  View,
  Text,
  Image,
  Animated,
  PanResponder,
} from 'react-native';

type Props = {
  selectedCharacter: 'char1' | 'char2';
};

function Level1Screen({ selectedCharacter }: Props) {
  // Stores the character's current animated position
  const pan = useRef(new Animated.ValueXY()).current;

  // Handles touch and drag gestures
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      // Called when the user starts dragging
      onPanResponderGrant: () => {
        pan.extractOffset();
      },

      // Updates the character's position while dragging
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),

      // Called when the user releases the character
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    })
  ).current;

  return (
    <View>
      <Text>Welcome to Level 1</Text>

      <Animated.View
        {...panResponder.panHandlers}
        style={{
          transform: pan.getTranslateTransform(),
        }}
      >
        <Image
          source={
            selectedCharacter === 'char1'
              ? require('../../assets/char1.jpg')
              : require('../../assets/char2.png')
          }
          style={{ width: 150, height: 150 }}
        />
      </Animated.View>
    </View>
  );
}

export default Level1Screen;
