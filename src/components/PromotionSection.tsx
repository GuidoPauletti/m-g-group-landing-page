import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface PromotionSectionProps {
  onClaimPromotion: () => void;
}

type RoleTier = 'specialist' | 'senior' | 'leadership';

const TIER_DETAILS: Record<
  RoleTier,
  {
    label: string;
    firstHireTerm: string;
    secondHireTerm: string;
    typicalTimeline: string;
    included: string[];
  }
> = {
  specialist: {
    label: 'Especialista y Analista',
    firstHireTerm: '100% Honorario Estándar',
    secondHireTerm: '50% de Descuento',
    typicalTimeline: '14–18 Días Hábiles',
    included: [
      'Búsqueda directa y validación integral de competencias',
      'Evaluación bilingüe y verificación de referencias laborales',
      'Coordinación contractual y seguimiento de onboarding por 90 días',
    ],
  },
  senior: {
    label: 'Senior y Líder Técnico',
    firstHireTerm: '100% Honorario Estándar',
    secondHireTerm: '50% de Descuento',
    typicalTimeline: '18–22 Días Hábiles',
    included: [
      'Headhunting focalizado en Buenos Aires y Latinoamérica',
      'Evaluación técnica o de caso conducida por especialistas del área',
      'Negociación de propuesta y garantía de reemplazo por 90 días en ambos ingresos',
    ],
  },
  leadership: {
    label: 'Gerencia y Dirección',
    firstHireTerm: '100% Honorario Estándar',
    secondHireTerm: '50% de Descuento',
    typicalTimeline: '21–28 Días Hábiles',
    included: [
      'Mapeo confidencial de mercado y evaluación ejecutiva',
      'Dossier de terna finalista con análisis de encaje cultural',
      'Plan de alineación 30-60-90 junto a socios y dirección general',
    ],
  },
};

export function PromotionSection({ onClaimPromotion }: PromotionSectionProps) {
  const [selectedTier, setSelectedTier] = useState<RoleTier>('senior');
  const current = TIER_DETAILS[selectedTier];

  return (
    <section
      id="promotion"
      className="bg-[#0B1F3A] text-white py-20 lg:py-24 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-sky-300 tracking-wide">
              Beneficio para Clientes Nuevos <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span> Programa de Incorporación
            </p>

            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.15]">
              Tu segundo ingreso a mitad de precio en tu primera contratación.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Queremos que compruebes la tranquilidad de delegar todo el proceso de selección sin incertidumbre. Iniciá tu primera búsqueda con M&amp;G Group y obtené un 50% de descuento en los honorarios de tu segundo ingreso dentro de los primeros seis meses, con entrevistas y onboarding completos en ambos puestos.
            </p>

            <div className="pt-2 space-y-3">
              <p className="text-xs font-medium text-slate-400">
                Seleccioná el nivel del puesto para ver el alcance incluido:
              </p>
              <div
                role="tablist"
                aria-label="Niveles de búsqueda"
                className="inline-flex flex-wrap gap-1.5 p-1 bg-slate-900/80 border border-slate-700/80 rounded-lg"
              >
                {(Object.keys(TIER_DETAILS) as RoleTier[]).map((tier) => {
                  const active = selectedTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTier(tier)}
                      className={`min-h-10 px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {TIER_DETAILS[tier].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClaimPromotion}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-slate-950 bg-white hover:bg-sky-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Solicitar 50% en el segundo ingreso
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-slate-900/75 border border-slate-700/80 rounded-xl p-8 space-y-6">
              <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-400">Nivel seleccionado</p>
                  <p className="font-display text-xl font-semibold text-white mt-1">
                    {current.label}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-400">Plazo estimado</p>
                  <p className="font-mono text-sm font-medium text-sky-300 tabular-nums mt-1">
                    {current.typicalTimeline}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-400">Primera Contratación</p>
                  <p className="font-display text-lg font-semibold text-white mt-1 tabular-nums">
                    {current.firstHireTerm}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Se abona únicamente contra oferta aceptada
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-sky-300">Segunda Contratación</p>
                  <p className="font-display text-lg font-semibold text-sky-300 mt-1 tabular-nums">
                    {current.secondHireTerm}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Válido dentro de los 180 días del inicio
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-400">
                  Proceso integral incluido en ambos ingresos:
                </p>
                <ul className="space-y-3">
                  {current.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                      <Check
                        className="w-4 h-4 text-sky-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
