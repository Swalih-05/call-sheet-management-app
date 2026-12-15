import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatTimestampTime } from '../utils/formatTime';
import { getTranslations } from '../utils/i18n';

export default function SaveStatus({
  lang = 'en',
  hasSavedData,
  hasUnsavedChanges,
  lastSavedAt,
}) {
  const t = getTranslations(lang);
  const formattedTime = formatTimestampTime(lastSavedAt, lang);

  if (hasUnsavedChanges) {
    return (
      <div className="flex flex-col text-xs sm:items-end">
        <span className="inline-flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-400">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {t.statusUnsaved}
        </span>
        {formattedTime && (
          <span className="mt-0.5 text-slate-500 dark:text-slate-400">
            {t.statusLastSaved} {formattedTime}
          </span>
        )}
      </div>
    );
  }

  if (hasSavedData && formattedTime) {
    return (
      <div className="flex flex-col text-xs sm:items-end">
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t.statusSaved}
        </span>
        <span className="mt-0.5 text-slate-500 dark:text-slate-400">
          {t.statusLastSaved} {formattedTime}
        </span>
      </div>
    );
  }

  return (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      {t.statusNotSaved}
    </p>
  );
}
