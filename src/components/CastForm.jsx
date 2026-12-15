import { Plus, Save, X } from 'lucide-react';
import { useState } from 'react';
import { getTranslations } from '../utils/i18n';
import { getNextCastNumber } from '../utils/storage';

export default function CastForm({
  lang = 'en',
  cast,
  editingCast,
  onSaveCast,
  onCancelEdit,
}) {
  const t = getTranslations(lang);

  const [actorName, setActorName] = useState(editingCast?.actorName || '');
  const [characterName, setCharacterName] = useState(
    editingCast?.characterName || ''
  );
  const [callTime, setCallTime] = useState(editingCast?.callTime || '');
  const [makeupTime, setMakeupTime] = useState(editingCast?.makeupTime || '');
  const [onSetTime, setOnSetTime] = useState(editingCast?.onSetTime || '');
  const [errorKey, setErrorKey] = useState('');

  const inputClass =
    'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500';

  const labelClass =
    'mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300';

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedActor = actorName.trim();
    const trimmedCharacter = characterName.trim();

    if (!trimmedActor || !trimmedCharacter || !callTime) {
      setErrorKey('errCastFieldsRequired');
      return;
    }

    onSaveCast({
      id: editingCast ? editingCast.id : crypto.randomUUID(),
      castNumber: editingCast
        ? editingCast.castNumber
        : getNextCastNumber(cast),
      actorName: trimmedActor,
      characterName: trimmedCharacter,
      callTime,
      makeupTime,
      onSetTime,
    });

    if (!editingCast) {
      setActorName('');
      setCharacterName('');
      setCallTime('');
      setMakeupTime('');
      setOnSetTime('');
    }
    setErrorKey('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="actor-name" className={labelClass}>
            {t.actorNameLabel}
          </label>
          <input
            id="actor-name"
            type="text"
            placeholder={t.actorNamePlaceholder}
            value={actorName}
            onChange={(e) => {
              setActorName(e.target.value);
              if (errorKey) setErrorKey('');
            }}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="character-name" className={labelClass}>
            {t.characterNameLabel}
          </label>
          <input
            id="character-name"
            type="text"
            placeholder={t.characterNamePlaceholder}
            value={characterName}
            onChange={(e) => {
              setCharacterName(e.target.value);
              if (errorKey) setErrorKey('');
            }}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cast-call-time" className={labelClass}>
            {t.callTimeLabel}
          </label>
          <input
            id="cast-call-time"
            type="time"
            value={callTime}
            onChange={(e) => {
              setCallTime(e.target.value);
              if (errorKey) setErrorKey('');
            }}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cast-makeup-time" className={labelClass}>
            {t.makeupTimeLabel}{' '}
            <span className="text-slate-400 dark:text-slate-500">
              {t.optionalTag}
            </span>
          </label>
          <input
            id="cast-makeup-time"
            type="time"
            value={makeupTime}
            onChange={(e) => setMakeupTime(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cast-onset-time" className={labelClass}>
            {t.onSetTimeLabel}{' '}
            <span className="text-slate-400 dark:text-slate-500">
              {t.optionalTag}
            </span>
          </label>
          <input
            id="cast-onset-time"
            type="time"
            value={onSetTime}
            onChange={(e) => setOnSetTime(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {errorKey && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
          {t[errorKey]}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-brand/30 dark:bg-brand dark:text-neutral-950 dark:hover:bg-brand-hover"
        >
          {editingCast ? (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{t.updateCastBtn}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.addCastBtn}</span>
            </>
          )}
        </button>

        {editingCast && (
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
