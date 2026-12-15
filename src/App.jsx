import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import CreatorPage from './pages/CreatorPage';
import PreviewPage from './pages/PreviewPage';
import ViewerPage from './pages/ViewerPage';
import {
  loadLanguagePreference,
  loadThemePreference,
  saveLanguagePreference,
  saveThemePreference,
} from './utils/i18n';

function AppShell() {
  const location = useLocation();
  const isViewerRoute = location.pathname === '/view';

  const [creatorLang, setCreatorLang] = useState(() =>
    loadLanguagePreference(false)
  );
  const [viewerLang, setViewerLang] = useState(() =>
    loadLanguagePreference(true)
  );
  const [theme, setTheme] = useState(() => loadThemePreference());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveThemePreference(theme);
  }, [theme]);

  const activeLang = isViewerRoute ? viewerLang : creatorLang;

  const handleLangChange = (nextLang) => {
    if (isViewerRoute) {
      setViewerLang(nextLang);
      saveLanguagePreference(true, nextLang);
    } else {
      setCreatorLang(nextLang);
      saveLanguagePreference(false, nextLang);
    }
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <Navbar
        lang={activeLang}
        onLangChange={handleLangChange}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />
      <Routes>
        <Route path="/" element={<CreatorPage lang={creatorLang} />} />
        <Route path="/preview" element={<PreviewPage lang={creatorLang} />} />
        <Route path="/view" element={<ViewerPage lang={viewerLang} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
