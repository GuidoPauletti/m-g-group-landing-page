import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, FileText, Trash2, Upload, X } from 'lucide-react';
import { JOB_OPENINGS, JobOpening } from '../data/recruitmentData';

interface PostulationModalProps {
  isOpen: boolean;
  selectedRole: JobOpening | null;
  onClose: () => void;
  onSubmitted: (roleId: string) => void;
}

export function PostulationModal({
  isOpen,
  selectedRole,
  onClose,
  onSubmitted,
}: PostulationModalProps) {
  const [roleId, setRoleId] = useState<string>('general');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Buenos Aires, Argentina');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [experienceYears, setExperienceYears] = useState('3–5 años');
  const [coverNote, setCoverNote] = useState('');
  const [cvFileName, setCvFileName] = useState<string | null>(null);
  const [cvFileSize, setCvFileSize] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setRoleId(selectedRole ? selectedRole.id : 'general');
      setReceiptCode(null);
      setErrorMsg(null);
    }
  }, [isOpen, selectedRole]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorMsg('Por favor adjuntá un archivo de CV menor a 10 MB.');
      return;
    }
    setErrorMsg(null);
    setCvFileName(file.name);
    const kb = Math.max(1, Math.round(file.size / 1024));
    setCvFileSize(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (trimmedName.length < 2) {
      setErrorMsg('Por favor ingresá tu nombre y apellido.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Por favor ingresá un correo electrónico válido.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg('Por favor ingresá un teléfono o número de WhatsApp de contacto.');
      return;
    }
    if (!cvFileName && linkedinUrl.trim().length < 8) {
      setErrorMsg('Por favor adjuntá tu CV o indicá la URL de tu perfil de LinkedIn.');
      return;
    }

    const code = `MG-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptCode(code);
    onSubmitted(roleId);
  };

  const activeRoleObj = JOB_OPENINGS.find((r) => r.id === roleId) ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="postulation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700">
              Portal de Candidatos M&amp;G Group · Buenos Aires
            </p>
            <h3
              id="postulation-modal-title"
              className="font-display text-xl font-bold text-slate-900 mt-1"
            >
              {receiptCode ? 'Postulación recibida' : 'Enviá tu postulación'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario de postulación"
            className="inline-flex items-center justify-center w-10 h-10 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {receiptCode ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4 p-5 bg-blue-50/70 border border-blue-200 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="font-display text-base font-semibold text-slate-900">
                  Gracias, {fullName}. Tu perfil ya está en evaluación.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Nuestro equipo de selección en Buenos Aires revisa directamente cada postulación. Si tu experiencia se alinea con la búsqueda, nos comunicaremos dentro de los próximos 3 días hábiles para coordinar la entrevista inicial.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border border-slate-200 rounded-xl p-5 bg-slate-50/50">
              <div>
                <dt className="text-xs text-slate-500">Código de referencia</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {receiptCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Búsqueda seleccionada</dt>
                <dd className="font-medium text-slate-900 mt-0.5">
                  {activeRoleObj ? `${activeRoleObj.code} · ${activeRoleObj.title}` : 'Base de Talento General'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Correo de contacto</dt>
                <dd className="text-slate-800 mt-0.5">{email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Currículum / Perfil</dt>
                <dd className="text-slate-800 mt-0.5 truncate">
                  {cvFileName || linkedinUrl}
                </dd>
              </div>
            </dl>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                Volver a las búsquedas
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
            <div>
              <label
                htmlFor="candidate-role"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Búsqueda objetivo
              </label>
              <select
                id="candidate-role"
                value={roleId}
                onChange={(e) => setRoleId(e.target.value)}
                className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
              >
                <option value="general">
                  Postulación espontánea — Considerarme para futuras búsquedas
                </option>
                {JOB_OPENINGS.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.code} · {job.title} ({job.modality})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="candidate-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nombre y Apellido *
                </label>
                <input
                  id="candidate-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sofía Méndez"
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Correo Electrónico *
                </label>
                <input
                  id="candidate-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sofia.mendez@email.com"
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="candidate-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Teléfono / WhatsApp *
                </label>
                <input
                  id="candidate-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+54 9 11 5555-0192"
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-location"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Ciudad / País actual
                </label>
                <input
                  id="candidate-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="candidate-linkedin"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  URL de LinkedIn o Portfolio
                </label>
                <input
                  id="candidate-linkedin"
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-experience"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Experiencia relevante
                </label>
                <select
                  id="candidate-experience"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                >
                  <option value="1–2 años">1–2 años</option>
                  <option value="3–5 años">3–5 años</option>
                  <option value="5–8 años">5–8 años</option>
                  <option value="8+ años">8+ años</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Currículum Vitae / CV (PDF o DOCX)
              </span>
              {cvFileName ? (
                <div className="flex items-center justify-between gap-3 px-4 py-3 border border-blue-200 bg-blue-50/50 rounded-lg">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {cvFileName}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">{cvFileSize}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCvFileName(null);
                      setCvFileSize(null);
                    }}
                    aria-label="Quitar archivo adjunto"
                    className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-red-700 hover:bg-white rounded-md transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2.5 px-4 py-4 border border-dashed border-slate-300 hover:border-blue-600 rounded-lg bg-slate-50/70 hover:bg-blue-50/30 transition-colors cursor-pointer">
                  <Upload className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-700">
                    Adjuntar archivo PDF o Word (máx. 10 MB)
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            <div>
              <label
                htmlFor="candidate-note"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Resumen breve o pretensión salarial (Opcional)
              </label>
              <textarea
                id="candidate-note"
                rows={3}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="Contanos tu disponibilidad, nivel de idiomas o proyectos destacados..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="min-h-11 px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Enviar postulación
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
