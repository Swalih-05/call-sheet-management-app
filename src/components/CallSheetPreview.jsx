import {
  formatDateHeader,
  formatShootDayLabel,
  formatTime12h,
  formatTimestampTime,
} from '../utils/formatTime';
import { getTranslations } from '../utils/i18n';
import {
  getSceneCastDisplay,
  getSceneDescription,
  sortScenesChronologically,
} from '../utils/sortScenes';
import { PRODUCTION_HOUSE_NAME } from '../utils/storage';

export default function CallSheetPreview({ lang = 'en', callSheet }) {
  const t = getTranslations(lang);
  const sortedScenes = sortScenesChronologically(callSheet.scenes || []);
  const castList = [...(callSheet.cast || [])].sort(
    (a, b) => Number(a.castNumber) - Number(b.castNumber)
  );

  const shootDayLabel = formatShootDayLabel(callSheet.shootDay, lang);

  const shootMetaItems = [
    { label: t.metaGeneralCrewCall, value: formatTime12h(callSheet.generalCrewCall) },
    { label: t.metaShootingCall, value: formatTime12h(callSheet.shootingCall) },
    { label: t.metaEstimatedWrap, value: formatTime12h(callSheet.estimatedWrap) },
    { label: t.metaLocation, value: callSheet.shootingLocation || '—' },
    { label: t.metaDirector, value: callSheet.directorName || '—' },
    {
      label: t.metaProductionManager,
      value: callSheet.productionManagerName || '—',
    },
  ];

  return (
    <article className="print-sheet mx-auto max-w-4xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-10 dark:border-neutral-800 dark:bg-neutral-900">
      {/* 1. Production and Shooting Information */}
      <header className="border-b-2 border-brand/70 pb-6 dark:border-brand/50">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-brand">
              {callSheet.productionName || PRODUCTION_HOUSE_NAME}
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-100">
              {t.dailyCallSheetHeading}
            </h1>
            {shootDayLabel && (
              <p className="mt-2.5 inline-block rounded-md bg-neutral-900 px-2.5 py-1 text-sm font-bold tracking-wider text-brand dark:bg-brand dark:text-neutral-950">
                {shootDayLabel}
              </p>
            )}
            <p className="mt-2 text-xs font-semibold tracking-wider text-neutral-600 dark:text-neutral-400">
              {formatDateHeader(callSheet.shootDate, lang)}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            <img
              src="/logo.jpg"
              alt={`${callSheet.productionName || PRODUCTION_HOUSE_NAME} logo`}
              className="h-14 w-14 rounded-full object-contain sm:h-16 sm:w-16"
            />
            {callSheet.lastSavedAt && (
              <p className="text-right text-xs text-neutral-500 dark:text-neutral-400">
                {t.lastUpdatedPrefix}{' '}
                {formatTimestampTime(callSheet.lastSavedAt, lang)}
              </p>
            )}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 md:grid-cols-3 dark:border-slate-800 dark:bg-slate-800/50">
          {shootMetaItems.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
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
          className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100"
        >
          {t.previewSceneSchedule}
        </h2>

        {/* Mobile View */}
        <div className="mt-3 space-y-2.5 sm:hidden">
          {sortedScenes.map((scene) => (
            <div
              key={scene.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {formatTime12h(scene.shootingTime)}
                </span>
                <span className="rounded bg-neutral-900 px-2 py-0.5 text-xs font-semibold text-brand dark:bg-brand dark:text-neutral-950">
                  {t.sceneLabelPrefix} {scene.sceneNumber}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                {getSceneDescription(scene, lang)}
              </p>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  {t.sceneColCast}:
                </strong>{' '}
                {getSceneCastDisplay(scene, castList)}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="mt-3 hidden overflow-hidden rounded-lg border border-slate-200 sm:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="w-28 px-4 py-2.5">{t.sceneColTime}</th>
                <th className="w-24 px-4 py-2.5">{t.sceneColScene}</th>
                <th className="px-4 py-2.5">{t.sceneColDescription}</th>
                <th className="w-28 px-4 py-2.5 text-right">{t.sceneColCast}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {sortedScenes.map((scene) => (
                <tr key={scene.id}>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {formatTime12h(scene.shootingTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {scene.sceneNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {getSceneDescription(scene, lang)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900 dark:text-slate-100">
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
          className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100"
        >
          {t.previewCastReference}
        </h2>

        <ul className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/40">
          {castList.map((member) => (
            <li key={member.id} className="text-sm text-slate-800 dark:text-slate-200">
              <strong className="font-semibold text-slate-900 dark:text-white">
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
          className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100"
        >
          {t.previewCastCallTimes}
        </h2>

        {/* Mobile View */}
        <div className="mt-3 space-y-2.5 sm:hidden">
          {castList.map((member) => (
            <div
              key={member.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {member.castNumber}. {member.actorName}
                </p>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {member.characterName}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 border-t border-slate-200 pt-2 text-xs dark:border-slate-700">
                <div>
                  <span className="block text-slate-500 dark:text-slate-400">
                    {t.castColCall}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {formatTime12h(member.callTime)}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500 dark:text-slate-400">
                    {t.castColMakeup}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {formatTime12h(member.makeupTime)}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500 dark:text-slate-400">
                    {t.castColOnSet}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {formatTime12h(member.onSetTime)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="mt-3 hidden overflow-hidden rounded-lg border border-slate-200 sm:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="w-14 px-4 py-2.5">{t.castColNo}</th>
                <th className="px-4 py-2.5">{t.castColActor}</th>
                <th className="px-4 py-2.5">{t.castColCharacter}</th>
                <th className="w-24 px-4 py-2.5">{t.castColCall}</th>
                <th className="w-24 px-4 py-2.5">{t.castColMakeup}</th>
                <th className="w-24 px-4 py-2.5">{t.castColOnSet}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {castList.map((member) => (
                <tr key={member.id}>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-slate-100">
                    {member.castNumber}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {member.actorName}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {member.characterName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {formatTime12h(member.callTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">
                    {formatTime12h(member.makeupTime)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">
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
