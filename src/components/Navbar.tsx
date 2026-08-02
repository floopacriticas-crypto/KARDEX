import React from 'react';
import { ActiveSection } from '../types';
import { 
  Calculator as CalcIcon, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  RotateCcw, 
  Search,
  BookOpenCheck,
  FileDown
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface NavbarProps {
  activeSection: ActiveSection;
  setActiveSection: (sec: ActiveSection) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  audioEnabled: boolean;
  setAudioEnabled: (val: boolean) => void;
  onOpenCalculator: () => void;
  onOpenSearch: () => void;
  onResetData: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (val: boolean) => void;
}

export const NAV_ITEMS: { id: ActiveSection; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'teoria', label: 'Teoría' },
  { id: 'fifo', label: 'Método FIFO' },
  { id: 'kardex', label: 'Estructura Kardex' },
  { id: 'simulador', label: 'Simulador' },
  { id: 'ejercicios', label: 'Ejercicios' },
  { id: 'evaluacion', label: 'Evaluación' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  darkMode,
  setDarkMode,
  audioEnabled,
  setAudioEnabled,
  onOpenCalculator,
  onOpenSearch,
  onResetData,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    soundFx.setEnabled(next);
    if (next) soundFx.playClick();
  };

  const handleNavClick = (sec: ActiveSection) => {
    soundFx.playClick();
    setActiveSection(sec);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors duration-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Subtitle */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('inicio')}>
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-sm flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-extrabold leading-none text-slate-900 dark:text-white tracking-tight block">
                KardexMaster <span className="text-blue-600 dark:text-blue-400">Pro</span>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mt-0.5">
                Contabilidad de Inventarios: Método FIFO
              </span>
            </div>
          </div>

          {/* Center Navigation Pills for Desktop */}
          <nav className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Actions & Toggles */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* Search Quick Button */}
            <button
              onClick={() => { soundFx.playClick(); onOpenSearch(); }}
              title="Buscar conceptos o movimientos"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-medium"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline">Buscar</span>
            </button>

            {/* Calculator Quick Toggle */}
            <button
              onClick={() => { soundFx.playClick(); onOpenCalculator(); }}
              title="Abrir Calculadora Contable"
              className="p-2 text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            >
              <CalcIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline">Calculadora</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleAudio}
              title={audioEnabled ? "Silenciar efectos" : "Activar efectos de sonido"}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => { soundFx.playClick(); setDarkMode(!darkMode); }}
              title={darkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <div className="w-px h-5 bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block" />

            {/* Export PDF CTA Button */}
            <button
              onClick={() => handleNavClick('exportar_pdf')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-md shadow-xs transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar PDF</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => { soundFx.playClick(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg md:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
