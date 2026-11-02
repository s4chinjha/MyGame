import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<'char1' | 'char2'>(
    'char1',
  );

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
