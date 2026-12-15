import { Film, Pencil, Trash2 } from 'lucide-react';
import { formatTime12h } from '../utils/formatTime';
import { getSceneCastDisplay } from '../utils/sortScenes';

export default function SceneList({
  scenes,
  cast,
  editingSceneId,
  onEdit,
  onDelete,
}) {
  if (scenes.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
        <Film className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-slate-700">
          No scenes added yet
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          Add scenes above. They will be sorted chronologically by shooting time.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Mobile card list */}
      <div className="space-y-2.5 md:hidden">
        {scenes.map((scene) => {
          const isEditing = scene.id === editingSceneId;
          const castDisplay = getSceneCastDisplay(scene, cast);
          return (
            <div
              key={scene.id}
              className={`rounded-lg border p-3.5 ${
                isEditing
                  ? 'border-indigo-300 bg-indigo-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-800">
                      Scene {scene.sceneNumber}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {formatTime12h(scene.shootingTime)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-800">
                    {scene.description}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    <strong className="font-medium text-slate-700">Cast:</strong>{' '}
                    {castDisplay}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(scene)}
                    aria-label={`Edit scene ${scene.sceneNumber}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(scene.id)}
                    aria-label={`Delete scene ${scene.sceneNumber}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tablet & Desktop table */}
      <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-2.5">Time</th>
              <th className="px-4 py-2.5">Scene</th>
              <th className="px-4 py-2.5">Description</th>
              <th className="px-4 py-2.5">Cast</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {scenes.map((scene) => {
              const isEditing = scene.id === editingSceneId;
              return (
                <tr
                  key={scene.id}
                  className={isEditing ? 'bg-indigo-50/40' : 'hover:bg-slate-50/70'}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
                    {formatTime12h(scene.shootingTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                    {scene.sceneNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{scene.description}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-700">
                    {getSceneCastDisplay(scene, cast)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(scene)}
                        aria-label={`Edit scene ${scene.sceneNumber}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(scene.id)}
                        aria-label={`Delete scene ${scene.sceneNumber}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
