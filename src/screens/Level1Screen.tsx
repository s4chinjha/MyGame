import React, { useMemo, useRef, useState } from 'react';

import type {
  ImageSourcePropType,
  LayoutChangeEvent,
  LayoutRectangle,
} from 'react-native';

import {
  View,
  Text,
  Image,
  Animated,
  PanResponder,
  StyleSheet,
} from 'react-native';

import { CHARACTER_IMAGE_SOURCES } from '../config/characters';

type Props = {
  selectedCharacter: 'char1' | 'char2';
};

const DROP_ZONE_WIDTH = 220;
const DROP_ZONE_HEIGHT = 220;
const CHARACTER_SIZE = 150;

function isInsideDropZone(
  x: number,
  y: number,
  layout: LayoutRectangle,
): boolean {
  return (
    x >= layout.x &&
    x <= layout.x + layout.width &&
    y >= layout.y &&
    y <= layout.y + layout.height
  );
}

function Level1Screen({ selectedCharacter }: Props) {
  // Animated position for the draggable character
  const pan = useRef(new Animated.ValueXY()).current;
  // Absolute screen position of the character (mirrors pan for drop detection)
  const charPosition = useRef({ x: 0, y: 0 });

  // Drop zone state
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [droppedImage, setDroppedImage] = useState<{
    source: ImageSourcePropType;
    type: 'char1' | 'char2';
  } | null>(null);

  const dropZoneLayoutRef = useRef<LayoutRectangle | null>(null);
  const characterLayoutRef = useRef<{ x: number; y: number } | null>(null);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,

        // Called when the user starts dragging
        onPanResponderGrant: () => {
          pan.extractOffset();
        },

        // Updates the character's position while dragging
        onPanResponderMove: (e, gestureState) => {
          const { dx, dy } = gestureState;
          const newX = charPosition.current.x + dx;
          const newY = charPosition.current.y + dy;
          pan.setValue({ x: newX, y: newY });

          // Check if currently over the drop zone
          const layout = dropZoneLayoutRef.current;
          if (layout) {
            const characterLayout = characterLayoutRef.current;
            const over = isInsideDropZone(
              (characterLayout?.x ?? 0) + newX + CHARACTER_SIZE / 2,
              (characterLayout?.y ?? 0) + newY + CHARACTER_SIZE / 2,
              layout,
            );
            setIsOverDropZone(over);
          }
        },

        // Called when the user releases the character
        onPanResponderRelease: (e, gestureState) => {
          const { dx, dy } = gestureState;
          const finalX = charPosition.current.x + dx;
          const finalY = charPosition.current.y + dy;
          charPosition.current = { x: finalX, y: finalY };
          pan.flattenOffset();

          setIsOverDropZone(false);

          // Check if dropped inside the drop zone
          const layout = dropZoneLayoutRef.current;
          const characterLayout = characterLayoutRef.current;

          if (
            layout &&
            isInsideDropZone(
              (characterLayout?.x ?? 0) + finalX + CHARACTER_SIZE / 2,
              (characterLayout?.y ?? 0) + finalY + CHARACTER_SIZE / 2,
              layout,
            )
          ) {
            setDroppedImage({
              source: CHARACTER_IMAGE_SOURCES[selectedCharacter],
              type: selectedCharacter,
            });

            // pan is a translation from the character's original layout,
            // so subtract that layout offset from the drop zone center.
            const centerX =
              layout.x +
              (layout.width - CHARACTER_SIZE) / 2 -
              (characterLayout?.x ?? 0);
            const centerY =
              layout.y +
              (layout.height - CHARACTER_SIZE) / 2 -
              (characterLayout?.y ?? 0);
            Animated.timing(pan, {
              toValue: { x: centerX, y: centerY },
              duration: 300,
              useNativeDriver: false,
            }).start(() => {
              charPosition.current = { x: centerX, y: centerY };
            });
          }
        },

        onPanResponderTerminate: () => {
          setIsOverDropZone(false);
        },
      }),
    [pan, selectedCharacter],
  );

  const handleDropZoneLayout = (event: LayoutChangeEvent) => {
    dropZoneLayoutRef.current = event.nativeEvent.layout;
  };

  const handleCharacterLayout = (event: LayoutChangeEvent) => {
    const { x, y } = event.nativeEvent.layout;
    characterLayoutRef.current = { x, y };
  };

  const characterSource = CHARACTER_IMAGE_SOURCES[selectedCharacter];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Level 1 - Drop Zone</Text>

      {/* Drop Zone Box */}
      <View
        style={[styles.dropZone, isOverDropZone && styles.dropZoneActive]}
        onLayout={handleDropZoneLayout}
      >
        <Text style={styles.dropZoneText}>Drop Here</Text>
        {!droppedImage && (
          <Text style={styles.dropZoneHint}>Drag the character here</Text>
        )}
        {droppedImage && (
          <Image
            source={droppedImage.source}
            style={styles.droppedImage}
            onError={event =>
              console.warn(
                'Dropped character image failed:',
                event.nativeEvent.error,
              )
            }
          />
        )}
      </View>

      {/* Draggable Character */}
      <Animated.View
        {...panResponder.panHandlers}
        onLayout={handleCharacterLayout}
        style={[
          styles.characterWrapper,
          { transform: pan.getTranslateTransform() },
        ]}
      >
        <Image
          source={characterSource}
          style={styles.characterImage}
          onError={event =>
            console.warn(
              'Character image failed:',
              characterSource.uri,
              event.nativeEvent.error,
            )
          }
        />
      </Animated.View>

      <Text style={styles.instruction}>
        Drag the character image and drop it into the "Drop Here" box.
      </Text>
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

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  dropZone: {
    width: DROP_ZONE_WIDTH,
    height: DROP_ZONE_HEIGHT,
    borderWidth: 2,
    borderColor: '#999',
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
    marginBottom: 30,
  },

  dropZoneActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e9',
    borderWidth: 3,
  },

  dropZoneText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
  },

  dropZoneHint: {
    fontSize: 13,
    color: '#999',
    marginTop: 8,
  },

  droppedImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
  },

  characterWrapper: {
    width: CHARACTER_SIZE,
    height: CHARACTER_SIZE,
  },

  characterImage: {
    width: CHARACTER_SIZE,
    height: CHARACTER_SIZE,
  },

  instruction: {
    marginTop: 20,
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
});

export default Level1Screen;
