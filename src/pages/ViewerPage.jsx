import { FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import CallSheetPreview from '../components/CallSheetPreview';
import { loadCallSheet } from '../utils/storage';

export default function ViewerPage() {
  const [savedCallSheet] = useState(() => loadCallSheet());

  useEffect(() => {
    document.title = 'Call Sheet Viewer | Call Sheet Manager';
  }, []);

  if (!savedCallSheet) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            No Saved Call Sheet Available
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            A call sheet has not been saved yet. Once the production manager
            saves the daily call sheet in the Creator view, it will be
            displayed here.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <CallSheetPreview callSheet={savedCallSheet} />
    </main>
  );
}
