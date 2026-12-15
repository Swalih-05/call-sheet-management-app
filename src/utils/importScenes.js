import { hasDuplicateSceneNumber, sortScenesChronologically } from './sortScenes';

export function parseImportTimeTo24h(rawTime) {
  const trimmed = String(rawTime || '').trim();
  if (!trimmed) return null;

  // Match 12-hour format like "08:00 AM" or "9:30 pm"
  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let hours = Number(match12[1]);
    const minutes = Number(match12[2]);
    const period = match12[3].toUpperCase();

    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
      return null;
    }
    if (period === 'AM') {
      hours = hours === 12 ? 0 : hours;
    } else {
      hours = hours === 12 ? 12 : hours + 12;
    }
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  // Match 24-hour format like "08:00" or "14:30"
  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})$/);
  if (match24) {
    const hours = Number(match24[1]);
    const minutes = Number(match24[2]);
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      return null;
    }
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  return null;
}

export function parseImportedScenes(
  rawText,
  existingScenes = [],
  existingCast = []
) {
  const lines = String(rawText || '').split(/\r?\n/);
  const castByName = new Map(
    existingCast.map((member) => [
      String(member.actorName || '').trim().toLowerCase(),
      member,
    ])
  );

  const seenBatchScenes = [];
  const rows = [];

  lines.forEach((rawLine, index) => {
    const trimmedLine = rawLine.trim();
    if (!trimmedLine) return;

    const lineNumber = index + 1;
    const parts = rawLine.split('|').map((part) => part.trim());

    if (parts.length < 3) {
      rows.push({
        lineNumber,
        rawLine: trimmedLine,
        sceneNumber: parts[0] || '',
        shootingTimeRaw: parts[1] || '',
        shootingTime: null,
        description: parts[2] || '',
        castNames: [],
        castIds: [],
        isValid: false,
        errorKey: 'errImportInvalidFormat',
        errorValue: null,
      });
      return;
    }

    const sceneNumber = parts[0];
    const shootingTimeRaw = parts[1];
    const description = parts[2];
    const castSegment = parts.slice(3).join(' ').trim();
    const castNames = castSegment
      ? castSegment
          .split(',')
          .map((name) => name.trim())
          .filter(Boolean)
      : [];

    let errorKey = '';
    let errorValue = null;
    const shootingTime = parseImportTimeTo24h(shootingTimeRaw);

    if (!sceneNumber) {
      errorKey = 'errImportMissingSceneNumber';
    } else if (!shootingTime) {
      errorKey = 'errImportInvalidTime';
    } else if (!description) {
      errorKey = 'errImportMissingDescription';
    } else if (
      hasDuplicateSceneNumber(existingScenes, sceneNumber) ||
      hasDuplicateSceneNumber(seenBatchScenes, sceneNumber)
    ) {
      errorKey = 'errImportDuplicateScene';
      errorValue = sceneNumber;
    }

    const matchedCastIds = [];
    const unknownCastNames = [];

    castNames.forEach((name) => {
      const matched = castByName.get(name.toLowerCase());
      if (!matched) {
        unknownCastNames.push(name);
      } else if (!matchedCastIds.includes(matched.id)) {
        matchedCastIds.push(matched.id);
      }
    });

    if (!errorKey && unknownCastNames.length > 0) {
      errorKey = 'errImportUnknownCast';
      errorValue = unknownCastNames.join(', ');
    }

    const isValid = !errorKey;
    if (isValid) {
      seenBatchScenes.push({ sceneNumber });
    }

    rows.push({
      lineNumber,
      rawLine: trimmedLine,
      sceneNumber,
      shootingTimeRaw,
      shootingTime,
      description,
      castNames,
      castIds: isValid ? matchedCastIds : [],
      isValid,
      errorKey,
      errorValue,
    });
  });

  const validScenes = rows
    .filter((row) => row.isValid)
    .map((row) => ({
      id: crypto.randomUUID(),
      sceneNumber: row.sceneNumber,
      description: row.description,
      shootingTime: row.shootingTime,
      castIds: row.castIds,
    }));

  const invalidCount = rows.filter((row) => !row.isValid).length;

  return { rows, validScenes, invalidCount };
}

export function mergeImportedScenes(existingScenes = [], validImportedScenes = []) {
  return sortScenesChronologically([...existingScenes, ...validImportedScenes]);
}
