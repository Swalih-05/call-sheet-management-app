import { Plus, Save, X } from 'lucide-react';
import { useState } from 'react';
import { getTranslations } from '../utils/i18n';
import { hasDuplicateSceneNumber } from '../utils/sortScenes';

export default function SceneForm({
  lang = 'en',
  scenes,
  cast,
  editingScene,
  onSaveScene,
  onCancelEdit,
}) {
  const t = getTranslations(lang);

  const [sceneNumber, setSceneNumber] = useState(
    editingScene?.sceneNumber || ''
  );
  const [description, setDescription] = useState(
    editingScene?.description || ''
  );
  const [descriptionMl, setDescriptionMl] = useState(
    editingScene?.descriptionMl || ''
  );
  const [shootingTime, setShootingTime] = useState(
    editingScene?.shootingTime || ''
  );
  const [selectedCastIds, setSelectedCastIds] = useState(
    editingScene?.castIds || []
  );
  const [errorState, setErrorState] = useState(null);

  const validCastIdSet = new Set(cast.map((member) => member.id));
  const activeCastIds = selectedCastIds.filter((id) => validCastIdSet.has(id));

  const inputClass =
    'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500';

  const labelClass =
    'mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300';

  const toggleCastMember = (castId) => {
    setSelectedCastIds((prev) =>
      prev.includes(castId)
        ? prev.filter((id) => id !== castId)
        : [...prev, castId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedNumber = sceneNumber.trim();
    const trimmedDesc = description.trim();

    if (!trimmedNumber || !trimmedDesc || !shootingTime) {
      setErrorState({ key: 'errSceneFieldsRequired' });
      return;
    }

    if (
      hasDuplicateSceneNumber(
        scenes,
        trimmedNumber,
        editingScene ? editingScene.id : null
      )
    ) {
      setErrorState({ key: 'errDuplicateScene', value: trimmedNumber });
      return;
    }

    onSaveScene({
      id: editingScene ? editingScene.id : crypto.randomUUID(),
      sceneNumber: trimmedNumber,
      description: trimmedDesc,
      descriptionMl: descriptionMl.trim(),
      shootingTime,
      castIds: activeCastIds,
    });

    if (!editingScene) {
      setSceneNumber('');
      setDescription('');
      setDescriptionMl('');
      setShootingTime('');
      setSelectedCastIds([]);
    }
    setErrorState(null);
  };

  const errorMessage = errorState
    ? errorState.key === 'errDuplicateScene'
      ? t.errDuplicateScene(errorState.value)
      : t[errorState.key]
    : '';

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div>
          <label htmlFor="scene-number" className={labelClass}>
            {t.sceneNumberLabel}
          </label>
          <input
            id="scene-number"
            type="text"
            placeholder={t.sceneNumberPlaceholder}
            value={sceneNumber}
            onChange={(e) => {
              setSceneNumber(e.target.value);
              if (errorState) setErrorState(null);
            }}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="scene-description" className={labelClass}>
            {t.sceneDescriptionLabel}
          </label>
          <input
            id="scene-description"
            type="text"
            placeholder={t.sceneDescriptionPlaceholder}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errorState) setErrorState(null);
            }}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="scene-time" className={labelClass}>
            {t.shootingTimeLabel}
          </label>
          <input
            id="scene-time"
            type="time"
            value={shootingTime}
            onChange={(e) => {
              setShootingTime(e.target.value);
              if (errorState) setErrorState(null);
            }}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="scene-description-ml" className={labelClass}>
          {t.sceneDescriptionMlLabel}{' '}
          <span className="text-slate-400 dark:text-slate-500">
            {t.optionalTag}
          </span>
        </label>
        <input
          id="scene-description-ml"
          type="text"
          placeholder={t.sceneDescriptionMlPlaceholder}
          value={descriptionMl}
          onChange={(e) => setDescriptionMl(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Participating Cast Checkboxes */}
      <fieldset className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        <legend className="px-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
          {t.participatingCastLabel}
        </legend>

        {cast.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.noCastForSceneHint}
          </p>
        ) : (
          <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {cast.map((member) => {
              const checked = activeCastIds.includes(member.id);
              return (
                <label
                  key={member.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    checked
                      ? 'border-brand bg-brand-soft/70 text-neutral-900 dark:border-brand/70 dark:bg-brand/15 dark:text-neutral-100'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700/60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCastMember(member.id)}
                    className="h-4 w-4 rounded border-neutral-300 accent-brand focus:ring-brand dark:border-neutral-600 dark:bg-neutral-700"
                  />
                  <span className="truncate">
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      {member.castNumber}
                    </strong>{' '}
                    – {member.actorName} ({member.characterName})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </fieldset>

      {errorMessage && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-brand/30 dark:bg-brand dark:text-neutral-950 dark:hover:bg-brand-hover"
        >
          {editingScene ? (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{t.updateSceneBtn}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.addSceneBtn}</span>
            </>
          )}
        </button>

        {editingScene && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.cancelBtn}</span>
          </button>
        )}
      </div>
    </form>
  );
}
