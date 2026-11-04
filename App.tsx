import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<'char1' | 'char2'>(
    'char1',
  );

  const onSelectedCharacterUpdate = (selectedCharacter: 'char1' | 'char2') => {
    console.log('New value: ', selectedCharacter);
    // 1. Update value in databse
  };

  useEffect(() => {
    onSelectedCharacterUpdate(selectedCharacter);
  }, [selectedCharacter]);

  return (
    <NavigationContainer>
      <AppNavigator
        selectedCharacter={selectedCharacter}
        setSelectedCharacter={setSelectedCharacter}
      />
    </NavigationContainer>
  );
}

export default App;
