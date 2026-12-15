import {
  Building2,
  Calendar,
  Clapperboard,
  Clock,
  MapPin,
  UserCheck,
  Users,
} from 'lucide-react';

export default function ShootInfoForm({ data, errors, onChange }) {
  return (
    <section
      aria-labelledby="shoot-info-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="mb-5">
        <h2
          id="shoot-info-heading"
          className="text-base font-semibold text-slate-900"
        >
          1. Production and Shooting Information
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Set the shoot day, call times, location, and key production leads.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="production-name"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Production Name
          </label>
          <input
            id="production-name"
            type="text"
            value={data.productionName}
            readOnly
            aria-readonly="true"
            className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
          />
        </div>

        <div>
          <label
            htmlFor="shoot-day"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Clapperboard className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Shoot Day
          </label>
          <input
            id="shoot-day"
            type="text"
            placeholder="e.g., Shoot Day 02"
            value={data.shootDay}
            onChange={(e) => onChange('shootDay', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="shoot-date"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Shoot Date
          </label>
          <input
            id="shoot-date"
            type="date"
            value={data.shootDate}
            onChange={(e) => onChange('shootDate', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
          {errors.shootDate && (
            <p className="mt-1 text-xs font-medium text-red-600" role="alert">
              {errors.shootDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="general-crew-call"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            General Crew Call
          </label>
          <input
            id="general-crew-call"
            type="time"
            value={data.generalCrewCall}
            onChange={(e) => onChange('generalCrewCall', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
          {errors.generalCrewCall && (
            <p className="mt-1 text-xs font-medium text-red-600" role="alert">
              {errors.generalCrewCall}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="shooting-call"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Shooting Call
          </label>
          <input
            id="shooting-call"
            type="time"
            value={data.shootingCall}
            onChange={(e) => onChange('shootingCall', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="estimated-wrap"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Estimated Wrap
          </label>
          <input
            id="estimated-wrap"
            type="time"
            value={data.estimatedWrap}
            onChange={(e) => onChange('estimatedWrap', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="shooting-location"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Shooting Location
          </label>
          <input
            id="shooting-location"
            type="text"
            placeholder="e.g., Fort Kochi Heritage Street"
            value={data.shootingLocation}
            onChange={(e) => onChange('shootingLocation', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
          {errors.shootingLocation && (
            <p className="mt-1 text-xs font-medium text-red-600" role="alert">
              {errors.shootingLocation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="director-name"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <UserCheck className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Director Name
          </label>
          <input
            id="director-name"
            type="text"
            placeholder="e.g., Tharun Moorthy"
            value={data.directorName}
            onChange={(e) => onChange('directorName', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="production-manager-name"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Production Manager Name
          </label>
          <input
            id="production-manager-name"
            type="text"
            placeholder="e.g., Rajesh Krishnan"
            value={data.productionManagerName}
            onChange={(e) => onChange('productionManagerName', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </div>
    </section>
  );
}
