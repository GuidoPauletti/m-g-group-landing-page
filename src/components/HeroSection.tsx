import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../data/recruitmentData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
  onBrowseRolesClick: () => void;
}

export function HeroSection({ onScheduleClick, onBrowseRolesClick }: HeroSectionProps) {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-700 tracking-wide mb-4">
              Buenos Aires <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> Adquisición Integral de Talento
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1] max-w-xl">
              Contratación completa, resuelta desde la primera entrevista hasta el día uno.
            </h1>

            <p className="mt-6 text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl">
              En M&amp;G Group nos hacemos cargo de todo el circuito de selección e incorporación de tu empresa. Buscamos, entrevistamos por etapas, validamos referencias y acompañamos los primeros 90 días para que escales tu equipo con previsibilidad y sin fricción operativa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Agendar una reunión
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBrowseRolesClick}
                className="inline-flex items-center min-h-11 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700 underline underline-offset-4 decoration-slate-300 hover:decoration-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded"
              >
                Postularme a búsquedas abiertas
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] lg:min-h-[440px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <ResilientImage
                src="/src/assets/images/hero_buenos_aires_office_1796671316839.jpg"
                alt="Especialistas de M&G Group entrevistando a una candidata en una oficina luminosa de Buenos Aires con vista al Obelisco"
                fallbackTitle="M&G Group Selección Ejecutiva · Buenos Aires"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <p className="font-display text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="text-sm text-slate-600 leading-snug max-w-[26ch]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
