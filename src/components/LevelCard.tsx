import React from 'react';
import { View, Text } from 'react-native';

type LevelCardProps = {
  level: number;
  title: string;
};

function LevelCard({ level, title }: LevelCardProps) {
  return (
    <View>
      <Text>Level {level}</Text>
      <Text>{title}</Text>
    </View>
  );
}

export default LevelCard;
