import { open } from 'react-native-nitro-sqlite';

// Open or create the database
export const db = open({
  name: 'mygame.db',
});

// Create the settings table
export async function initializeDatabase() {
  await db.executeAsync(`
    CREATE TABLE IF NOT EXISTS player_settings (
      id INTEGER PRIMARY KEY,
      selected_character TEXT NOT NULL
    )
  `);

  // Insert the default character if no record exists
  await db.executeAsync(
    `INSERT OR IGNORE INTO player_settings
     (id, selected_character)
     VALUES (1, 'char1')`
  );
}

// Retrieve the saved character
export async function getSelectedCharacter(): Promise<'char1' | 'char2'> {
  const { rows } = await db.executeAsync<{
    selected_character: string;
  }>(
    `SELECT selected_character
     FROM player_settings
     WHERE id = ?`,
    [1]
  );

  const character = rows.item(0)?.selected_character;

  if (character === 'char1' || character === 'char2') {
    return character;
  }

  return 'char1';
}

// Save the selected character
export async function saveSelectedCharacter(
  character: 'char1' | 'char2'
) {
  await db.executeAsync(
    `UPDATE player_settings
     SET selected_character = ?
     WHERE id = ?`,
    [character, 1]
  );
}
