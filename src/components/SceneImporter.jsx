import { AlertCircle, CheckCircle2, FileUp, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { formatTime12h } from '../utils/formatTime';
import { getTranslations } from '../utils/i18n';
import { parseImportedScenes } from '../utils/importScenes';

const SAMPLE_LINES = [
  '01 | 08:00 AM | Hero enters the house | Actor Name 1, Actor Name 2',
  '02 | 09:30 AM | Conversation between hero and friend | Actor Name 1, Actor Name 3',
  '03 | 11:00 AM | Family meeting in the living room | Actor Name 1, Actor Name 2, Actor Name 4',
].join('\n');

export default function SceneImporter({
  lang = 'en',
  existingScenes,
  existingCast,
  onImportScenes,
  onClose,
}) {
  const t = getTranslations(lang);
  const [rawText, setRawText] = useState('');
  const [parseResult, setParseResult] = useState(null);
  const [emptyError, setEmptyError] = useState(false);

  const castById = new Map(existingCast.map((c) => [c.id, c]));

  const resolveErrorText = (row) => {
    if (!row.errorKey) return '';
    const entry = t[row.errorKey];
    return typeof entry === 'function' ? entry(row.errorValue) : entry;
  };

  const formatRowCast = (row) => {
    if (row.isValid && row.castIds.length > 0) {
      return row.castIds
        .map((id) => {
          const member = castById.get(id);
          return member ? `${member.castNumber} – ${member.actorName}` : '';
        })
        .filter(Boolean)
        .join(', ');
    }
    if (row.castNames.length > 0) {
      return row.castNames.join(', ');
    }
    return '—';
  };

  const handleParse = () => {
    if (!rawText.trim()) {
      setEmptyError(true);
      setParseResult(null);
      return;
    }
    setEmptyError(false);
    setParseResult(parseImportedScenes(rawText, existingScenes, existingCast));
  };

  const handleConfirmImport = () => {
    if (!parseResult || parseResult.validScenes.length === 0) return;
    onImportScenes(parseResult.validScenes);
  };

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 dark:border-indigo-500/40 dark:bg-indigo-950/20">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <FileUp className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.importerTitle}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {t.importerDescription}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.cancelBtn}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Format & Sample */}
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
        <p className="font-semibold text-slate-700 dark:text-slate-200">
          {t.importerFormatLabel}{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
            {t.importerFormatPattern}
          </code>
        </p>
        <p className="mt-2 font-medium text-slate-500 dark:text-slate-400">
          {t.importerSampleLabel}
        </p>
        <pre className="mt-1 overflow-x-auto rounded bg-slate-50 p-2 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {SAMPLE_LINES}
        </pre>
      </div>

      {/* Textarea Input */}
      <div className="mt-3">
        <label
          htmlFor="scene-importer-textarea"
          className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t.importerTextareaLabel}
        </label>
        <textarea
          id="scene-importer-textarea"
          rows={5}
          value={rawText}
          onChange={(e) => {
            setRawText(e.target.value);
            if (emptyError) setEmptyError(false);
          }}
          placeholder={t.importerTextareaPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {emptyError && (
          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
            {t.importerNoLinesError}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleParse}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
        >
          <span>{t.parseScenesBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleConfirmImport}
          disabled={!parseResult || parseResult.validScenes.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.confirmImportBtn}</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <span>{t.cancelBtn}</span>
        </button>
      </div>

      {/* Parse Preview */}
      {parseResult && parseResult.rows.length > 0 && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.importerReadyCount(parseResult.validScenes.length)}
            </span>
            {parseResult.invalidCount > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {t.importerSkippedCount(parseResult.invalidCount)}
              </span>
            )}
          </div>

          {/* Mobile preview cards */}
          <div className="space-y-2 md:hidden">
            {parseResult.rows.map((row) => (
              <div
                key={row.lineNumber}
                className={`rounded-lg border p-3 text-xs ${
                  row.isValid
                    ? 'border-emerald-200 bg-white dark:border-emerald-800/50 dark:bg-slate-900'
                    : 'border-red-200 bg-red-50/70 dark:border-red-800/50 dark:bg-red-950/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {t.sceneLabelPrefix} {row.sceneNumber || '—'} ·{' '}
                    {row.shootingTime
                      ? formatTime12h(row.shootingTime)
                      : row.shootingTimeRaw || '—'}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                      row.isValid
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                    }`}
                  >
                    {row.isValid ? t.importerStatusValid : t.importerStatusInvalid}
                  </span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  {row.description || '—'}
                </p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  {t.sceneColCast}: {formatRowCast(row)}
                </p>
                {!row.isValid && (
                  <p className="mt-1 font-medium text-red-700 dark:text-red-400">
                    {resolveErrorText(row)}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Tablet & Desktop preview table */}
          <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block dark:border-slate-700">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-slate-100 font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2">{t.sceneColScene}</th>
                  <th className="px-3 py-2">{t.sceneColTime}</th>
                  <th className="px-3 py-2">{t.sceneColDescription}</th>
                  <th className="px-3 py-2">{t.sceneColCast}</th>
                  <th className="px-3 py-2">{t.importerColStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {parseResult.rows.map((row) => (
                  <tr
                    key={row.lineNumber}
                    className={
                      row.isValid
                        ? ''
                        : 'bg-red-50/60 dark:bg-red-950/20'
                    }
                  >
                    <td className="whitespace-nowrap px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                      {row.sceneNumber || '—'}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 text-slate-700 dark:text-slate-300">
                      {row.shootingTime
                        ? formatTime12h(row.shootingTime)
                        : row.shootingTimeRaw || '—'}
                    </td>
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                      {row.description || '—'}
                    </td>
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                      {formatRowCast(row)}
                    </td>
                    <td className="px-3 py-2">
                      {row.isValid ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.importerStatusValid}
                        </span>
                      ) : (
                        <span className="font-medium text-red-700 dark:text-red-400">
                          {resolveErrorText(row)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
