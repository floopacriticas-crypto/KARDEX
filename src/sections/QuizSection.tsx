import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { Award, CheckCircle2, XCircle, RotateCcw, HelpCircle, FileText, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';

export const QuizSection: React.FC<{ onCompleteQuiz?: (scorePct: number) => void }> = ({ onCompleteQuiz }) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string | number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [scorePercentage, setScorePercentage] = useState<number | null>(null);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    soundFx.playClick();
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleFillInput = (questionId: number, value: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();

    let totalPointsEarned = 0;
    let maxPoints = 0;

    QUIZ_QUESTIONS.forEach((q) => {
      maxPoints += q.puntos;
      const userAns = userAnswers[q.id];

      if (q.tipo === 'opcion_multiple' || q.tipo === 'verdadero_falso') {
        if (userAns === q.respuestaCorrecta) {
          totalPointsEarned += q.puntos;
        }
      } else if (q.tipo === 'completar') {
        if (
          typeof userAns === 'string' &&
          userAns.trim().toLowerCase() === String(q.respuestaCorrecta).toLowerCase()
        ) {
          totalPointsEarned += q.puntos;
        }
      }
    });

    const pct = Math.round((totalPointsEarned / maxPoints) * 100);
    setScorePercentage(pct);
    setSubmitted(true);

    if (pct >= 70) {
      soundFx.playSuccess();
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Ignore confetti error if disabled
      }
    } else {
      soundFx.playError();
    }

    if (onCompleteQuiz) {
      onCompleteQuiz(pct);
    }
  };

  const handleResetQuiz = () => {
    soundFx.playClick();
    setUserAnswers({});
    setSubmitted(false);
    setScorePercentage(null);
  };

  const getGradeFeedback = (pct: number) => {
    if (pct >= 90) {
      return {
        titulo: '¡Excelente Dominio de la Materia! (A+)',
        mensaje: 'Demuestras una comprensión superior de los métodos de valoración de inventario, algoritmos PEPS y estructura de Kardex.',
        badgeBg: 'bg-emerald-500 text-slate-950',
      };
    } else if (pct >= 75) {
      return {
        titulo: '¡Aprobado con Notable Rendimiento! (A)',
        mensaje: 'Tienes un muy buen manejo conceptual y práctico de los temas evaluados.',
        badgeBg: 'bg-teal-500 text-slate-950',
      };
    } else if (pct >= 60) {
      return {
        titulo: 'Aprobado Básico (B)',
        mensaje: 'Has superado el examen, pero se sugiere repasar las preguntas incorrectas para afianzar tus bases contables.',
        badgeBg: 'bg-amber-500 text-slate-950',
      };
    } else {
      return {
        titulo: 'Requiere Repaso y Práctica',
        mensaje: 'Te recomendamos volver a revisar las secciones de Teoría y Simulador antes de reintentar la evaluación.',
        badgeBg: 'bg-rose-500 text-white',
      };
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            EVALUACIÓN ACADÉMICA DE 15 PREGUNTAS
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
            Examen de Contabilidad Básica: FIFO y Kardex
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Responde cada pregunta. Obtén tu calificación final y genera tu certificado académico.
          </p>
        </div>

        {submitted && (
          <button
            onClick={handleResetQuiz}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-4 h-4" /> Reiniciar Examen
          </button>
        )}
      </div>

      {/* Grade Result Card Banner */}
      {submitted && scorePercentage !== null && (
        <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase font-mono ${getGradeFeedback(scorePercentage).badgeBg}`}>
                Nota Obtenida: {scorePercentage}%
              </span>
              <h3 className="text-2xl font-black text-white mt-2">
                {getGradeFeedback(scorePercentage).titulo}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                {getGradeFeedback(scorePercentage).mensaje}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center font-mono space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Puntaje Final</span>
              <div className="text-4xl font-black text-emerald-400">
                {scorePercentage} / 100
              </div>
              <span className="text-[10px] text-slate-400 block">
                {QUIZ_QUESTIONS.length} Preguntas Evaluadas
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Form */}
      <form onSubmit={handleSubmitQuiz} className="space-y-6">
        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const selectedVal = userAnswers[q.id];
            const isCorrect =
              submitted &&
              ((q.tipo === 'opcion_multiple' || q.tipo === 'verdadero_falso')
                ? selectedVal === q.respuestaCorrecta
                : String(selectedVal).trim().toLowerCase() === String(q.respuestaCorrecta).toLowerCase());

            return (
              <div
                key={q.id}
                className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border transition shadow-md space-y-4 ${
                  submitted
                    ? isCorrect
                      ? 'border-emerald-500/80 bg-emerald-50/10 dark:bg-emerald-950/20'
                      : 'border-rose-500/80 bg-rose-50/10 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Pregunta #{idx + 1} ({q.puntos} pts)
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      {q.pregunta}
                    </h3>
                  </div>

                  {submitted && (
                    <div className="shrink-0">
                      {isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                      ) : (
                        <XCircle className="w-6 h-6 text-rose-500" />
                      )}
                    </div>
                  )}
                </div>

                {/* Multiple Choice or True/False Options */}
                {(q.tipo === 'opcion_multiple' || q.tipo === 'verdadero_falso') && q.opciones && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.opciones.map((opt, optIdx) => {
                      const isSelected = selectedVal === optIdx;
                      return (
                        <button
                          type="button"
                          key={optIdx}
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`p-3.5 rounded-xl text-left text-xs font-semibold border transition flex items-center justify-between ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700/80 hover:border-emerald-500'
                          }`}
                        >
                          <span>{opt}</span>
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                              isSelected ? 'border-white bg-white' : 'border-slate-400'
                            }`}
                          >
                            {isSelected && <div className="w-2 h-2 rounded-full bg-emerald-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Fill-in-the-blank type */}
                {q.tipo === 'completar' && (
                  <div>
                    <input
                      type="text"
                      disabled={submitted}
                      value={String(selectedVal || '')}
                      onChange={(e) => handleFillInput(q.id, e.target.value)}
                      placeholder="Escribe tu respuesta aquí..."
                      className="w-full sm:w-80 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                )}

                {/* Explanation text after submission */}
                {submitted && (
                  <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 block uppercase">
                      Explicación Pedagógica:
                    </span>
                    <p>{q.explicacion}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-600/30 transition hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-5 h-5" /> Entregar y Calificar Examen
            </button>
          </div>
        )}
      </form>
    </div>
  );
};
