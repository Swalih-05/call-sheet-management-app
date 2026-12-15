import { Plus, Save, X } from 'lucide-react';
import { useState } from 'react';
import { getNextCastNumber } from '../utils/storage';

export default function CastForm({
  cast,
  editingCast,
  onSaveCast,
  onCancelEdit,
}) {
  const [actorName, setActorName] = useState(editingCast?.actorName || '');
  const [characterName, setCharacterName] = useState(
    editingCast?.characterName || ''
  );
  const [callTime, setCallTime] = useState(editingCast?.callTime || '');
  const [makeupTime, setMakeupTime] = useState(editingCast?.makeupTime || '');
  const [onSetTime, setOnSetTime] = useState(editingCast?.onSetTime || '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedActor = actorName.trim();
    const trimmedCharacter = characterName.trim();

    if (!trimmedActor || !trimmedCharacter || !callTime) {
      setError(
        'Please enter actor name, character name, and individual call time.'
      );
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
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="actor-name"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Actor Name
          </label>
          <input
            id="actor-name"
            type="text"
            placeholder="e.g., Mohanlal"
            value={actorName}
            onChange={(e) => {
              setActorName(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="character-name"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Character Name
          </label>
          <input
            id="character-name"
            type="text"
            placeholder="e.g., Benz"
            value={characterName}
            onChange={(e) => {
              setCharacterName(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="cast-call-time"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Call Time
          </label>
          <input
            id="cast-call-time"
            type="time"
            value={callTime}
            onChange={(e) => {
              setCallTime(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="cast-makeup-time"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Makeup Time <span className="text-slate-400">(optional)</span>
          </label>
          <input
            id="cast-makeup-time"
            type="time"
            value={makeupTime}
            onChange={(e) => setMakeupTime(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="cast-onset-time"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            On Set Time <span className="text-slate-400">(optional)</span>
          </label>
          <input
            id="cast-onset-time"
            type="time"
            value={onSetTime}
            onChange={(e) => setOnSetTime(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
        >
          {editingCast ? (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Update Cast Member</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Cast Member</span>
            </>
          )}
        </button>

        {editingCast && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Cancel</span>
          </button>
        )}
      </div>
    </form>
  );
}
