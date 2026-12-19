import {
  Clock,
  Lock,
  UtensilsCrossed,
  Smartphone,
  ChefHat,
  Scale,
  RotateCcw,
} from 'lucide-react'
import { PHASES } from '../data/pilotData'
import { SwiggyMessLogo } from './FoodIllustrations'

const TAB_ITEMS = [
  { id: 'student', label: '1. Student App', icon: Smartphone },
  { id: 'kitchen', label: '2. Mess Kitchen Dashboard', icon: ChefHat },
  { id: 'reconciliation', label: '3. Reconciliation & Economics', icon: Scale },
]

const PHASE_ICONS = {
  before_cutoff: Clock,
  cutoff_locked: Lock,
  dinner_service: UtensilsCrossed,
}

export function Navbar({
  activeTab,
  setActiveTab,
  phase,
  setPhase,
  onReset,
  confirmedOptOuts,
  studentChoice,
  duplicateCount,
}) {
  return (
    <header className="sticky top-0 z-40 shadow-[0_2px_16px_rgba(28,28,28,0.06)]">
      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#EFE4DB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-3 gap-3">
            {/* Branding */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SwiggyMessLogo className="w-9 h-9 shrink-0 shadow-sm rounded-[11px]" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-extrabold text-[15px] sm:text-base tracking-tight text-[#1C1C1C]">
                      Swiggy <span className="text-[#FC8019]">×</span> Campus Mess
                    </span>
                    <span className="hidden sm:inline-block text-[#D8C9BC]">|</span>
                    <span className="font-display font-semibold text-xs sm:text-[13px] text-[#FC8019] bg-[#FFF2E6] border border-[#FFD7B5] px-2 py-0.5 rounded-full">
                      Dinner Credit Pilot
                    </span>
                  </div>
                  <p className="text-[11px] text-[#686B78] hidden sm:block">
                    Food for Thought 2.0 • Hostel A Interactive Walkthrough
                  </p>
                </div>
              </div>
            </div>

            {/* Role Switcher Tabs */}
            <nav
              aria-label="Prototype role views"
              className="flex items-center gap-1.5 bg-[#FAF4EE] p-1 rounded-xl border border-[#EFE4DB] overflow-x-auto"
            >
              {TAB_ITEMS.map(({ id, label, icon: Icon }) => {
                const active = activeTab === id
                let badge = null
                if (id === 'kitchen') {
                  badge = (
                    <span
                      className={`ml-1.5 text-[11px] font-bold px-1.5 py-0.5 rounded-md tabular-nums ${
                        active
                          ? 'bg-white/25 text-white'
                          : confirmedOptOuts >= 100
                          ? 'bg-[#FFF2E6] text-[#E26D0E]'
                          : 'bg-[#EDE3DA] text-[#5B5047]'
                      }`}
                    >
                      {confirmedOptOuts}
                    </span>
                  )
                } else if (id === 'student' && (studentChoice === 'opted_out' || studentChoice === 'ordered' || studentChoice === 'failed')) {
                  badge = (
                    <span
                      className={`ml-1.5 w-2 h-2 rounded-full ${
                        active ? 'bg-white' : studentChoice === 'failed' ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                    />
                  )
                } else if (id === 'reconciliation' && duplicateCount > 0) {
                  badge = (
                    <span
                      className={`ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        active ? 'bg-white/25 text-white' : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      !
                    </span>
                  )
                }

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex items-center whitespace-nowrap px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FC8019] text-white shadow-[0_3px_10px_rgba(252,128,25,0.3)]'
                        : 'text-[#4E4E55] hover:text-[#1C1C1C] hover:bg-white/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                    <span>{label}</span>
                    {badge}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Demo State Simulator Strip */}
      <div className="bg-[#1C1C1C] text-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FC8019]/15 border border-[#FC8019]/30 px-2 py-0.5 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FC8019] animate-pulse" />
              Demo State Simulator
            </span>

            <div className="flex items-center gap-1 flex-wrap" role="group" aria-label="Lifecycle phase">
              {PHASES.map((p, idx) => {
                const Icon = PHASE_ICONS[p.id]
                const active = phase === p.id
                return (
                  <div key={p.id} className="flex items-center">
                    <button
                      key={`${p.id}-${active ? 'on' : 'off'}`}
                      type="button"
                      onClick={() => setPhase(p.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FC8019] text-white shadow-sm ring-1 ring-white/25 animate-pop'
                          : 'bg-white/8 text-white/75 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3 h-3 shrink-0" />
                      <span className="font-semibold">{p.label}</span>
                      <span className={active ? 'text-white/90 hidden sm:inline' : 'text-white/50 hidden sm:inline'}>
                        ({p.detail})
                      </span>
                    </button>
                    {idx < PHASES.length - 1 && (
                      <span className="mx-1 text-white/25 text-xs select-none hidden sm:inline">→</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Demo
          </button>
        </div>
      </div>
    </header>
  )
}
