import { ArrowLeft, Download, FileText, Pencil, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CallSheetPreview from '../components/CallSheetPreview';
import { downloadCallSheetPdf, shareCallSheetPdf } from '../utils/pdf';
import { loadCallSheet } from '../utils/storage';

export default function PreviewPage() {
  const [savedCallSheet] = useState(() => loadCallSheet());
  const [shareMessage, setShareMessage] = useState('');
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    document.title = 'Creator Preview | Call Sheet Manager';
  }, []);

  if (!savedCallSheet) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            No Saved Call Sheet Yet
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Save a call sheet in the Creator Dashboard first. Once saved, you
            can preview, download, and share it as a PDF here.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Creator</span>
          </Link>
        </div>
      </main>
    );
  }

  const handleDownloadPdf = () => {
    setShareMessage('');
    downloadCallSheetPdf(savedCallSheet);
  };

  const handleSharePdf = async () => {
    setIsSharing(true);
    setShareMessage('');
    try {
      const result = await shareCallSheetPdf(savedCallSheet);
      if (result.fallbackDownloaded) {
        setShareMessage(
          'Direct file sharing is not supported on this browser. The PDF has been downloaded instead.'
        );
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
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          <span>Edit Call Sheet</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={handleSharePdf}
            disabled={isSharing}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:opacity-60"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>{isSharing ? 'Preparing...' : 'Share PDF'}</span>
          </button>
        </div>
      </div>

      {shareMessage && (
        <div
          role="status"
          className="no-print mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-xs"
        >
          {shareMessage}
        </div>
      )}

      <CallSheetPreview callSheet={savedCallSheet} />
    </main>
  );
}
