import { X, ChevronRight, ChevronLeft, Play, CheckCircle2, Sparkles } from 'lucide-react'
import { TOUR_STEPS } from '../data/pilotData'

export function JudgeTour({
  isOpen,
  stepIndex,
  onOpen,
  onClose,
  onGoToStep,
}) {
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2 bg-[#1C1C1C] hover:bg-[#FC8019] text-white font-display font-bold text-xs sm:text-[13px] px-4 py-3 rounded-full shadow-[0_12px_32px_rgba(28,28,28,0.28)] border border-white/15 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        aria-label="Open 60 second Judge Tour"
      >
        <span className="w-5 h-5 rounded-full bg-[#FC8019] group-hover:bg-white text-white group-hover:text-[#FC8019] flex items-center justify-center transition-colors">
          <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
        </span>
        <span>60s Judge Tour</span>
      </button>
    )
  }

  const step = TOUR_STEPS[stepIndex] || TOUR_STEPS[0]
  const isFirst = stepIndex === 0
  const isLast = stepIndex === TOUR_STEPS.length - 1

  return (
    <aside
      role="dialog"
      aria-label="60 second Judge Tour"
      className="fixed bottom-5 right-5 z-50 w-[330px] sm:w-[360px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-[#EFE4DB] shadow-[0_20px_50px_-10px_rgba(28,28,28,0.3)] overflow-hidden animate-fade-up"
    >
      {/* Top Header Strip */}
      <div className="bg-[#1C1C1C] text-white px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FC8019]/15 border border-[#FC8019]/30 px-2 py-0.5 rounded-full">
            <Sparkles className="w-2.5 h-2.5" />
            60s Judge Tour
          </span>
          <span className="text-[11px] font-semibold text-white/75 tabular-nums">
            Step {step.id} of {TOUR_STEPS.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-white/60 hover:text-white hover:bg-white/10 p-1 rounded-lg transition-colors cursor-pointer"
          aria-label="Close Judge Tour"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Step Progress Bars */}
      <div className="flex gap-1 px-4 pt-3 bg-white">
        {TOUR_STEPS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onGoToStep(idx)}
            aria-label={`Jump to step ${s.id}`}
            className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
              idx < stepIndex
                ? 'bg-emerald-500'
                : idx === stepIndex
                ? 'bg-[#FC8019]'
                : 'bg-[#EDE3DA] hover:bg-[#DECFC1]'
            }`}
          />
        ))}
      </div>

      {/* Body */}
      <div className="p-4 space-y-2.5">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FFF2E6] border border-[#FFD7B5] px-2 py-0.5 rounded-md">
          {step.targetTabLabel}
        </span>
        <h3 className="font-display font-extrabold text-sm text-[#1C1C1C] leading-snug">
          {step.id}. {step.title}
        </h3>
        <p className="text-xs text-[#4E4E55] leading-relaxed">{step.instruction}</p>
        <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1.5 font-medium">
          Tip: {step.tip}
        </p>
      </div>

      {/* Controls */}
      <div className="px-4 py-3 bg-[#FAF6F2] border-t border-[#EFE4DB] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onGoToStep(Math.max(0, stepIndex - 1))}
          disabled={isFirst}
          className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors ${
            isFirst
              ? 'text-[#B4A79B] cursor-not-allowed'
              : 'text-[#1C1C1C] hover:bg-white border border-transparent hover:border-[#E5D7CA] cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Back
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Finish Tour
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onGoToStep(stepIndex + 1)}
            className="inline-flex items-center gap-1 bg-[#FC8019] hover:bg-[#E26D0E] text-white font-display font-bold text-xs px-3.5 py-2 rounded-xl shadow-[0_4px_12px_rgba(252,128,25,0.28)] transition-colors cursor-pointer"
          >
            Next Step
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </aside>
  )
}
