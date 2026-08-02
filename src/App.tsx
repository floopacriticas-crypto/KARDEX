import React, { useState, useEffect } from 'react';
import { ActiveSection, TransactionInput } from './types';
import { PRESET_SCENARIOS } from './data/presets';
import { Navbar } from './components/Navbar';
import { SidebarNav } from './components/SidebarNav';
import { CalculatorWidget } from './components/Calculator';
import { SearchOverlay } from './components/SearchOverlay';

import { HomeSection } from './sections/HomeSection';
import { TheorySection } from './sections/TheorySection';
import { FifoExplanationSection } from './sections/FifoExplanationSection';
import { KardexExplanationSection } from './sections/KardexExplanationSection';
import { SimulatorSection } from './sections/SimulatorSection';
import { ExercisesSection } from './sections/ExercisesSection';
import { QuizSection } from './sections/QuizSection';
import { PdfExportSection } from './sections/PdfExportSection';
import { AboutSection } from './sections/AboutSection';

import { motion, AnimatePresence } from 'motion/react';
import { soundFx } from './utils/audio';

const STORAGE_KEY_TXS = 'kardex_fifo_transactions_v2';
const STORAGE_KEY_THEME = 'kardex_fifo_darkmode';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('inicio');

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });

  // Audio Toggle State
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Modals & Drawers
  const [calcOpen, setCalcOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Transactions State with LocalStorage Persistence
  const [transactions, setTransactions] = useState<TransactionInput[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_TXS);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // Fallback to default preset
        }
      }
    }
    return PRESET_SCENARIOS[0].transacciones;
  });

  // Sync Dark Mode Class to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEY_THEME, JSON.stringify(darkMode));
  }, [darkMode]);

  // Sync Transactions to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(transactions));
  }, [transactions]);

  // Global Reset Handler
  const handleResetData = () => {
    if (window.confirm('¿Deseas reiniciar todos los datos guardados en la aplicación?')) {
      setTransactions(PRESET_SCENARIOS[0].transacciones);
      localStorage.removeItem(STORAGE_KEY_TXS);
      setActiveSection('inicio');
      soundFx.playClick();
    }
  };

  const renderCurrentSection = () => {
    switch (activeSection) {
      case 'inicio':
        return (
          <HomeSection
            onStart={() => setActiveSection('teoria')}
            onNavigate={(sec) => setActiveSection(sec)}
          />
        );
      case 'teoria':
        return <TheorySection />;
      case 'fifo':
        return <FifoExplanationSection />;
      case 'kardex':
        return <KardexExplanationSection />;
      case 'simulador':
        return (
          <SimulatorSection
            transactions={transactions}
            setTransactions={setTransactions}
          />
        );
      case 'ejercicios':
        return <ExercisesSection />;
      case 'evaluacion':
        return <QuizSection />;
      case 'exportar_pdf':
        return <PdfExportSection transactions={transactions} />;
      case 'acerca_de':
        return <AboutSection />;
      default:
        return (
          <HomeSection
            onStart={() => setActiveSection('teoria')}
            onNavigate={(sec) => setActiveSection(sec)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Top Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
        onOpenCalculator={() => setCalcOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onResetData={handleResetData}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Container Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Left Sidebar Rail Navigation */}
        <SidebarNav
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          isOpenMobile={mobileMenuOpen}
          setIsOpenMobile={setMobileMenuOpen}
          operationsCount={transactions.length}
        />

        {/* Center Main Screen View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderCurrentSection()}
            </motion.div>
          </AnimatePresence>

          {/* App Footer Bar */}
          <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400 gap-3">
            <div className="flex items-center space-x-4">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
                Motor FIFO (PEPS) Activo
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
                Norma NIC 2 / NIIF
              </span>
            </div>
            <div className="font-medium text-center sm:text-right">
              Contabilidad Básica — Métodos de Valoración de Inventarios
            </div>
          </footer>
        </main>
      </div>

      {/* Calculator Modal Widget */}
      <CalculatorWidget isOpen={calcOpen} onClose={() => setCalcOpen(false)} />

      {/* Global Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={(sec) => setActiveSection(sec)}
        transactions={transactions}
      />
    </div>
  );
}
