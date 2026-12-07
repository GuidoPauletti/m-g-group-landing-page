export function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-slate-900">
            M&amp;G Group
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Soluciones Integrales de Selección y Onboarding · Buenos Aires, Argentina
          </p>
        </div>

        <nav aria-label="Navegación de pie de página" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <a href="#process" className="hover:text-blue-700 transition-colors">
            Proceso
          </a>
          <a href="#clients" className="hover:text-blue-700 transition-colors">
            Clientes
          </a>
          <a href="#promotion" className="hover:text-blue-700 transition-colors">
            Promoción
          </a>
          <a href="#open-roles" className="hover:text-blue-700 transition-colors">
            Búsquedas abiertas
          </a>
          <a href="#contact" className="hover:text-blue-700 transition-colors">
            Contacto
          </a>
        </nav>

        <p className="text-xs text-slate-400">
          © 2026 M&amp;G Group. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
