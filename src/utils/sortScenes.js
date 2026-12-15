export function sortScenesChronologically(scenes) {
  return [...scenes].sort((a, b) => {
    const timeA = a.shootingTime || '';
    const timeB = b.shootingTime || '';
    if (timeA !== timeB) {
      return timeA.localeCompare(timeB);
    }
    return String(a.sceneNumber || '').localeCompare(String(b.sceneNumber || ''), undefined, {
      numeric: true,
    });
  });
}

export function hasDuplicateSceneNumber(scenes, sceneNumber, editingId = null) {
  const normalized = sceneNumber.trim().toLowerCase();
  if (!normalized) return false;

  return scenes.some(
    (scene) =>
      scene.id !== editingId &&
      String(scene.sceneNumber).trim().toLowerCase() === normalized
  );
}

export function getSceneCastDisplay(scene, castList) {
  const castIds = Array.isArray(scene?.castIds) ? scene.castIds : [];
  if (castIds.length === 0) return '—';

  const castById = new Map(castList.map((member) => [member.id, member]));
  const numbers = castIds
    .map((id) => castById.get(id)?.castNumber)
    .filter((num) => Number.isFinite(Number(num)))
    .sort((a, b) => a - b);

  return numbers.length > 0 ? numbers.join(', ') : '—';
}

export function getSceneDescription(scene, lang = 'en') {
  if (lang === 'ml' && scene?.descriptionMl && scene.descriptionMl.trim()) {
    return scene.descriptionMl;
  }
  return scene?.description || '';
}
