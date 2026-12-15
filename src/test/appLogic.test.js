import { describe, expect, it } from 'vitest';
import {
  getTranslations,
  loadLanguagePreference,
  loadThemePreference,
  saveLanguagePreference,
  saveThemePreference,
  TRANSLATIONS,
} from '../utils/i18n';
import {
  getSceneCastDisplay,
  getSceneDescription,
  sortScenesChronologically,
} from '../utils/sortScenes';
import {
  createEmptyCallSheet,
  loadCallSheet,
  saveCallSheet,
} from '../utils/storage';

describe('LocalStorage and Saving', () => {
  it('saves, loads, and updates call sheet data while preserving existing fields', () => {
    const initial = {
      ...createEmptyCallSheet(),
      shootDay: 'Shoot Day 01',
      shootDate: '2026-12-24',
      generalCrewCall: '06:00',
      shootingLocation: 'Fort Kochi',
      cast: [
        {
          id: 'c1',
          castNumber: 1,
          actorName: 'Mohanlal',
          characterName: 'Benz',
          callTime: '06:30',
        },
      ],
      scenes: [
        {
          id: 's1',
          sceneNumber: '1',
          description: 'Opening',
          shootingTime: '08:00',
          castIds: ['c1'],
        },
      ],
    };

    saveCallSheet(initial);
    const loaded = loadCallSheet();
    expect(loaded.shootDay).toBe('Shoot Day 01');
    expect(loaded.scenes).toHaveLength(1);
    expect(loaded.lastSavedAt).toBeTruthy();

    saveCallSheet({ ...loaded, shootingLocation: 'Alappuzha' });
    const updated = loadCallSheet();
    expect(updated.shootingLocation).toBe('Alappuzha');
    expect(updated.cast).toHaveLength(1);
    expect(updated.scenes).toHaveLength(1);
  });
});

describe('Scene and Cast Management', () => {
  it('sorts scenes chronologically by shooting time', () => {
    const scenes = [
      { id: '1', sceneNumber: '8', shootingTime: '14:00' },
      { id: '2', sceneNumber: '3', shootingTime: '07:30' },
      { id: '3', sceneNumber: '5', shootingTime: '11:00' },
    ];

    const sorted = sortScenesChronologically(scenes);
    expect(sorted.map((s) => s.sceneNumber)).toEqual(['3', '5', '8']);
  });

  it('resolves cast associations and safely ignores deleted cast IDs', () => {
    const cast = [
      { id: 'c1', castNumber: 1, actorName: 'Actor A' },
      { id: 'c2', castNumber: 2, actorName: 'Actor B' },
    ];
    const scene = { id: 's1', castIds: ['c2', 'c1'] };
    expect(getSceneCastDisplay(scene, cast)).toBe('1, 2');

    // Simulate deleting c1
    const remainingCast = cast.filter((c) => c.id !== 'c1');
    expect(getSceneCastDisplay(scene, remainingCast)).toBe('2');
  });

  it('returns Malayalam scene description in Malayalam mode and falls back to original when empty', () => {
    const bilingualScene = {
      id: 's1',
      description: 'Hero enters the house',
      descriptionMl: 'നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു',
    };
    const englishOnlyScene = {
      id: 's2',
      description: 'Establishing shot',
      descriptionMl: '',
    };

    expect(getSceneDescription(bilingualScene, 'en')).toBe(
      'Hero enters the house'
    );
    expect(getSceneDescription(bilingualScene, 'ml')).toBe(
      'നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു'
    );
    expect(getSceneDescription(englishOnlyScene, 'ml')).toBe(
      'Establishing shot'
    );
  });
});

describe('Language and Theme Preferences', () => {
  it('provides complete English and Malayalam translations', () => {
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    const mlKeys = Object.keys(TRANSLATIONS.ml).sort();
    expect(mlKeys).toEqual(enKeys);
    expect(getTranslations('ml').dailyCallSheetHeading).toBe(
      'പ്രതിദിന ഷൂട്ടിംഗ് വിവരങ്ങൾ'
    );
  });

  it('persists independent Creator/Viewer languages and theme without altering call sheet data', () => {
    saveCallSheet({
      ...createEmptyCallSheet(),
      shootDate: '2026-12-24',
      shootingLocation: 'Kochi',
      generalCrewCall: '06:00',
    });

    saveLanguagePreference(false, 'en');
    saveLanguagePreference(true, 'ml');
    saveThemePreference('dark');

    expect(loadLanguagePreference(false)).toBe('en');
    expect(loadLanguagePreference(true)).toBe('ml');
    expect(loadThemePreference()).toBe('dark');

    const loaded = loadCallSheet();
    expect(loaded.shootingLocation).toBe('Kochi');
  });
});
