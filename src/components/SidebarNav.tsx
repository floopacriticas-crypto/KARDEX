import React from 'react';
import { ActiveSection } from '../types';
import { 
  Home, 
  BookOpen, 
  Layers, 
  Table, 
  Calculator, 
  Edit3, 
  Award, 
  FileDown, 
  Info,
  ChevronRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface SidebarNavProps {
  activeSection: ActiveSection;
  setActiveSection: (sec: ActiveSection) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (val: boolean) => void;
  operationsCount: number;
}

const ITEMS: { id: ActiveSection; label: string; sub: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'inicio', label: 'Inicio', sub: 'Bienvenida e introducción', icon: Home },
  { id: 'teoria', label: 'Teoría', sub: 'Conceptos de inventarios', icon: BookOpen },
  { id: 'fifo', label: 'Método FIFO (PEPS)', sub: 'Explicación y animación', icon: Layers },
  { id: 'kardex', label: 'Estructura Kardex', sub: 'Estructura y columnas', icon: Table },
  { id: 'simulador', label: 'Simulador FIFO', sub: 'Práctica interactiva', icon: Calculator },
  { id: 'ejercicios', label: 'Ejercicios', sub: 'Resuelto y estudiante', icon: Edit3 },
  { id: 'evaluacion', label: 'Evaluación', sub: 'Examen de 15 preguntas', icon: Award },
  { id: 'exportar_pdf', label: 'Exportar PDF', sub: 'Descargar reporte', icon: FileDown },
  { id: 'acerca_de', label: 'Acerca de', icon: Info, sub: 'Créditos y marco NIIF' },
];

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeSection,
  setActiveSection,
  isOpenMobile,
  setIsOpenMobile,
  operationsCount,
}) => {
  const handleSelect = (sec: ActiveSection) => {
    soundFx.playClick();
    setActiveSection(sec);
    setIsOpenMobile(false);
  };

  const content = (
    <nav className="space-y-1.5 p-3">
      <div className="px-3 py-2 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
        Módulos del Sistema
      </div>

      {ITEMS.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => handleSelect(item.id)}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-200 group ${
              isActive
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <div className="flex items-center space-x-3 min-w-0">
              <div
                className={`p-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}
              >
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="text-sm leading-snug truncate">{item.label}</div>
                <div
                  className={`text-[11px] truncate ${
                    isActive ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {item.sub}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-1 pl-2">
              {item.id === 'simulador' && operationsCount > 0 && (
                <span
                  className={`px-2 py-0.5 text-xs font-extrabold rounded-full ${
                    isActive
                      ? 'bg-white text-blue-800'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                  }`}
                >
                  {operationsCount}
                </span>
              )}
              <ChevronRight
                className={`w-4 h-4 transition-transform ${
                  isActive
                    ? 'text-white translate-x-0.5'
                    : 'text-slate-300 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400'
                }`}
              />
            </div>
          </button>
        );
      })}

      {/* Pro tip box */}
      <div className="mt-6 mx-1 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Regla de Oro FIFO</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
          En cada venta, las salidas se valúan estrictamente al costo unitario de las compras más antiguas en inventario.
        </p>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed width left rail) */}
      <aside className="hidden xl:block w-72 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-[calc(100vh-4rem)]">
        <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {content}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 xl:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsOpenMobile(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl overflow-y-auto flex flex-col z-10 border-r border-slate-200 dark:border-slate-800">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-600" /> Menú de Navegación
              </span>
              <button
                onClick={() => setIsOpenMobile(false)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>
            <div className="flex-1">{content}</div>
          </div>
        </div>
      )}
    </>
  );
};
