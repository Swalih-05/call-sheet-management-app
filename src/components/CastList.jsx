import { Pencil, Trash2, Users } from 'lucide-react';
import { formatTime12h } from '../utils/formatTime';
import { getTranslations } from '../utils/i18n';

export default function CastList({
  lang = 'en',
  cast,
  editingCastId,
  onEdit,
  onDelete,
}) {
  const t = getTranslations(lang);

  if (cast.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center dark:border-slate-700 dark:bg-slate-800/40">
        <Users className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.noCastTitle}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {t.noCastSubtitle}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Mobile card list */}
      <div className="space-y-2.5 md:hidden">
        {cast.map((member) => {
          const isEditing = member.id === editingCastId;
          return (
            <div
              key={member.id}
              className={`rounded-lg border p-3.5 ${
                isEditing
                  ? 'border-brand bg-brand-soft/60 dark:border-brand/60 dark:bg-brand/10'
                  : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-800/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-neutral-900 px-1.5 text-xs font-bold text-brand dark:bg-brand dark:text-neutral-950">
                      {member.castNumber}
                    </span>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {member.actorName}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {t.castRolePrefix} {member.characterName}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                    <span>
                      <strong className="font-medium text-slate-700 dark:text-slate-200">
                        {t.castColCall}:
                      </strong>{' '}
                      {formatTime12h(member.callTime)}
                    </span>
                    {member.makeupTime && (
                      <span>
                        <strong className="font-medium text-slate-700 dark:text-slate-200">
                          {t.castColMakeup}:
                        </strong>{' '}
                        {formatTime12h(member.makeupTime)}
                      </span>
                    )}
                    {member.onSetTime && (
                      <span>
                        <strong className="font-medium text-slate-700 dark:text-slate-200">
                          {t.castColOnSet}:
                        </strong>{' '}
                        {formatTime12h(member.onSetTime)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(member)}
                    aria-label={`${t.editAriaPrefix} ${member.actorName}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(member.id)}
                    aria-label={`${t.deleteAriaPrefix} ${member.actorName}`}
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
              <th className="w-16 px-4 py-2.5">{t.castColNo}</th>
              <th className="px-4 py-2.5">{t.castColActor}</th>
              <th className="px-4 py-2.5">{t.castColCharacter}</th>
              <th className="px-4 py-2.5">{t.castColCall}</th>
              <th className="px-4 py-2.5">{t.castColMakeup}</th>
              <th className="px-4 py-2.5">{t.castColOnSet}</th>
              <th className="px-4 py-2.5 text-right">{t.colActions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {cast.map((member) => {
              const isEditing = member.id === editingCastId;
              return (
                <tr
                  key={member.id}
                  className={
                    isEditing
                      ? 'bg-brand-soft/60 dark:bg-brand/10'
                      : 'hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40'
                  }
                >
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-slate-900 dark:text-slate-100">
                    {member.castNumber}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {member.actorName}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {member.characterName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {formatTime12h(member.callTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-400">
                    {formatTime12h(member.makeupTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-400">
                    {formatTime12h(member.onSetTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(member)}
                        aria-label={`${t.editAriaPrefix} ${member.actorName}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(member.id)}
                        aria-label={`${t.deleteAriaPrefix} ${member.actorName}`}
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
