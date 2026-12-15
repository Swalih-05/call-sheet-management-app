import { ArrowLeft, Download, FileText, Pencil, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CallSheetPreview from '../components/CallSheetPreview';
import { getTranslations } from '../utils/i18n';
import {
  downloadCallSheetPdf,
  preloadMalayalamFont,
  shareCallSheetPdf,
} from '../utils/pdf';
import { loadCallSheet } from '../utils/storage';

export default function PreviewPage({ lang = 'en' }) {
  const t = getTranslations(lang);
  const [savedCallSheet] = useState(() => loadCallSheet());
  const [shareMessage, setShareMessage] = useState('');
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    document.title = `${t.previewCallSheet} | ${t.appName}`;
  }, [t.previewCallSheet, t.appName]);

  useEffect(() => {
    if (savedCallSheet) {
      preloadMalayalamFont(savedCallSheet, lang);
    }
  }, [savedCallSheet, lang]);

  if (!savedCallSheet) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-12 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.previewNoDataTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            {t.previewNoDataBody}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-neutral-950 shadow-xs transition-colors hover:bg-brand-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToCreator}</span>
          </Link>
        </div>
      </main>
    );
  }

  const handleDownloadPdf = async () => {
    setShareMessage('');
    await downloadCallSheetPdf(savedCallSheet, lang);
  };

  const handleSharePdf = async () => {
    setIsSharing(true);
    setShareMessage('');
    try {
      const result = await shareCallSheetPdf(savedCallSheet, lang);
      if (result.fallbackDownloaded) {
        setShareMessage(t.shareFallbackNotice);
      }
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
      {/* Creator Preview Action Bar (hidden in print) */}
      <div className="no-print mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          <span>{t.editCallSheet}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.downloadPdf}</span>
          </button>

          <button
            type="button"
            onClick={handleSharePdf}
            disabled={isSharing}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-neutral-950 shadow-xs transition-colors hover:bg-brand-hover disabled:opacity-60"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>{isSharing ? t.preparingPdf : t.sharePdf}</span>
          </button>
        </div>
      </div>

      {shareMessage && (
        <div
          role="status"
          className="no-print mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          {shareMessage}
        </div>
      )}

      <CallSheetPreview lang={lang} callSheet={savedCallSheet} />
    </main>
  );
}
