import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import {
  Department,
  JOB_OPENINGS,
  JobOpening,
  WorkModality,
} from '../data/recruitmentData';

interface OpenRolesSectionProps {
  onSelectRoleToApply: (role: JobOpening | null) => void;
  submittedRoleIds: string[];
}

const DEPARTMENTS: Array<'Todas' | Department> = [
  'Todas',
  'Tecnología',
  'Finanzas y Ops',
  'Producto y Diseño',
  'Personas y RRHH',
];

const MODALITIES: Array<'Todas las modalidades' | WorkModality> = [
  'Todas las modalidades',
  'Híbrido · Buenos Aires',
  'Remoto · Argentina y LatAm',
];

export function OpenRolesSection({
  onSelectRoleToApply,
  submittedRoleIds,
}: OpenRolesSectionProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<'Todas' | Department>(
    'Todas'
  );
  const [selectedModality, setSelectedModality] = useState<
    'Todas las modalidades' | WorkModality
  >('Todas las modalidades');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(JOB_OPENINGS[0].id);

  const filteredRoles = useMemo(() => {
    return JOB_OPENINGS.filter((role) => {
      const deptMatch =
        selectedDepartment === 'Todas' || role.department === selectedDepartment;
      const modMatch =
        selectedModality === 'Todas las modalidades' || role.modality === selectedModality;
      return deptMatch && modMatch;
    });
  }, [selectedDepartment, selectedModality]);

  const toggleExpand = (id: string) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="open-roles" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 mb-2">
              Portal de Postulaciones
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Búsquedas abiertas en nuestras empresas asociadas.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Cada posición publicada es gestionada directamente por el equipo de M&amp;G Group en Buenos Aires. Postulate a una búsqueda específica o dejá tu perfil en nuestra base activa de talento.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectRoleToApply(null)}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Postulación espontánea
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Barra de filtros */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="Filtrar búsquedas por área"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
          >
            {DEPARTMENTS.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`min-h-10 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="modality-filter" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              Modalidad
            </label>
            <select
              id="modality-filter"
              value={selectedModality}
              onChange={(e) =>
                setSelectedModality(e.target.value as 'Todas las modalidades' | WorkModality)
              }
              className="min-h-10 px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
            >
              {MODALITIES.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Listado de búsquedas */}
        {filteredRoles.length === 0 ? (
          <div className="border border-slate-200 rounded-xl p-10 text-center bg-slate-50/60">
            <p className="font-display text-lg font-semibold text-slate-900">
              No hay búsquedas activas con esa combinación de filtros.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Reiniciá los filtros o enviá tu currículum de forma espontánea a nuestra base de Buenos Aires.
            </p>
            <div className="mt-5 flex justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedDepartment('Todas');
                  setSelectedModality('Todas las modalidades');
                }}
                className="min-h-10 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Ver todas
              </button>
              <button
                type="button"
                onClick={() => onSelectRoleToApply(null)}
                className="min-h-10 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Postularme igualmente
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {filteredRoles.map((role) => {
              const isExpanded = expandedRoleId === role.id;
              const alreadyApplied = submittedRoleIds.includes(role.id);

              return (
                <article key={role.id} className="py-6 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                        <span className="font-mono font-medium text-blue-700 tabular-nums">
                          {role.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.seniority}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          {role.modality}
                        </span>
                      </div>

                      <h3 className="font-display text-lg lg:text-xl font-semibold text-slate-900">
                        <button
                          type="button"
                          onClick={() => toggleExpand(role.id)}
                          aria-expanded={isExpanded}
                          className="text-left hover:text-blue-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
                        >
                          {role.title}
                        </button>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 lg:gap-6 shrink-0">
                      <div className="text-left lg:text-right">
                        <p className="font-mono text-sm font-medium text-slate-900 tabular-nums">
                          {role.compensation}
                        </p>
                        <p className="text-xs text-slate-500">{role.clientSector}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleExpand(role.id)}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? `Ocultar detalle de ${role.title}` : `Ver detalle de ${role.title}`}
                          className="inline-flex items-center justify-center w-10 h-10 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectRoleToApply(role)}
                          className={`min-h-10 px-5 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            alreadyApplied
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-blue-700 text-white hover:bg-blue-800'
                          }`}
                        >
                          {alreadyApplied ? 'Postulado · Actualizar' : 'Postularme'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-6">
                        <p className="text-xs font-medium text-slate-500 mb-1.5">
                          Descripción del Puesto
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {role.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-6">
                        <p className="text-xs font-medium text-slate-500 mb-1.5">
                          Requisitos Clave
                        </p>
                        <ul className="space-y-1.5 text-sm text-slate-700">
                          {role.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="text-blue-700 font-semibold leading-5"
                              >
                                —
                              </span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
