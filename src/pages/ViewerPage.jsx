import { FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import CallSheetPreview from '../components/CallSheetPreview';
import { getTranslations } from '../utils/i18n';
import { loadCallSheet } from '../utils/storage';

export default function ViewerPage({ lang = 'en' }) {
  const t = getTranslations(lang);
  const [savedCallSheet] = useState(() => loadCallSheet());

  useEffect(() => {
    document.title = `${t.viewerTab} | ${t.appName}`;
  }, [t.viewerTab, t.appName]);

  if (!savedCallSheet) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-xs sm:p-12 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.viewerNoDataTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            {t.viewerNoDataBody}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <CallSheetPreview lang={lang} callSheet={savedCallSheet} />
    </main>
  );
}
