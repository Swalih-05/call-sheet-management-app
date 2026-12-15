import { Plus, Save, X } from 'lucide-react';
import { useState } from 'react';
import { hasDuplicateSceneNumber } from '../utils/sortScenes';

export default function SceneForm({
  scenes,
  cast,
  editingScene,
  onSaveScene,
  onCancelEdit,
}) {
  const [sceneNumber, setSceneNumber] = useState(
    editingScene?.sceneNumber || ''
  );
  const [description, setDescription] = useState(
    editingScene?.description || ''
  );
  const [shootingTime, setShootingTime] = useState(
    editingScene?.shootingTime || ''
  );
  const [selectedCastIds, setSelectedCastIds] = useState(
    editingScene?.castIds || []
  );
  const [error, setError] = useState('');

  const validCastIdSet = new Set(cast.map((member) => member.id));
  const activeCastIds = selectedCastIds.filter((id) => validCastIdSet.has(id));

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
      setError('Please enter scene number, description, and shooting time.');
      return;
    }

    if (
      hasDuplicateSceneNumber(
        scenes,
        trimmedNumber,
        editingScene ? editingScene.id : null
      )
    ) {
      setError(`Scene "${trimmedNumber}" already exists in this call sheet.`);
      return;
    }

    onSaveScene({
      id: editingScene ? editingScene.id : crypto.randomUUID(),
      sceneNumber: trimmedNumber,
      description: trimmedDesc,
      shootingTime,
      castIds: activeCastIds,
    });

    if (!editingScene) {
      setSceneNumber('');
      setDescription('');
      setShootingTime('');
      setSelectedCastIds([]);
    }
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div>
          <label
            htmlFor="scene-number"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Scene Number
          </label>
          <input
            id="scene-number"
            type="text"
            placeholder="e.g., 3"
            value={sceneNumber}
            onChange={(e) => {
              setSceneNumber(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="scene-description"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Scene Description
          </label>
          <input
            id="scene-description"
            type="text"
            placeholder="e.g., Fight scene"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="scene-time"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Shooting Time
          </label>
          <input
            id="scene-time"
            type="time"
            value={shootingTime}
            onChange={(e) => {
              setShootingTime(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </div>

      {/* Participating Cast Checkboxes */}
      <fieldset className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
        <legend className="px-1 text-xs font-semibold text-slate-700">
          Participating Cast
        </legend>

        {cast.length === 0 ? (
          <p className="text-xs text-slate-500">
            Add cast members in Cast Management above to associate them with this scene.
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
                      ? 'border-indigo-300 bg-indigo-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCastMember(member.id)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                  />
                  <span className="truncate">
                    <strong className="font-semibold text-slate-900">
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
          {editingScene ? (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Update Scene</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Scene</span>
            </>
          )}
        </button>

        {editingScene && (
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
