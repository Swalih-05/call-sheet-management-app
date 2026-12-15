const STORAGE_KEY = 'callsheet_app_data';

export const PRODUCTION_HOUSE_NAME = 'Pauly Jr Pictures';

export function createEmptyCallSheet() {
  return {
    id: 'current',
    productionName: PRODUCTION_HOUSE_NAME,
    shootDay: '',
    shootDate: '',
    generalCrewCall: '',
    shootingCall: '',
    estimatedWrap: '',
    shootingLocation: '',
    directorName: '',
    productionManagerName: '',
    scenes: [],
    cast: [],
    lastSavedAt: null,
  };
}

export function getNextCastNumber(castList) {
  if (!Array.isArray(castList) || castList.length === 0) return 1;
  const maxNumber = castList.reduce((max, member) => {
    const num = Number(member.castNumber);
    return Number.isFinite(num) && num > max ? num : max;
  }, 0);
  return maxNumber + 1;
}

function normalizeCastMember(member, index) {
  const numericCastNumber = Number(member?.castNumber);
  return {
    id: member?.id || crypto.randomUUID(),
    castNumber:
      Number.isFinite(numericCastNumber) && numericCastNumber > 0
        ? numericCastNumber
        : index + 1,
    actorName: member?.actorName || '',
    characterName: member?.characterName || '',
    callTime: member?.callTime || '',
    makeupTime: member?.makeupTime || '',
    onSetTime: member?.onSetTime || '',
  };
}

function normalizeScene(scene, validCastIds) {
  const rawCastIds = Array.isArray(scene?.castIds) ? scene.castIds : [];
  return {
    id: scene?.id || crypto.randomUUID(),
    sceneNumber: scene?.sceneNumber || '',
    description: scene?.description || '',
    descriptionMl: scene?.descriptionMl || '',
    shootingTime: scene?.shootingTime || '',
    castIds: rawCastIds.filter((id) => validCastIds.has(id)),
  };
}

export function loadCallSheet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    const rawCast = Array.isArray(parsed.cast) ? parsed.cast : [];
    const cast = rawCast.map((member, index) => normalizeCastMember(member, index));
    const validCastIds = new Set(cast.map((member) => member.id));

    const rawScenes = Array.isArray(parsed.scenes) ? parsed.scenes : [];
    const scenes = rawScenes.map((scene) => normalizeScene(scene, validCastIds));

    return {
      id: parsed.id || 'current',
      productionName: PRODUCTION_HOUSE_NAME,
      shootDay: parsed.shootDay || '',
      shootDate: parsed.shootDate || '',
      // Migrate legacy generalCallTime field safely
      generalCrewCall: parsed.generalCrewCall || parsed.generalCallTime || '',
      shootingCall: parsed.shootingCall || '',
      estimatedWrap: parsed.estimatedWrap || '',
      shootingLocation: parsed.shootingLocation || '',
      directorName: parsed.directorName || '',
      productionManagerName: parsed.productionManagerName || '',
      scenes,
      cast,
      lastSavedAt: parsed.lastSavedAt || null,
    };
  } catch {
    return null;
  }
}

export function saveCallSheet(callSheet) {
  const dataToSave = {
    id: callSheet.id || 'current',
    productionName: PRODUCTION_HOUSE_NAME,
    shootDay: callSheet.shootDay || '',
    shootDate: callSheet.shootDate || '',
    generalCrewCall: callSheet.generalCrewCall || '',
    shootingCall: callSheet.shootingCall || '',
    estimatedWrap: callSheet.estimatedWrap || '',
    shootingLocation: callSheet.shootingLocation || '',
    directorName: callSheet.directorName || '',
    productionManagerName: callSheet.productionManagerName || '',
    scenes: callSheet.scenes || [],
    cast: callSheet.cast || [],
    lastSavedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  return dataToSave;
}
