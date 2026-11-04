import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';

import {
  initializeDatabase,
  getSelectedCharacter,
  saveSelectedCharacter,
} from './src/database/database';

function App() {
  const [selectedCharacter, setSelectedCharacter] =
    useState<'char1' | 'char2'>('char1');

  const [isLoading, setIsLoading] = useState(true);

  // Load saved character when app starts
  useEffect(() => {
    async function loadCharacter() {
      try {
        await initializeDatabase();

        const savedCharacter = await getSelectedCharacter();

        setSelectedCharacter(savedCharacter);
      } catch (error) {
        console.error('Failed to load character:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadCharacter();
  }, []);

  // Save character whenever selection changes
  const onSelectedCharacterUpdate = async (
    character: 'char1' | 'char2'
  ) => {
    try {
      await saveSelectedCharacter(character);
      console.log('Character saved:', character);
    } catch (error) {
      console.error('Failed to save character:', error);
    }
  };

  useEffect(() => {
    if (isLoading) return;

    onSelectedCharacterUpdate(selectedCharacter);
  }, [selectedCharacter, isLoading]);

  // Wait until database loading finishes
  if (isLoading) {
    return null;
  }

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
