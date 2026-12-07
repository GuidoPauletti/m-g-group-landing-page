import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

interface PartnerInquirySectionProps {
  promoPreselected: boolean;
}

export function PartnerInquirySection({ promoPreselected }: PartnerInquirySectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [rolesNeeded, setRolesNeeded] = useState('2–3 Posiciones (Aplica 50% en el 2° ingreso)');
  const [applyFirstTimePromo, setApplyFirstTimePromo] = useState(true);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (promoPreselected) {
      setApplyFirstTimePromo(true);
    }
  }, [promoPreselected]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (companyName.trim().length < 2) {
      setErrorMsg('Por favor ingresá el nombre de tu empresa.');
      return;
    }
    if (contactName.trim().length < 2) {
      setErrorMsg('Por favor ingresá tu nombre y cargo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      setErrorMsg('Por favor ingresá un correo laboral válido.');
      return;
    }

    setSubmittedRef(`BA-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section id="contact" className="bg-slate-50/70 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">
                Hablemos de tu equipo
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                Delegá tu proceso de contratación con total tranquilidad.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Contanos qué perfiles necesitás incorporar. En menos de 24 horas hábiles, un socio director en Buenos Aires preparará un cronograma de búsqueda y propuesta de honorarios a medida.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Oficina Central Buenos Aires</p>
                  <p className="text-slate-600">
                    Av. Alicia Moreau de Justo 1720, Piso 4 · Puerto Madero, CABA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Atención a Empresas</p>
                  <p className="text-slate-600">partners@mggroup.com.ar</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Línea Directa</p>
                  <p className="text-slate-600 tabular-nums">+54 11 5238-4900 · Lun a Vie 09:00–18:30 ART</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              {submittedRef ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        Solicitud de reunión confirmada
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        Registramos la consulta <span className="font-mono font-semibold text-slate-900 tabular-nums">{submittedRef}</span> para{' '}
                        <span className="font-semibold text-slate-900">{companyName}</span>. Un socio de M&amp;G Group escribirá a{' '}
                        <span className="font-semibold text-slate-900">{workEmail}</span> dentro del próximo día hábil.
                      </p>
                      {applyFirstTimePromo && (
                        <p className="mt-3 text-sm font-medium text-blue-700">
                          Beneficio para clientes nuevos reservado: 50% de descuento en tu segundo ingreso.
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setCompanyName('');
                      setContactName('');
                      setWorkEmail('');
                      setNotes('');
                    }}
                    className="min-h-10 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="biz-company"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Empresa *
                      </label>
                      <input
                        id="biz-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Austral Commerce S.A."
                        className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="biz-contact"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Tu Nombre y Cargo *
                      </label>
                      <input
                        id="biz-contact"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Martín Gómez, Gerente de Operaciones"
                        className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="biz-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Correo Corporativo *
                      </label>
                      <input
                        id="biz-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="martin@australcommerce.com.ar"
                        className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="biz-roles"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Volumen de Contratación
                      </label>
                      <select
                        id="biz-roles"
                        value={rolesNeeded}
                        onChange={(e) => setRolesNeeded(e.target.value)}
                        className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                      >
                        <option value="1 Búsqueda Inmediata">1 Búsqueda Inmediata</option>
                        <option value="2–3 Posiciones (Aplica 50% en el 2° ingreso)">
                          2–3 Posiciones (Aplica 50% en el 2° ingreso)
                        </option>
                        <option value="4+ Posiciones / Expansión de Equipo">
                          4+ Posiciones / Expansión de Equipo
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="biz-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Detalle de Perfiles y Plazos
                    </label>
                    <textarea
                      id="biz-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contanos qué posiciones buscás cubrir, nivel de seniority y fecha estimada de ingreso..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                    />
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-lg border border-blue-200 bg-blue-50/50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={applyFirstTimePromo}
                      onChange={(e) => setApplyFirstTimePromo(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-blue-700 rounded cursor-pointer"
                    />
                    <span className="text-sm text-slate-800 leading-snug">
                      <span className="font-semibold text-slate-900">
                        Aplicar promoción para clientes nuevos:
                      </span>{' '}
                      Reservar el 50% de descuento en el segundo ingreso dentro de los próximos 6 meses.
                    </span>
                  </label>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-12 px-8 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      Solicitar propuesta de selección
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
