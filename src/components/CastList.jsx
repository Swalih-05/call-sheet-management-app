import { Pencil, Trash2, Users } from 'lucide-react';
import { formatTime12h } from '../utils/formatTime';

export default function CastList({ cast, editingCastId, onEdit, onDelete }) {
  if (cast.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
        <Users className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-slate-700">
          No cast members added yet
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          Add actors above. Cast numbers are assigned automatically for scene references.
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
                  ? 'border-indigo-300 bg-indigo-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 text-xs font-bold text-white">
                      {member.castNumber}
                    </span>
                    <p className="text-sm font-semibold text-slate-900">
                      {member.actorName}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    as {member.characterName}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span>
                      <strong className="font-medium text-slate-700">Call:</strong>{' '}
                      {formatTime12h(member.callTime)}
                    </span>
                    {member.makeupTime && (
                      <span>
                        <strong className="font-medium text-slate-700">Makeup:</strong>{' '}
                        {formatTime12h(member.makeupTime)}
                      </span>
                    )}
                    {member.onSetTime && (
                      <span>
                        <strong className="font-medium text-slate-700">On Set:</strong>{' '}
                        {formatTime12h(member.onSetTime)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(member)}
                    aria-label={`Edit ${member.actorName}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(member.id)}
                    aria-label={`Delete ${member.actorName}`}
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
              <th className="w-16 px-4 py-2.5">No.</th>
              <th className="px-4 py-2.5">Actor</th>
              <th className="px-4 py-2.5">Character</th>
              <th className="px-4 py-2.5">Call</th>
              <th className="px-4 py-2.5">Makeup</th>
              <th className="px-4 py-2.5">On Set</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {cast.map((member) => {
              const isEditing = member.id === editingCastId;
              return (
                <tr
                  key={member.id}
                  className={isEditing ? 'bg-indigo-50/40' : 'hover:bg-slate-50/70'}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-slate-900">
                    {member.castNumber}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {member.actorName}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {member.characterName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
                    {formatTime12h(member.callTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    {formatTime12h(member.makeupTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    {formatTime12h(member.onSetTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(member)}
                        aria-label={`Edit ${member.actorName}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(member.id)}
                        aria-label={`Delete ${member.actorName}`}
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
