import { Film, Pencil, Trash2 } from 'lucide-react';
import { formatTime12h } from '../utils/formatTime';
import { getTranslations } from '../utils/i18n';
import { getSceneCastDisplay, getSceneDescription } from '../utils/sortScenes';

export default function SceneList({
  lang = 'en',
  scenes,
  cast,
  editingSceneId,
  onEdit,
  onDelete,
}) {
  const t = getTranslations(lang);

  if (scenes.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center dark:border-slate-700 dark:bg-slate-800/40">
        <Film className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.noScenesTitle}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {t.noScenesSubtitle}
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
                  ? 'border-indigo-300 bg-indigo-50/40 dark:border-indigo-500/60 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
                      {t.sceneLabelPrefix} {scene.sceneNumber}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {formatTime12h(scene.shootingTime)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {getSceneDescription(scene, lang)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <strong className="font-medium text-slate-700 dark:text-slate-200">
                      {t.sceneColCast}:
                    </strong>{' '}
                    {castDisplay}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(scene)}
                    aria-label={`${t.editAriaPrefix} ${t.sceneLabelPrefix} ${scene.sceneNumber}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(scene.id)}
                    aria-label={`${t.deleteAriaPrefix} ${t.sceneLabelPrefix} ${scene.sceneNumber}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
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
      <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block dark:border-slate-800">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
            <tr>
              <th className="px-4 py-2.5">{t.sceneColTime}</th>
              <th className="px-4 py-2.5">{t.sceneColScene}</th>
              <th className="px-4 py-2.5">{t.sceneColDescription}</th>
              <th className="px-4 py-2.5">{t.sceneColCast}</th>
              <th className="px-4 py-2.5 text-right">{t.colActions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {scenes.map((scene) => {
              const isEditing = scene.id === editingSceneId;
              return (
                <tr
                  key={scene.id}
                  className={
                    isEditing
                      ? 'bg-indigo-50/40 dark:bg-indigo-950/30'
                      : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                  }
                >
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {formatTime12h(scene.shootingTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {scene.sceneNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {getSceneDescription(scene, lang)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                    {getSceneCastDisplay(scene, cast)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(scene)}
                        aria-label={`${t.editAriaPrefix} ${t.sceneLabelPrefix} ${scene.sceneNumber}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(scene.id)}
                        aria-label={`${t.deleteAriaPrefix} ${t.sceneLabelPrefix} ${scene.sceneNumber}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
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
