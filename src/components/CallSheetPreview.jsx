import {
  formatDateHeader,
  formatShootDayLabel,
  formatTime12h,
  formatTimestampTime,
} from '../utils/formatTime';
import { getSceneCastDisplay, sortScenesChronologically } from '../utils/sortScenes';
import { PRODUCTION_HOUSE_NAME } from '../utils/storage';

export default function CallSheetPreview({ callSheet }) {
  const sortedScenes = sortScenesChronologically(callSheet.scenes || []);
  const castList = [...(callSheet.cast || [])].sort(
    (a, b) => Number(a.castNumber) - Number(b.castNumber)
  );

  const shootDayLabel = formatShootDayLabel(callSheet.shootDay);

  const shootMetaItems = [
    { label: 'General Crew Call', value: formatTime12h(callSheet.generalCrewCall) },
    { label: 'Shooting Call', value: formatTime12h(callSheet.shootingCall) },
    { label: 'Estimated Wrap', value: formatTime12h(callSheet.estimatedWrap) },
    { label: 'Location', value: callSheet.shootingLocation || '—' },
    { label: 'Director', value: callSheet.directorName || '—' },
    {
      label: 'Production Manager',
      value: callSheet.productionManagerName || '—',
    },
  ];

  return (
    <article className="print-sheet mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      {/* 1. Production and Shooting Information */}
      <header className="border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
          {callSheet.productionName || PRODUCTION_HOUSE_NAME}
        </p>
        <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              DAILY CALL SHEET
            </h1>
            {shootDayLabel && (
              <p className="mt-2.5 inline-block rounded-md bg-slate-900 px-2.5 py-1 text-sm font-bold tracking-wider text-white">
                {shootDayLabel}
              </p>
            )}
            <p className="mt-2 text-xs font-semibold tracking-wider text-slate-600">
              {formatDateHeader(callSheet.shootDate)}
            </p>
          </div>
          {callSheet.lastSavedAt && (
            <p className="text-xs text-slate-500">
              Last updated: {formatTimestampTime(callSheet.lastSavedAt)}
            </p>
          )}
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 md:grid-cols-3">
          {shootMetaItems.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 2. Scene Schedule */}
      <section aria-labelledby="viewer-scenes-heading" className="mt-8">
        <h2
          id="viewer-scenes-heading"
          className="text-sm font-bold uppercase tracking-wider text-slate-900"
        >
          Scene Schedule
        </h2>

        {/* Mobile View */}
        <div className="mt-3 space-y-2.5 sm:hidden">
          {sortedScenes.map((scene) => (
            <div
              key={scene.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {formatTime12h(scene.shootingTime)}
                </span>
                <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                  Scene {scene.sceneNumber}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-700">{scene.description}</p>
              <p className="mt-1.5 text-xs text-slate-600">
                <strong className="font-semibold text-slate-800">Cast:</strong>{' '}
                {getSceneCastDisplay(scene, castList)}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="mt-3 hidden overflow-hidden rounded-lg border border-slate-200 sm:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="w-28 px-4 py-2.5">Time</th>
                <th className="w-24 px-4 py-2.5">Scene</th>
                <th className="px-4 py-2.5">Description</th>
                <th className="w-28 px-4 py-2.5 text-right">Cast</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {sortedScenes.map((scene) => (
                <tr key={scene.id}>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                    {formatTime12h(scene.shootingTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                    {scene.sceneNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{scene.description}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900">
                    {getSceneCastDisplay(scene, castList)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Cast Number Reference */}
      <section aria-labelledby="viewer-cast-ref-heading" className="mt-8">
        <h2
          id="viewer-cast-ref-heading"
          className="text-sm font-bold uppercase tracking-wider text-slate-900"
        >
          Cast Number Reference
        </h2>

        <ul className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2">
          {castList.map((member) => (
            <li key={member.id} className="text-sm text-slate-800">
              <strong className="font-semibold text-slate-900">
                {member.castNumber}
              </strong>{' '}
              – {member.actorName} ({member.characterName})
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Cast Call Times */}
      <section aria-labelledby="viewer-cast-heading" className="mt-8">
        <h2
          id="viewer-cast-heading"
          className="text-sm font-bold uppercase tracking-wider text-slate-900"
        >
          Cast Call Times
        </h2>

        {/* Mobile View */}
        <div className="mt-3 space-y-2.5 sm:hidden">
          {castList.map((member) => (
            <div
              key={member.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">
                  {member.castNumber}. {member.actorName}
                </p>
                <span className="text-xs font-medium text-slate-600">
                  {member.characterName}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 border-t border-slate-200 pt-2 text-xs">
                <div>
                  <span className="block text-slate-500">Call</span>
                  <span className="font-semibold text-slate-900">
                    {formatTime12h(member.callTime)}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">Makeup</span>
                  <span className="font-semibold text-slate-900">
                    {formatTime12h(member.makeupTime)}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">On Set</span>
                  <span className="font-semibold text-slate-900">
                    {formatTime12h(member.onSetTime)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="mt-3 hidden overflow-hidden rounded-lg border border-slate-200 sm:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="w-14 px-4 py-2.5">No.</th>
                <th className="px-4 py-2.5">Actor</th>
                <th className="px-4 py-2.5">Character</th>
                <th className="w-24 px-4 py-2.5">Call</th>
                <th className="w-24 px-4 py-2.5">Makeup</th>
                <th className="w-24 px-4 py-2.5">On Set</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {castList.map((member) => (
                <tr key={member.id}>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {member.castNumber}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {member.actorName}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {member.characterName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                    {formatTime12h(member.callTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                    {formatTime12h(member.makeupTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                    {formatTime12h(member.onSetTime)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
