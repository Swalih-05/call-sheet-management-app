import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatTimestampTime } from '../utils/formatTime';

export default function SaveStatus({ hasSavedData, hasUnsavedChanges, lastSavedAt }) {
  const formattedTime = formatTimestampTime(lastSavedAt);

  if (hasUnsavedChanges) {
    return (
      <div className="flex flex-col text-xs sm:items-end">
        <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Unsaved changes
        </span>
        {formattedTime && (
          <span className="mt-0.5 text-slate-500">Last saved: {formattedTime}</span>
        )}
      </div>
    );
  }

  if (hasSavedData && formattedTime) {
    return (
      <div className="flex flex-col text-xs sm:items-end">
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Saved
        </span>
        <span className="mt-0.5 text-slate-500">Last saved: {formattedTime}</span>
      </div>
    );
  }

  return (
    <p className="text-xs text-slate-500">Not saved yet</p>
  );
}
