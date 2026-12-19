import { useState, useMemo, useRef, useEffect } from 'react'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import {
  PILOT_CONFIG,
  REPLACEMENT_MEALS,
  INITIAL_LEDGER_ROWS,
  TOUR_STEPS,
} from './data/pilotData'
import { Navbar } from './components/Navbar'
import { StudentApp } from './components/StudentApp'
import { KitchenDashboard } from './components/KitchenDashboard'
import { ReconciliationEconomics } from './components/ReconciliationEconomics'
import { JudgeTour } from './components/JudgeTour'

export default function App() {
  const [activeTab, setActiveTab] = useState('student')
  const [phase, setPhase] = useState('before_cutoff')
  const [choice, setChoice] = useState('undecided')
  const [selectedMealId, setSelectedMealId] = useState('rajma')
  const [fulfillmentMode, setFulfillmentMode] = useState('batch')
  const [orderSeq, setOrderSeq] = useState(8841)
  const [orderId, setOrderId] = useState('SWG-DC-8841')
  const [safetyBuffer, setSafetyBuffer] = useState(PILOT_CONFIG.defaultSafetyBuffer)
  const [duplicateRows, setDuplicateRows] = useState([])
  const [duplicateAlert, setDuplicateAlert] = useState(null)
  const [tourOpen, setTourOpen] = useState(false)
  const [tourStep, setTourStep] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const showToast = (message, tone = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ message, tone })
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  const studentOptedOut =
    choice === 'opted_out' || choice === 'ordered' || choice === 'failed'
  const confirmedOptOuts = PILOT_CONFIG.baseOptOuts + (studentOptedOut ? 1 : 0)

  const selectedMeal =
    REPLACEMENT_MEALS.find((m) => m.id === selectedMealId) || REPLACEMENT_MEALS[0]

  const liveStudentRow = useMemo(() => {
    if (!studentOptedOut) return null
    const isBefore = phase === 'before_cutoff'
    if (choice === 'opted_out') {
      return {
        id: 'live-student-tx',
        studentId: PILOT_CONFIG.studentId,
        dinnerDate: PILOT_CONFIG.dinnerDate,
        optOutStatus: isBefore ? 'Scheduled (Pending 4:30 PM)' : 'Locked at 4:30 PM',
        orderId: '—',
        credit: PILOT_CONFIG.creditAmount,
        status: 'Pending Redemption',
        isLive: true,
        note: isBefore
          ? 'Opt-out queued • Reversible until 4:30 PM cutoff'
          : 'Credit unlocked • Ready to redeem on ₹99 all-in meal',
      }
    }
    if (choice === 'ordered') {
      return {
        id: 'live-student-tx',
        studentId: PILOT_CONFIG.studentId,
        dinnerDate: PILOT_CONFIG.dinnerDate,
        optOutStatus: 'Locked at 4:30 PM',
        orderId,
        credit: PILOT_CONFIG.creditAmount,
        status: 'Matched & Settled',
        isLive: true,
        note: `${selectedMeal.name} • Paid ₹87 + ₹12 credit`,
      }
    }
    return {
      id: 'live-student-tx',
      studentId: PILOT_CONFIG.studentId,
      dinnerDate: PILOT_CONFIG.dinnerDate,
      optOutStatus: 'Locked at 4:30 PM',
      orderId,
      credit: PILOT_CONFIG.creditAmount,
      status: 'Refunded & Credit Restored',
      isLive: true,
      note: 'Partner unable to fulfill • ₹87 refunded + ₹12 restored',
    }
  }, [studentOptedOut, phase, choice, orderId, selectedMeal.name])

  const ledgerRows = useMemo(() => {
    return [
      ...duplicateRows,
      ...(liveStudentRow ? [liveStudentRow] : []),
      ...INITIAL_LEDGER_ROWS,
    ]
  }, [duplicateRows, liveStudentRow])

  const handlePhaseChange = (nextPhase) => {
    setPhase(nextPhase)
    if (nextPhase === 'before_cutoff' && (choice === 'ordered' || choice === 'failed')) {
      setChoice('opted_out')
      showToast('Rewound to 3:45 PM — opt-out editable before cutoff', 'info')
    } else if (nextPhase === 'cutoff_locked' && choice === 'opted_out') {
      showToast('4:30 PM cutoff locked — ₹12 Swiggy credit unlocked!', 'success')
    } else if (nextPhase === 'dinner_service') {
      showToast('Dinner Service (8:00 PM) active', 'info')
    }
  }

  const handleResetDemo = () => {
    setPhase('before_cutoff')
    setChoice('undecided')
    setSelectedMealId('rajma')
    setFulfillmentMode('batch')
    setOrderSeq(8841)
    setOrderId('SWG-DC-8841')
    setSafetyBuffer(PILOT_CONFIG.defaultSafetyBuffer)
    setDuplicateRows([])
    setDuplicateAlert(null)
    setTourStep(0)
    showToast('Demo reset to initial 3:45 PM state (99 opt-outs)', 'info')
  }

  const handleKeepMess = () => {
    setChoice('keep_mess')
    showToast('Kept ordinary mess dinner at Hostel A', 'info')
  }

  const handleOptOut = () => {
    setChoice('opted_out')
    showToast('Opt-out scheduled! Kitchen Dashboard updated: 99 → 100', 'success')
  }

  const handleUndoOptOut = () => {
    setChoice('undecided')
    showToast('Opt-out undone — Kitchen Dashboard reverted: 100 → 99', 'info')
  }

  const handleFastForwardCutoff = () => {
    handlePhaseChange('cutoff_locked')
    if (choice !== 'opted_out' && choice !== 'ordered' && choice !== 'failed') {
      setChoice('opted_out')
    }
    showToast('Cutoff Reached (4:30 PM — Locked) across all tabs!', 'success')
  }

  const handleGoToTourStep = (nextIdx) => {
    const step = TOUR_STEPS[nextIdx]
    if (!step) return
    setTourStep(nextIdx)
    setActiveTab(step.tab)
    if (step.scrollTarget) {
      setTimeout(() => {
        const el = document.getElementById(step.scrollTarget)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleOpenTour = () => {
    setTourOpen(true)
    handleGoToTourStep(tourStep)
  }

  const handleRetroactiveOptOut = () => {
    setChoice('opted_out')
    showToast('Simulated pre-cutoff opt-out — ₹12 credit unlocked!', 'success')
  }

  const handlePlaceOrder = () => {
    const nextOrderId = `SWG-DC-${orderSeq}`
    setOrderId(nextOrderId)
    setChoice('ordered')
    showToast(`Order ${nextOrderId} placed (₹87 paid, ₹12 credit matched)`, 'success')
  }

  const handleSimulateFailure = () => {
    setChoice('failed')
    showToast('₹87 refunded + ₹12 credit restored • Ledger updated', 'warning')
  }

  const handleRestoreAndReorder = (altMealId) => {
    setSelectedMealId(altMealId)
    setOrderSeq((s) => s + 1)
    setChoice('opted_out')
    showToast('Restored ₹12 credit ready — select meal to reorder', 'success')
  }

  const handleTestDuplicate = () => {
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    const dupRow = {
      id: `dup-${Date.now()}`,
      studentId: PILOT_CONFIG.studentId,
      dinnerDate: PILOT_CONFIG.dinnerDate,
      optOutStatus: 'Duplicate Attempt',
      orderId: 'BLOCKED',
      credit: 0,
      status: 'Duplicate Blocked',
      isLive: true,
      note: `Blocked second claim attempt at ${timeStr} (max 1/dinner)`,
    }
    setDuplicateRows((prev) => [dupRow, ...prev])
    setDuplicateAlert({ studentId: PILOT_CONFIG.studentId, time: timeStr })
    showToast('Duplicate claim prevented — max 1 credit per dinner', 'warning')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#1C1C1C]">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        phase={phase}
        setPhase={handlePhaseChange}
        onReset={handleResetDemo}
        confirmedOptOuts={confirmedOptOuts}
        studentChoice={choice}
        duplicateCount={duplicateRows.length}
      />

      {/* Toast Notification Pill (bottom-left so it never overlaps Judge Tour) */}
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 animate-fade-up pointer-events-none max-w-sm">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-[0_12px_30px_rgba(28,28,28,0.2)] text-xs font-bold border ${
              toast.tone === 'warning'
                ? 'bg-rose-700 text-white border-rose-500'
                : toast.tone === 'info'
                ? 'bg-[#1C1C1C] text-white border-white/15'
                : 'bg-emerald-700 text-white border-emerald-500'
            }`}
          >
            {toast.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Active Tab View */}
      <main className="flex-1">
        {activeTab === 'student' && (
          <StudentApp
            phase={phase}
            choice={choice}
            selectedMealId={selectedMealId}
            orderId={orderId}
            confirmedOptOuts={confirmedOptOuts}
            fulfillmentMode={fulfillmentMode}
            onKeepMess={handleKeepMess}
            onOptOut={handleOptOut}
            onUndoOptOut={handleUndoOptOut}
            onFastForwardCutoff={handleFastForwardCutoff}
            onSelectMeal={setSelectedMealId}
            onPlaceOrder={handlePlaceOrder}
            onSimulateFailure={handleSimulateFailure}
            onRestoreAndReorder={handleRestoreAndReorder}
            onJumpToTab={setActiveTab}
            onRetroactiveOptOut={handleRetroactiveOptOut}
          />
        )}

        {activeTab === 'kitchen' && (
          <KitchenDashboard
            phase={phase}
            confirmedOptOuts={confirmedOptOuts}
            studentOptedOut={studentOptedOut}
            safetyBuffer={safetyBuffer}
            setSafetyBuffer={setSafetyBuffer}
            onJumpToTab={setActiveTab}
          />
        )}

        {activeTab === 'reconciliation' && (
          <ReconciliationEconomics
            phase={phase}
            confirmedOptOuts={confirmedOptOuts}
            fulfillmentMode={fulfillmentMode}
            setFulfillmentMode={(mode) => {
              setFulfillmentMode(mode)
              showToast(
                mode === 'batch'
                  ? 'Switched to Hostel-Gate Batch Drop (₹8) — synced to Tab 1'
                  : 'Switched to Individual Delivery (₹22) — synced to Tab 1',
                mode === 'batch' ? 'success' : 'info'
              )
            }}
            ledgerRows={ledgerRows}
            duplicateAlert={duplicateAlert}
            onTestDuplicate={handleTestDuplicate}
            onDismissDuplicateAlert={() => setDuplicateAlert(null)}
          />
        )}
      </main>

      {/* Floating 60s Judge Tour Helper */}
      <JudgeTour
        isOpen={tourOpen}
        stepIndex={tourStep}
        onOpen={handleOpenTour}
        onClose={() => setTourOpen(false)}
        onGoToStep={handleGoToTourStep}
      />

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#EFE4DB] bg-white/70 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#7A726B]">
          <span>
            <strong className="text-[#1C1C1C]">Swiggy Food for Thought 2.0</strong> — Mess Dinner Credit Interactive Concept Prototype
          </span>
          <span>
            Illustrative pilot figures (Hostel A • ₹24 avoidable cost • ₹12 credit • ₹99 all-in replacement)
          </span>
        </div>
      </footer>
    </div>
  )
}
