import {
  Building2,
  Calendar,
  Clapperboard,
  Clock,
  MapPin,
  UserCheck,
  Users,
} from 'lucide-react';
import { getTranslations } from '../utils/i18n';

export default function ShootInfoForm({ lang = 'en', data, errors, onChange }) {
  const t = getTranslations(lang);

  const inputClass =
    'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500';

  const labelClass =
    'mb-1.5 flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300';

  return (
    <section
      aria-labelledby="shoot-info-heading"
      className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="mb-5">
        <h2
          id="shoot-info-heading"
          className="text-base font-semibold text-neutral-900 dark:text-neutral-100"
        >
          {t.shootInfoHeading}
        </h2>
        <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
          {t.shootInfoSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="production-name" className={labelClass}>
            <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.productionNameLabel}
          </label>
          <input
            id="production-name"
            type="text"
            value={data.productionName}
            readOnly
            aria-readonly="true"
            className="w-full cursor-not-allowed rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-300"
          />
        </div>

        <div>
          <label htmlFor="shoot-day" className={labelClass}>
            <Clapperboard className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.shootDayLabel}
          </label>
          <input
            id="shoot-day"
            type="text"
            placeholder={t.shootDayPlaceholder}
            value={data.shootDay}
            onChange={(e) => onChange('shootDay', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="shoot-date" className={labelClass}>
            <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.shootDateLabel}
          </label>
          <input
            id="shoot-date"
            type="date"
            value={data.shootDate}
            onChange={(e) => onChange('shootDate', e.target.value)}
            className={inputClass}
          />
          {errors.shootDate && (
            <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
              {t[errors.shootDate]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="general-crew-call" className={labelClass}>
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.generalCrewCallLabel}
          </label>
          <input
            id="general-crew-call"
            type="time"
            value={data.generalCrewCall}
            onChange={(e) => onChange('generalCrewCall', e.target.value)}
            className={inputClass}
          />
          {errors.generalCrewCall && (
            <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
              {t[errors.generalCrewCall]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="shooting-call" className={labelClass}>
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.shootingCallLabel}
          </label>
          <input
            id="shooting-call"
            type="time"
            value={data.shootingCall}
            onChange={(e) => onChange('shootingCall', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="estimated-wrap" className={labelClass}>
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.estimatedWrapLabel}
          </label>
          <input
            id="estimated-wrap"
            type="time"
            value={data.estimatedWrap}
            onChange={(e) => onChange('estimatedWrap', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="shooting-location" className={labelClass}>
            <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.shootingLocationLabel}
          </label>
          <input
            id="shooting-location"
            type="text"
            placeholder={t.shootingLocationPlaceholder}
            value={data.shootingLocation}
            onChange={(e) => onChange('shootingLocation', e.target.value)}
            className={inputClass}
          />
          {errors.shootingLocation && (
            <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
              {t[errors.shootingLocation]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="director-name" className={labelClass}>
            <UserCheck className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.directorNameLabel}
          </label>
          <input
            id="director-name"
            type="text"
            placeholder={t.directorNamePlaceholder}
            value={data.directorName}
            onChange={(e) => onChange('directorName', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="production-manager-name" className={labelClass}>
            <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {t.productionManagerNameLabel}
          </label>
          <input
            id="production-manager-name"
            type="text"
            placeholder={t.productionManagerNamePlaceholder}
            value={data.productionManagerName}
            onChange={(e) => onChange('productionManagerName', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
    </section>
  );
}
