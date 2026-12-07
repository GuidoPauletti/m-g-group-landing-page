import { CASE_OUTCOMES, TESTIMONIAL } from '../data/recruitmentData';

export function ProofSection() {
  return (
    <section id="clients" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">
                Resultados Comprobados
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Velocidad medible sin resignar calidad ni encaje cultural.
              </h2>
            </div>

            <blockquote className="pt-6 border-t border-slate-200 space-y-4">
              <p className="text-base text-slate-700 leading-relaxed">
                “{TESTIMONIAL.quote}”
              </p>
              <footer className="text-sm">
                <p className="font-semibold text-slate-900">{TESTIMONIAL.author}</p>
                <p className="text-slate-500">
                  {TESTIMONIAL.role} <span aria-hidden="true">·</span> {TESTIMONIAL.organization}
                </p>
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CASE_OUTCOMES.map((outcome) => (
              <div
                key={outcome.metric}
                className="bg-slate-50/80 border border-slate-200 rounded-xl p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-3xl font-bold text-blue-700 tabular-nums tracking-tight">
                    {outcome.metric}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {outcome.context}
                  </p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {outcome.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-500">
                  {outcome.company}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
