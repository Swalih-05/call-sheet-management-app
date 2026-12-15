import { describe, expect, it } from 'vitest';
import {
  mergeImportedScenes,
  parseImportedScenes,
} from '../utils/importScenes';

const sampleCast = [
  {
    id: 'cast-1',
    castNumber: 1,
    actorName: 'Mohanlal',
    characterName: 'Benz',
    callTime: '06:30',
  },
  {
    id: 'cast-2',
    castNumber: 2,
    actorName: 'Shobana',
    characterName: 'Lalitha',
    callTime: '07:00',
  },
];

describe('Scene Importer', () => {
  it('1. correctly parses valid scene entries', () => {
    const input =
      '01 | 08:00 AM | Hero enters the house | Mohanlal, Shobana\n02 | 01:30 PM | Tea shop conversation | Mohanlal';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.invalidCount).toBe(0);
    expect(result.validScenes).toHaveLength(2);
    expect(result.validScenes[0]).toMatchObject({
      sceneNumber: '01',
      shootingTime: '08:00',
      description: 'Hero enters the house',
      castIds: ['cast-1', 'cast-2'],
    });
    expect(result.validScenes[1]).toMatchObject({
      sceneNumber: '02',
      shootingTime: '13:30',
      description: 'Tea shop conversation',
      castIds: ['cast-1'],
    });
  });

  it('2. handles empty lines and unnecessary spaces', () => {
    const input =
      '\n   \n  03  |  09:15 AM  |   Family meeting   |  Mohanlal ,  Shobana  \n\n';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.rows).toHaveLength(1);
    expect(result.validScenes[0]).toMatchObject({
      sceneNumber: '03',
      shootingTime: '09:15',
      description: 'Family meeting',
      castIds: ['cast-1', 'cast-2'],
    });
  });

  it('3. preserves Malayalam Unicode descriptions', () => {
    const input =
      '04 | 10:00 AM | നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു, മഴയുള്ള പ്രഭാതം | Mohanlal';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.invalidCount).toBe(0);
    expect(result.validScenes[0].description).toBe(
      'നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു, മഴയുള്ള പ്രഭാതം'
    );
  });

  it('4. detects missing scene numbers', () => {
    const input = ' | 08:00 AM | Missing number | Mohanlal';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.validScenes).toHaveLength(0);
    expect(result.rows[0].isValid).toBe(false);
    expect(result.rows[0].errorKey).toBe('errImportMissingSceneNumber');
  });

  it('5. detects missing descriptions', () => {
    const input = '05 | 08:00 AM |   | Mohanlal';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.validScenes).toHaveLength(0);
    expect(result.rows[0].isValid).toBe(false);
    expect(result.rows[0].errorKey).toBe('errImportMissingDescription');
  });

  it('6. detects invalid shooting times', () => {
    const input = '06 | 25:99 PM | Invalid time scene | Mohanlal';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.validScenes).toHaveLength(0);
    expect(result.rows[0].isValid).toBe(false);
    expect(result.rows[0].errorKey).toBe('errImportInvalidTime');
  });

  it('7. identifies unknown cast members without creating them', () => {
    const input = '07 | 11:00 AM | Market scene | Mohanlal, Unknown Actor';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.validScenes).toHaveLength(0);
    expect(result.rows[0].isValid).toBe(false);
    expect(result.rows[0].errorKey).toBe('errImportUnknownCast');
    expect(result.rows[0].errorValue).toBe('Unknown Actor');
  });

  it('8. detects duplicate scene numbers against existing scenes and within batch', () => {
    const existing = [
      { id: 's-1', sceneNumber: '01', description: 'Existing', shootingTime: '07:00', castIds: [] },
    ];
    const input = [
      '01 | 08:00 AM | Duplicate of existing | Mohanlal',
      '02 | 09:00 AM | Valid new scene | Mohanlal',
      '02 | 10:00 AM | Duplicate in batch | Shobana',
    ].join('\n');

    const result = parseImportedScenes(input, existing, sampleCast);

    expect(result.validScenes).toHaveLength(1);
    expect(result.validScenes[0].sceneNumber).toBe('02');
    expect(result.invalidCount).toBe(2);
    expect(result.rows[0].errorKey).toBe('errImportDuplicateScene');
    expect(result.rows[2].errorKey).toBe('errImportDuplicateScene');
  });

  it('9. correctly associates existing cast IDs case-insensitively', () => {
    const input = '08 | 02:00 PM | Dialogue | mohanlal, SHOBANA';
    const result = parseImportedScenes(input, [], sampleCast);

    expect(result.validScenes[0].castIds).toEqual(['cast-1', 'cast-2']);
  });

  it('10 & 11 & 12. imports only valid scenes, preserves existing scenes, and sorts chronologically', () => {
    const existing = [
      {
        id: 'existing-1',
        sceneNumber: '10',
        description: 'Afternoon chase',
        shootingTime: '14:00',
        castIds: ['cast-1'],
      },
    ];
    const input = [
      '02 | 09:00 AM | Morning scene | Shobana',
      '10 | 10:00 AM | Duplicate should not overwrite | Mohanlal',
      '11 | bad-time | Invalid should not import | Mohanlal',
    ].join('\n');

    const parsed = parseImportedScenes(input, existing, sampleCast);
    const merged = mergeImportedScenes(existing, parsed.validScenes);

    expect(merged).toHaveLength(2);
    expect(merged[0].sceneNumber).toBe('02');
    expect(merged[1]).toEqual(existing[0]);
  });
});
