import bulba from './assets/pokemon-folders/bulba.png';
import chara from './assets/pokemon-folders/chara.png';
import chic from './assets/pokemon-folders/chic.png';
import picka from './assets/pokemon-folders/picka.png';
import slowed from './assets/pokemon-folders/slowed.png';
import squirt from './assets/pokemon-folders/squirt.png';

export const POKEMON_FOLDER_ICONS = [
  { id: 'bulba', name: 'Bulbasaur', src: bulba },
  { id: 'chara', name: 'Charmander', src: chara },
  { id: 'chic', name: 'Chikorita', src: chic },
  { id: 'picka', name: 'Pikachu', src: picka },
  { id: 'slowed', name: 'Slowpoke', src: slowed },
  { id: 'squirt', name: 'Squirtle', src: squirt },
];

const STORAGE_KEY = 'pokemon_folder_icons_map';
const ROTATION_INDEX_KEY = 'pokemon_folder_rotation_idx';

function getStoredMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveStoredMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {}
}

function getStoredRotationIndex() {
  try {
    const raw = localStorage.getItem(ROTATION_INDEX_KEY);
    if (raw !== null) {
      return parseInt(raw, 10) || 0;
    }
  } catch (e) {}
  return 0;
}

function saveRotationIndex(idx) {
  try {
    localStorage.setItem(ROTATION_INDEX_KEY, String(idx));
  } catch (e) {}
}

/**
 * Assigns rotated Pokemon icons to any folders that don't have one yet.
 * Ensures existing and incoming folders rotate across all 6 Pokemon icons.
 */
export function syncFolderIcons(folders = []) {
  const map = getStoredMap();
  let rotationIdx = getStoredRotationIndex();
  let updated = false;

  folders.forEach((folder) => {
    if (folder && folder.id !== undefined && folder.id !== null) {
      const key = String(folder.id);
      if (map[key] === undefined) {
        map[key] = rotationIdx % POKEMON_FOLDER_ICONS.length;
        rotationIdx = (rotationIdx + 1) % POKEMON_FOLDER_ICONS.length;
        updated = true;
      }
    }
  });

  if (updated) {
    saveStoredMap(map);
    saveRotationIndex(rotationIdx);
  }
}

/**
 * Returns the Pokemon folder icon image src for a given folder ID.
 * If not yet assigned, assigns the next one in rotation.
 */
export function getFolderIconSrc(folderId) {
  if (folderId === undefined || folderId === null) {
    return POKEMON_FOLDER_ICONS[0].src;
  }

  const key = String(folderId);
  const map = getStoredMap();

  if (map[key] !== undefined && POKEMON_FOLDER_ICONS[map[key]]) {
    return POKEMON_FOLDER_ICONS[map[key]].src;
  }

  // Not mapped yet: assign next rotated index
  let rotationIdx = getStoredRotationIndex();
  const assignedIdx = rotationIdx % POKEMON_FOLDER_ICONS.length;
  map[key] = assignedIdx;
  saveStoredMap(map);
  saveRotationIndex(assignedIdx + 1);

  return POKEMON_FOLDER_ICONS[assignedIdx].src;
}

/**
 * Get preview of the next Pokemon folder icon that will be used for a newly created folder.
 */
export function getNextFolderIconPreview() {
  const rotationIdx = getStoredRotationIndex();
  return POKEMON_FOLDER_ICONS[rotationIdx % POKEMON_FOLDER_ICONS.length].src;
}
