import { Check } from 'lucide-react';
import { PROCESS_STAGES } from '../data/recruitmentData';
import { ResilientImage } from './ResilientImage';

export function ProcessSection() {
  return (
    <section id="process" className="bg-slate-50/70 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-blue-700 mb-2">
            Arquitectura de Selección Punta a Punta
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Un solo socio desde la definición del puesto hasta los 90 días.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            La mayoría de las consultoras envían currículums sin filtro y desaparecen tras la firma. M&amp;G Group conduce cada etapa de entrevista y coordina todo el proceso de onboarding.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Etapa 01 */}
          <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <span className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                  {PROCESS_STAGES[0].number}
                </span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {PROCESS_STAGES[0].timeline}
                </span>
              </div>
              <h3 className="font-display text-xl lg:text-2xl font-semibold text-slate-900">
                {PROCESS_STAGES[0].title}
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                {PROCESS_STAGES[0].description}
              </p>
            </div>

            <ul className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROCESS_STAGES[0].deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Foto entrevista */}
          <div className="lg:col-span-1 rounded-xl overflow-hidden border border-slate-200 bg-white min-h-[260px]">
            <ResilientImage
              src="/src/assets/images/workflow_interview_session_1796671316784.jpg"
              alt="Entrevista estructurada de evaluación en sala de reuniones de M&G Group"
              fallbackTitle="Evaluación conductual y técnica estructurada"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Etapa 02 */}
          <article className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <span className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                  {PROCESS_STAGES[1].number}
                </span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {PROCESS_STAGES[1].timeline}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                {PROCESS_STAGES[1].title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {PROCESS_STAGES[1].description}
              </p>
            </div>

            <ul className="mt-6 pt-6 border-t border-slate-100 space-y-2.5">
              {PROCESS_STAGES[1].deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Etapa 03 */}
          <article className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <span className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                  {PROCESS_STAGES[2].number}
                </span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {PROCESS_STAGES[2].timeline}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                {PROCESS_STAGES[2].title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {PROCESS_STAGES[2].description}
              </p>
            </div>

            <ul className="mt-6 pt-6 border-t border-slate-100 space-y-2.5">
              {PROCESS_STAGES[2].deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Foto onboarding */}
          <div className="lg:col-span-1 rounded-xl overflow-hidden border border-slate-200 bg-white min-h-[260px]">
            <ResilientImage
              src="/src/assets/images/onboarding_team_welcome_1796671317694.jpg"
              alt="Bienvenida e integración de un nuevo ingreso en oficina moderna de Buenos Aires"
              fallbackTitle="Onboarding día uno e integración a 90 días"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Etapa 04 */}
          <article className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-3">
                <span className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                  {PROCESS_STAGES[3].number}
                </span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {PROCESS_STAGES[3].timeline}
                </span>
              </div>
              <h3 className="font-display text-xl lg:text-2xl font-semibold text-slate-900">
                {PROCESS_STAGES[3].title}
              </h3>
              <p className="mt-2.5 text-base text-slate-600 leading-relaxed max-w-2xl">
                {PROCESS_STAGES[3].description}
              </p>
            </div>

            <ul className="lg:col-span-5 space-y-3 lg:border-l lg:border-slate-100 lg:pl-8">
              {PROCESS_STAGES[3].deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
