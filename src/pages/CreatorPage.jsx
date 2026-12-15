import { Check, Eye, Save } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CastForm from '../components/CastForm';
import CastList from '../components/CastList';
import SaveStatus from '../components/SaveStatus';
import SceneForm from '../components/SceneForm';
import SceneList from '../components/SceneList';
import ShootInfoForm from '../components/ShootInfoForm';
import { sortScenesChronologically } from '../utils/sortScenes';
import {
  createEmptyCallSheet,
  loadCallSheet,
  saveCallSheet,
} from '../utils/storage';

function serializeContent(data) {
  return JSON.stringify({
    productionName: data.productionName,
    shootDay: data.shootDay,
    shootDate: data.shootDate,
    generalCrewCall: data.generalCrewCall,
    shootingCall: data.shootingCall,
    estimatedWrap: data.estimatedWrap,
    shootingLocation: data.shootingLocation,
    directorName: data.directorName,
    productionManagerName: data.productionManagerName,
    scenes: data.scenes,
    cast: data.cast,
  });
}

export default function CreatorPage() {
  const navigate = useNavigate();

  const [savedData, setSavedData] = useState(() => loadCallSheet());
  const [callSheet, setCallSheet] = useState(
    () => loadCallSheet() || createEmptyCallSheet()
  );

  const [editingScene, setEditingScene] = useState(null);
  const [editingCast, setEditingCast] = useState(null);
  const [errors, setErrors] = useState({});
  const [saveNotice, setSaveNotice] = useState(false);

  useEffect(() => {
    document.title = 'Creator Dashboard | Call Sheet Manager';
  }, []);

  const sortedScenes = useMemo(
    () => sortScenesChronologically(callSheet.scenes),
    [callSheet.scenes]
  );

  const hasSavedData = Boolean(savedData);

  const hasUnsavedChanges = useMemo(() => {
    if (!savedData) {
      return (
        Boolean(callSheet.shootDay) ||
        Boolean(callSheet.shootDate) ||
        Boolean(callSheet.generalCrewCall) ||
        Boolean(callSheet.shootingCall) ||
        Boolean(callSheet.estimatedWrap) ||
        Boolean(callSheet.shootingLocation) ||
        Boolean(callSheet.directorName) ||
        Boolean(callSheet.productionManagerName) ||
        callSheet.scenes.length > 0 ||
        callSheet.cast.length > 0
      );
    }
    return serializeContent(callSheet) !== serializeContent(savedData);
  }, [callSheet, savedData]);

  const handleShootInfoChange = (field, value) => {
    setCallSheet((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setSaveNotice(false);
  };

  const handleSaveCast = (castData) => {
    setCallSheet((prev) => {
      const exists = prev.cast.some((c) => c.id === castData.id);
      const nextCast = exists
        ? prev.cast.map((c) => (c.id === castData.id ? castData : c))
        : [...prev.cast, castData];
      return { ...prev, cast: nextCast };
    });
    setEditingCast(null);
    setErrors((prev) => ({ ...prev, cast: '' }));
    setSaveNotice(false);
  };

  const handleDeleteCast = (castId) => {
    setCallSheet((prev) => ({
      ...prev,
      cast: prev.cast.filter((c) => c.id !== castId),
      // Safely remove deleted cast member's association from all scenes
      scenes: prev.scenes.map((scene) => ({
        ...scene,
        castIds: (scene.castIds || []).filter((id) => id !== castId),
      })),
    }));
    if (editingCast && editingCast.id === castId) {
      setEditingCast(null);
    }
    if (editingScene) {
      setEditingScene((prev) =>
        prev
          ? {
              ...prev,
              castIds: (prev.castIds || []).filter((id) => id !== castId),
            }
          : null
      );
    }
    setSaveNotice(false);
  };

  const handleSaveScene = (sceneData) => {
    setCallSheet((prev) => {
      const exists = prev.scenes.some((s) => s.id === sceneData.id);
      const nextScenes = exists
        ? prev.scenes.map((s) => (s.id === sceneData.id ? sceneData : s))
        : [...prev.scenes, sceneData];
      return { ...prev, scenes: nextScenes };
    });
    setEditingScene(null);
    setErrors((prev) => ({ ...prev, scenes: '' }));
    setSaveNotice(false);
  };

  const handleDeleteScene = (sceneId) => {
    setCallSheet((prev) => ({
      ...prev,
      scenes: prev.scenes.filter((s) => s.id !== sceneId),
    }));
    if (editingScene && editingScene.id === sceneId) {
      setEditingScene(null);
    }
    setSaveNotice(false);
  };

  const validateForSave = () => {
    const nextErrors = {};

    if (!callSheet.shootDate) {
      nextErrors.shootDate = 'Shoot date is required.';
    }
    if (!callSheet.shootingLocation.trim()) {
      nextErrors.shootingLocation = 'Shooting location is required.';
    }
    if (!callSheet.generalCrewCall) {
      nextErrors.generalCrewCall = 'General crew call is required.';
    }
    if (callSheet.cast.length === 0) {
      nextErrors.cast = 'Add at least one cast member before saving.';
    }
    if (callSheet.scenes.length === 0) {
      nextErrors.scenes = 'Add at least one scene before saving.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSaveCallSheet = () => {
    if (!validateForSave()) {
      setSaveNotice(false);
      return;
    }

    const saved = saveCallSheet({
      ...callSheet,
      shootDay: callSheet.shootDay.trim(),
      shootingLocation: callSheet.shootingLocation.trim(),
      directorName: callSheet.directorName.trim(),
      productionManagerName: callSheet.productionManagerName.trim(),
      scenes: sortedScenes,
    });

    setSavedData(saved);
    setCallSheet(saved);
    setSaveNotice(true);
  };

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Page Header & Primary Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Call Sheet Creator
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage production details, cast call times, and scene-cast schedules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SaveStatus
            hasSavedData={hasSavedData}
            hasUnsavedChanges={hasUnsavedChanges}
            lastSavedAt={savedData?.lastSavedAt}
          />

          <button
            type="button"
            onClick={() => navigate('/preview')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Preview Call Sheet</span>
          </button>
        </div>
      </div>

      {/* 1. Production and Shooting Information */}
      <ShootInfoForm
        data={callSheet}
        errors={errors}
        onChange={handleShootInfoChange}
      />

      {/* 2. Cast Management */}
      <section
        aria-labelledby="cast-management-heading"
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2
              id="cast-management-heading"
              className="text-base font-semibold text-slate-900"
            >
              2. Cast Management
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Add actors with automatic cast numbers, call times, makeup, and on-set times.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {callSheet.cast.length}
          </span>
        </div>

        <CastForm
          key={editingCast ? editingCast.id : 'new-cast'}
          cast={callSheet.cast}
          editingCast={editingCast}
          onSaveCast={handleSaveCast}
          onCancelEdit={() => setEditingCast(null)}
        />

        {errors.cast && (
          <p className="text-xs font-medium text-red-600" role="alert">
            {errors.cast}
          </p>
        )}

        <CastList
          cast={callSheet.cast}
          editingCastId={editingCast?.id}
          onEdit={(member) => setEditingCast(member)}
          onDelete={handleDeleteCast}
        />
      </section>

      {/* 3. Scene Schedule */}
      <section
        aria-labelledby="scene-management-heading"
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2
              id="scene-management-heading"
              className="text-base font-semibold text-slate-900"
            >
              3. Scene Schedule
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Associate participating cast members with each scene. Sorted chronologically.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {sortedScenes.length}
          </span>
        </div>

        <SceneForm
          key={editingScene ? editingScene.id : 'new-scene'}
          scenes={callSheet.scenes}
          cast={callSheet.cast}
          editingScene={editingScene}
          onSaveScene={handleSaveScene}
          onCancelEdit={() => setEditingScene(null)}
        />

        {errors.scenes && (
          <p className="text-xs font-medium text-red-600" role="alert">
            {errors.scenes}
          </p>
        )}

        <SceneList
          scenes={sortedScenes}
          cast={callSheet.cast}
          editingSceneId={editingScene?.id}
          onEdit={(scene) => setEditingScene(scene)}
          onDelete={handleDeleteScene}
        />
      </section>

      {/* Bottom Save Action */}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
        {saveNotice && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Call sheet saved. Click Preview Call Sheet to view, download, or share the PDF.
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={handleSaveCallSheet}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 sm:w-auto"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{hasSavedData ? 'Save Changes' : 'Save Call Sheet'}</span>
        </button>
      </div>
    </main>
  );
}
