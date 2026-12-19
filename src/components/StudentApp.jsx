import {
  CheckCircle2,
  Clock,
  Lock,
  Undo2,
  FastForward,
  Sparkles,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  RefreshCcw,
  ArrowRight,
  Star,
  Ticket,
  Utensils,
  Bike,
  Wifi,
  BatteryFull,
  Signal,
  Info,
} from 'lucide-react'
import {
  PILOT_CONFIG,
  PHASES,
  TONIGHT_MESS_MENU,
  REPLACEMENT_MEALS,
  FULFILLMENT_MODES,
} from '../data/pilotData'
import { RajmaBowlArt, KathiRollArt, ThaliArt } from './FoodIllustrations'

function getCurrentStep(phase, choice) {
  if (choice === 'failed') return 4
  if (choice === 'ordered') return 4
  if (choice === 'opted_out' && phase !== 'before_cutoff') return 3
  if (choice === 'opted_out' && phase === 'before_cutoff') return 2
  return 1
}

export function StudentApp({
  phase,
  choice,
  selectedMealId,
  orderId,
  confirmedOptOuts,
  fulfillmentMode,
  onKeepMess,
  onOptOut,
  onUndoOptOut,
  onFastForwardCutoff,
  onSelectMeal,
  onPlaceOrder,
  onSimulateFailure,
  onRestoreAndReorder,
  onJumpToTab,
  onRetroactiveOptOut,
}) {
  const phaseObj = PHASES.find((p) => p.id === phase) || PHASES[0]
  const activeFulfillment = FULFILLMENT_MODES[fulfillmentMode] || FULFILLMENT_MODES.batch
  const isBeforeCutoff = phase === 'before_cutoff'
  const isDinnerService = phase === 'dinner_service'
  const selectedMeal =
    REPLACEMENT_MEALS.find((m) => m.id === selectedMealId) || REPLACEMENT_MEALS[0]
  const alternateMeal =
    REPLACEMENT_MEALS.find((m) => m.id !== selectedMeal.id) || REPLACEMENT_MEALS[1]
  const currentStep = getCurrentStep(phase, choice)

  const journeySteps = [
    { num: 1, label: 'See Option Before Committing', desc: 'Compare prepaid mess meal vs. ₹12 Swiggy credit preview.' },
    { num: 2, label: 'Release & Undo (Before Cutoff)', desc: 'Schedule opt-out cleanly; undo anytime before 4:30 PM.' },
    { num: 3, label: 'Credit Unlocked & Checkout', desc: 'Redeem ₹12 single-use credit on an approved ₹99 all-in meal.' },
    { num: 4, label: 'Order & Failure Fallback', desc: 'Track hostel-gate handoff or verify instant refund + credit restore.' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_410px_1fr] gap-6 lg:gap-8 items-start">
        {/* Left Context Panel — Journey Map */}
        <aside className="hidden lg:block space-y-4 sticky top-36">
          <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 shadow-[0_6px_24px_rgba(28,28,28,0.04)]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FC8019]">
                Student Flow
              </span>
              <span className="text-[11px] font-semibold text-[#686B78] bg-[#FAF4EE] px-2 py-0.5 rounded-full">
                Step {currentStep} of 4
              </span>
            </div>
            <ol className="space-y-3.5">
              {journeySteps.map((s) => {
                const done = currentStep > s.num
                const active = currentStep === s.num
                return (
                  <li key={s.num} className="flex gap-3">
                    <div
                      className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 transition-colors ${
                        done
                          ? 'bg-emerald-500 text-white'
                          : active
                          ? 'bg-[#FC8019] text-white shadow-[0_2px_8px_rgba(252,128,25,0.35)]'
                          : 'bg-[#F3EAE2] text-[#8E8277]'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.num}
                    </div>
                    <div>
                      <p
                        className={`text-xs font-bold ${
                          active ? 'text-[#1C1C1C]' : done ? 'text-emerald-700' : 'text-[#686B78]'
                        }`}
                      >
                        {s.label}
                      </p>
                      <p className="text-[11px] text-[#7A7D88] leading-snug mt-0.5">
                        {s.desc}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="bg-[#FFF5EC] rounded-2xl border border-[#FFD8B8] p-4">
            <p className="text-[11px] font-bold text-[#C85A08] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Pilot Scope Guarantee
            </p>
            <p className="text-xs text-[#59473A] mt-1.5 leading-relaxed">
              One hostel (<strong className="text-[#1C1C1C]">Hostel A</strong>), one dinner service, and one partner (<strong className="text-[#1C1C1C]">Campus Kitchen Co.</strong>). Existing hostel rebate rules remain unchanged.
            </p>
          </div>
        </aside>

        {/* Center — Sleek Mobile App Frame */}
        <div className="mx-auto w-full max-w-[398px]">
          <div className="relative rounded-[44px] bg-[#1A1A1D] p-[11px] shadow-[0_28px_70px_-15px_rgba(28,28,28,0.38),0_0_0_1px_rgba(255,255,255,0.08)]">
            {/* Subtle side hardware buttons */}
            <div className="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-9 bg-[#2E2E33] rounded-l" />
            <div className="hidden sm:block absolute -left-[3px] top-42 w-[3px] h-14 bg-[#2E2E33] rounded-l" />
            <div className="hidden sm:block absolute -left-[3px] top-60 w-[3px] h-14 bg-[#2E2E33] rounded-l" />
            <div className="hidden sm:block absolute -right-[3px] top-40 w-[3px] h-16 bg-[#2E2E33] rounded-r" />

            {/* Phone Screen */}
            <div className="relative bg-[#FAF7F4] rounded-[34px] overflow-hidden flex flex-col min-h-[700px] max-h-[780px]">
              {/* Status Bar + Dynamic Island */}
              <div className="bg-white px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-bold text-[#1C1C1C] shrink-0">
                <span className="tabular-nums">{phaseObj.clock}</span>
                <div className="w-[88px] h-[22px] bg-[#1A1A1D] rounded-full flex items-center justify-end pr-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#2E3440] ring-1 ring-white/10" />
                </div>
                <div className="flex items-center gap-1.5 text-[#1C1C1C]">
                  <Signal className="w-3 h-3" />
                  <Wifi className="w-3 h-3" />
                  <BatteryFull className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* App Header */}
              <div className="bg-white px-4 pt-2 pb-3.5 border-b border-[#EFE4DB] shrink-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#FC8019]">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{PILOT_CONFIG.studentName} • {PILOT_CONFIG.studentId}</span>
                    </div>
                    <h2 className="font-display font-extrabold text-[15px] text-[#1C1C1C] leading-tight mt-0.5">
                      {PILOT_CONFIG.hostelName} — {PILOT_CONFIG.serviceLabel}
                    </h2>
                  </div>
                  <div
                    className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      isBeforeCutoff
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isBeforeCutoff ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'
                      }`}
                    />
                    {isBeforeCutoff ? 'Cutoff: 4:30 PM' : '4:30 PM Locked'}
                  </div>
                </div>

                {/* Mini Step Dots inside app */}
                <div className="flex items-center gap-1.5 mt-2.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                        step <= currentStep ? 'bg-[#FC8019]' : 'bg-[#EFE4DB]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Scrollable App Content */}
              <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3.5">
                {/* === STEP 1: See Option Before Committing (Before Cutoff & Undecided / Keep Mess) === */}
                {(choice === 'undecided' || choice === 'keep_mess') && isBeforeCutoff && (
                  <div className="space-y-3.5 animate-fade-up">
                    {/* Tonight's Mess Menu Card */}
                    <div className="bg-white rounded-2xl border border-[#EFE4DB] p-4 shadow-[0_3px_14px_rgba(28,28,28,0.04)]">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Prepaid Entitlement Active
                        </span>
                        <span className="text-[10px] font-semibold text-[#686B78]">
                          {PILOT_CONFIG.dinnerDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 pb-3 border-b border-dashed border-[#EFE4DB]">
                        <ThaliArt className="w-14 h-14 shrink-0" />
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#686B78]">
                            Tonight's Mess Menu
                          </p>
                          <h3 className="font-display font-bold text-sm text-[#1C1C1C]">
                            {TONIGHT_MESS_MENU.title}
                          </h3>
                          <p className="text-[11px] text-[#686B78]">
                            {TONIGHT_MESS_MENU.servedAt}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-3">
                        {TONIGHT_MESS_MENU.items.map((item) => (
                          <div
                            key={item.name}
                            className="bg-[#FAF6F2] rounded-xl px-2.5 py-2 border border-[#F1E7DE]"
                          >
                            <p className="text-xs font-semibold text-[#1C1C1C] leading-tight">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-[#7E7268] mt-0.5">{item.tag}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Choice Header */}
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#686B78] px-1">
                      Choose for tonight's dinner (45m left)
                    </p>

                    {/* Choice 1: Keep Ordinary Meal */}
                    <button
                      type="button"
                      onClick={onKeepMess}
                      className={`w-full text-left bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                        choice === 'keep_mess'
                          ? 'border-emerald-500 ring-2 ring-emerald-100 shadow-sm'
                          : 'border-[#EFE4DB] hover:border-[#D9C7B8]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              choice === 'keep_mess'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-[#F3ECE5] text-[#4E463F]'
                            }`}
                          >
                            <Utensils className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-display font-bold text-[13px] text-[#1C1C1C]">
                              Eat at Mess (Keep Ordinary Meal)
                            </p>
                            <p className="text-[11px] text-[#686B78] mt-0.5">
                              Walk in anytime between 7:30 – 9:30 PM
                            </p>
                          </div>
                        </div>
                        {choice === 'keep_mess' && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[10.5px] text-[#7A726B] mt-2.5 pt-2.5 border-t border-[#F4ECE5] flex items-center gap-1.5">
                        <Info className="w-3 h-3 shrink-0 text-[#9B8E82]" />
                        Existing hostel rebate policies remain unchanged.
                      </p>
                    </button>

                    {/* Choice 2: Release Dinner for ₹12 Swiggy Credit */}
                    <div className="bg-gradient-to-br from-[#FFF6EE] to-[#FFFFFF] rounded-2xl p-4 border-2 border-[#FC8019] shadow-[0_6px_20px_rgba(252,128,25,0.14)]">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FFF0E2] px-2 py-0.5 rounded-full">
                          <Ticket className="w-3 h-3" />
                          Optional Dinner Credit
                        </span>
                        <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          Save ₹12
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-[15px] text-[#1C1C1C]">
                        Release Dinner for ₹12 Swiggy Credit
                      </h4>
                      <p className="text-xs text-[#4F4B47] mt-1 leading-relaxed">
                        Use tonight on an approved <strong className="text-[#1C1C1C]">₹99 all-in</strong> replacement meal (<strong className="text-[#FC8019]">You pay ₹87</strong>).
                      </p>

                      {/* Mini Preview Strip */}
                      <div className="flex items-center gap-2 bg-white rounded-xl p-2 mt-3 border border-[#F3DFCE]">
                        <RajmaBowlArt className="w-10 h-10 shrink-0 rounded-lg" />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold text-[#1C1C1C] truncate">
                            Rajma Chawal Bowl • ₹99 all-in
                          </p>
                          <p className="text-[10px] text-[#686B78]">
                            Includes delivery & fees → <span className="font-bold text-emerald-700">₹87 net</span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={onOptOut}
                        className="mt-3 w-full bg-[#FC8019] hover:bg-[#E26D0E] active:scale-[0.985] text-white font-display font-bold text-[13px] py-3 rounded-xl shadow-[0_6px_16px_rgba(252,128,25,0.34)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Release Dinner for ₹12 Swiggy Credit
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <p className="text-[10px] text-center text-[#7E7268] mt-2">
                        Free to undo until 4:30 PM cutoff • Single-use credit
                      </p>
                    </div>
                  </div>
                )}

                {/* === Missed Cutoff without opting out === */}
                {(choice === 'undecided' || choice === 'keep_mess') && !isBeforeCutoff && (
                  <div className="space-y-3.5 animate-fade-up">
                    <div className="bg-white rounded-2xl border border-amber-200 p-5 text-center shadow-sm">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-extrabold text-base text-[#1C1C1C] mt-3">
                        4:30 PM Cutoff Passed
                      </h3>
                      <p className="text-xs text-[#686B78] mt-1.5 leading-relaxed">
                        Tonight's kitchen prep list is locked. Your prepaid mess meal at <strong className="text-[#1C1C1C]">Hostel A</strong> remains active for ordinary dinner service (7:30 – 9:30 PM).
                      </p>
                      <div className="mt-4 pt-3 border-t border-dashed border-[#EFE4DB] text-left">
                        <p className="text-[10.5px] font-bold text-[#686B78] uppercase tracking-wider mb-1.5">
                          Judge Demo Shortcut
                        </p>
                        <button
                          type="button"
                          onClick={onRetroactiveOptOut}
                          className="w-full bg-[#FC8019] hover:bg-[#E26D0E] text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Simulate Student Opted Out Before Cutoff
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* === STEP 2: Release & Undo (Before Cutoff) === */}
                {choice === 'opted_out' && isBeforeCutoff && (
                  <div className="space-y-3.5 animate-fade-up">
                    <div className="bg-white rounded-2xl border-2 border-amber-300 p-4 shadow-[0_6px_22px_rgba(245,158,11,0.12)]">
                      <div className="flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full text-[11px] font-bold w-fit">
                        <Clock className="w-3.5 h-3.5 animate-pulse" />
                        Opt-Out Scheduled (Pending 4:30 PM Cutoff)
                      </div>

                      <h3 className="font-display font-extrabold text-[17px] text-[#1C1C1C] mt-3 leading-snug">
                        Dinner release is queued for kitchen cutoff
                      </h3>
                      <p className="text-xs text-[#5E5F6B] mt-1.5 leading-relaxed">
                        The mess kitchen dashboard now sees <strong className="text-[#1C1C1C]">{confirmedOptOuts} confirmed opt-outs</strong>. At 4:30 PM, your eligibility locks and your ₹12 credit unlocks automatically.
                      </p>

                      {/* Credit Preview Box */}
                      <div className="mt-3.5 bg-[#FFF6EE] rounded-xl p-3 border border-[#FFD8B8] flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#C85A08]">
                            Pending Credit
                          </p>
                          <p className="font-display font-extrabold text-base text-[#1C1C1C]">
                            ₹12 Mess Dinner Credit
                          </p>
                          <p className="text-[10.5px] text-[#686B78]">
                            Single-use • Tonight only ({PILOT_CONFIG.dinnerDate})
                          </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#FFD8B8] flex items-center justify-center text-[#FC8019] shadow-xs">
                          <Ticket className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Prominent Undo Opt-Out Button */}
                      <button
                        type="button"
                        onClick={onUndoOptOut}
                        className="mt-3.5 w-full bg-white hover:bg-rose-50 text-rose-600 border-2 border-rose-200 hover:border-rose-300 font-display font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Undo2 className="w-4 h-4" />
                        Undo Opt-Out (Keep Mess Dinner)
                      </button>

                      {/* Helper Fast-Forward Button */}
                      <button
                        type="button"
                        onClick={onFastForwardCutoff}
                        className="mt-2.5 w-full bg-[#1C1C1C] hover:bg-[#2F2F33] text-white font-display font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <FastForward className="w-4 h-4 text-[#FC8019]" />
                        Fast-Forward to 4:30 PM Cutoff
                      </button>
                    </div>

                    {/* Preview of what unlocks */}
                    <div className="bg-white rounded-2xl border border-[#EFE4DB] p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#686B78] mb-2">
                        Preview: What unlocks at 4:30 PM
                      </p>
                      <div className="space-y-2 text-[11.5px] text-[#4E463F]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>1× Single-Use ₹12 credit added to your account</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>2 approved ₹99 all-in meals from Campus Kitchen Co.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>No duplicate claims permitted for the same dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* === STEP 3: Credit Unlocked & Checkout (At/After Cutoff) === */}
                {choice === 'opted_out' && !isBeforeCutoff && (
                  <div className="space-y-3.5 animate-fade-up">
                    {/* Unlocked Credit Ticket */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FC8019] to-[#FF9B3D] text-white p-3.5 shadow-[0_8px_22px_rgba(252,128,25,0.28)]">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/90">
                            <Lock className="w-3 h-3" />
                            Opt-Out Locked • Credit Unlocked
                          </div>
                          <p className="font-display font-extrabold text-base mt-0.5">
                            1× Single-Use Mess Dinner Credit
                          </p>
                          <p className="text-[11px] text-white/90">
                            ₹12 value • Valid tonight only ({PILOT_CONFIG.serviceHours})
                          </p>
                        </div>
                        <div className="bg-white text-[#FC8019] font-display font-extrabold text-lg px-3 py-1.5 rounded-xl shadow-xs shrink-0">
                          ₹12
                        </div>
                      </div>
                    </div>

                    {/* Approved Partner Meals */}
                    <div>
                      <div className="flex items-center justify-between px-0.5 mb-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#686B78]">
                          Approved Campus-Partner Meals
                        </p>
                        <span className="text-[10px] font-semibold text-[#FC8019]">
                          Campus Kitchen Co.
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {REPLACEMENT_MEALS.map((meal) => {
                          const selected = meal.id === selectedMeal.id
                          return (
                            <button
                              key={meal.id}
                              type="button"
                              onClick={() => onSelectMeal(meal.id)}
                              className={`w-full text-left bg-white rounded-2xl p-3 border-2 transition-all cursor-pointer ${
                                selected
                                  ? 'border-[#FC8019] ring-2 ring-[#FC8019]/15 shadow-sm'
                                  : 'border-[#EFE4DB] hover:border-[#DECABB]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                {meal.id === 'rajma' ? (
                                  <RajmaBowlArt className="w-15 h-15 shrink-0" />
                                ) : (
                                  <KathiRollArt className="w-15 h-15 shrink-0" />
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-1">
                                    <span className="text-[10px] font-bold text-[#FC8019] bg-[#FFF2E6] px-1.5 py-0.5 rounded">
                                      {meal.tag}
                                    </span>
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                      <Star className="w-2.5 h-2.5 fill-emerald-600 text-emerald-600" />
                                      {meal.rating}
                                    </span>
                                  </div>
                                  <p className="font-display font-bold text-[13px] text-[#1C1C1C] mt-1 leading-tight">
                                    {meal.name} — ₹99 all-in
                                  </p>
                                  <p className="text-[10.5px] text-[#686B78] mt-0.5 line-clamp-2 leading-snug">
                                    {meal.description}
                                  </p>
                                  <div className="flex items-center gap-2 mt-1.5 text-[10px] font-semibold">
                                    <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                                      Includes delivery & fees
                                    </span>
                                    <span className="text-[#7E7268]">{meal.prepTime}</span>
                                  </div>
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Transparent Checkout Box */}
                    <div className="bg-white rounded-2xl border border-[#EFE4DB] p-4 shadow-[0_4px_18px_rgba(28,28,28,0.05)]">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#686B78] mb-2.5">
                        Transparent Checkout Box
                      </p>
                      {/* Synced Campus Fulfillment Method */}
                      <div className="mb-3 rounded-xl bg-[#FAF6F2] border border-[#E7DBD0] p-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <Bike className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${fulfillmentMode === 'batch' ? 'text-emerald-600' : 'text-amber-600'}`} />
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#686B78]">
                                Fulfillment Mode (Synced w/ Tab 3)
                              </p>
                              <p className="text-[11.5px] font-bold text-[#1C1C1C] leading-snug">
                                {activeFulfillment.studentLabel}
                              </p>
                              <p className={`text-[10px] mt-0.5 ${fulfillmentMode === 'batch' ? 'text-emerald-700' : 'text-amber-700'}`}>
                                {activeFulfillment.studentSubtext}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                            {activeFulfillment.studentFeeText}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-[#4E463F]">
                          <span>Meal Price (All-in)</span>
                          <span className="font-semibold tabular-nums">₹99</span>
                        </div>
                        <div className="flex items-center justify-between text-emerald-700 font-medium">
                          <span className="flex items-center gap-1">
                            <Ticket className="w-3.5 h-3.5" />
                            Mess Dinner Credit Applied
                          </span>
                          <span className="font-bold tabular-nums">-₹12</span>
                        </div>
                        <div className="pt-2 mt-2 border-t border-dashed border-[#E4D5C7] flex items-center justify-between">
                          <span className="font-display font-extrabold text-sm text-[#1C1C1C]">
                            Final Payable
                          </span>
                          <span className="font-display font-extrabold text-lg text-[#1C1C1C] tabular-nums">
                            ₹87
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onPlaceOrder}
                        className="mt-3.5 w-full bg-[#FC8019] hover:bg-[#E26D0E] active:scale-[0.985] text-white font-display font-bold text-[13px] py-3 rounded-xl shadow-[0_6px_16px_rgba(252,128,25,0.34)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Pay ₹87 & Place Order
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <p className="text-[10px] text-center text-[#7E7268] mt-2">
                        {activeFulfillment.studentLabel} • {activeFulfillment.studentFeeText}
                      </p>
                    </div>
                  </div>
                )}

                {/* === STEP 4A: Active Order Screen === */}
                {choice === 'ordered' && (
                  <div className="space-y-3.5 animate-fade-up">
                    <div className="bg-emerald-600 text-white rounded-2xl p-4 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Order Active
                        </span>
                        <span className="text-[11px] font-bold tabular-nums">{orderId}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-base mt-2">
                        {isDinnerService
                          ? fulfillmentMode === 'batch'
                            ? 'Ready for 8:15 PM Gate Batch Drop!'
                            : 'Out for Individual Delivery!'
                          : 'Order Confirmed with Kitchen'}
                      </h3>
                      <p className="text-xs text-emerald-50 mt-0.5">
                        {isDinnerService
                          ? 'Pickup Code: 4812 • ' + activeFulfillment.studentLabel
                          : `${activeFulfillment.studentLabel} • Paid ₹87 (₹12 credit applied)`}
                      </p>
                    </div>

                    {/* Handoff Stepper */}
                    <div className="bg-white rounded-2xl border border-[#EFE4DB] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#686B78]">
                          Hostel-Gate Fulfillment Status
                        </p>
                        <Bike className="w-4 h-4 text-[#FC8019]" />
                      </div>
                      {[
                        {
                          title: '₹87 Paid & ₹12 Credit Locked',
                          sub: 'Matched to Hostel A roster (no duplicates)',
                          done: true,
                        },
                        {
                          title: 'Preparing at Campus Kitchen Co.',
                          sub: selectedMeal.name,
                          done: true,
                        },
                        {
                          title: activeFulfillment.studentLabel,
                          sub: isDinnerService
                            ? 'Rider arrived • Code 4812 • ' + activeFulfillment.studentFeeText
                            : activeFulfillment.studentFeeText + ' • ETA: 8:15 PM window',
                          done: isDinnerService,
                        },
                      ].map((row, idx) => (
                        <div key={row.title} className="flex items-start gap-2.5">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              row.done
                                ? 'bg-emerald-500 text-white'
                                : 'bg-[#FFF2E6] text-[#FC8019] border border-[#FFD7B5]'
                            }`}
                          >
                            {row.done ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <span className="text-[10px] font-bold">{idx + 1}</span>
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#1C1C1C]">{row.title}</p>
                            <p className="text-[10.5px] text-[#686B78]">{row.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Receipt */}
                    <div className="bg-white rounded-2xl border border-[#EFE4DB] p-3.5 flex items-center gap-3">
                      {selectedMeal.id === 'rajma' ? (
                        <RajmaBowlArt className="w-12 h-12 shrink-0" />
                      ) : (
                        <KathiRollArt className="w-12 h-12 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#1C1C1C] truncate">
                          {selectedMeal.name}
                        </p>
                        <p className="text-[10.5px] text-[#686B78]">
                          All-in ₹99 • Credit -₹12 • <strong className="text-[#1C1C1C]">Paid ₹87</strong>
                        </p>
                      </div>
                    </div>

                    {/* Step 4 Trigger: Simulate Failure */}
                    <div className="bg-rose-50 rounded-2xl border border-rose-200 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1">
                        Exception Handling Demo
                      </p>
                      <p className="text-[11px] text-rose-900/80 leading-snug mb-2.5">
                        Test what happens if the partner restaurant runs out of stock before handoff.
                      </p>
                      <button
                        type="button"
                        onClick={onSimulateFailure}
                        className="w-full bg-rose-600 hover:bg-rose-700 text-white font-display font-bold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Simulate Restaurant Unable to Fulfill
                      </button>
                    </div>
                  </div>
                )}

                {/* === STEP 4B: Fulfillment Failure Fallback === */}
                {choice === 'failed' && (
                  <div className="space-y-3.5 animate-fade-up">
                    <div className="bg-white rounded-2xl border-2 border-emerald-400 p-4 shadow-[0_8px_24px_rgba(16,185,129,0.14)]">
                      <div className="flex items-center gap-2 text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full text-[10.5px] font-bold w-fit">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Partner Unable to Fulfill ({orderId})
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-emerald-700">
                        <ShieldCheck className="w-6 h-6 shrink-0" />
                        <h3 className="font-display font-extrabold text-[15px] text-[#1C1C1C] leading-snug">
                          Instant Resolution Applied
                        </h3>
                      </div>

                      <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                        <p className="text-xs font-semibold text-emerald-950 leading-relaxed">
                          ₹87 refunded to your payment method + ₹12 Mess Dinner Credit automatically restored (or fallback meal offered)
                        </p>
                      </div>

                      <div className="mt-3 space-y-2 text-[11px]">
                        <div className="flex items-center justify-between bg-[#FAF6F2] px-3 py-2 rounded-lg border border-[#EFE4DB]">
                          <span className="text-[#5E5F6B]">Student payment refund</span>
                          <span className="font-bold text-emerald-700">₹87 Initiated</span>
                        </div>
                        <div className="flex items-center justify-between bg-[#FAF6F2] px-3 py-2 rounded-lg border border-[#EFE4DB]">
                          <span className="text-[#5E5F6B]">Mess Dinner Credit</span>
                          <span className="font-bold text-[#FC8019]">₹12 Restored</span>
                        </div>
                        <div className="flex items-center justify-between bg-[#FAF6F2] px-3 py-2 rounded-lg border border-[#EFE4DB]">
                          <span className="text-[#5E5F6B]">Reconciliation Ledger</span>
                          <span className="font-bold text-[#1C1C1C]">Synced Live</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRestoreAndReorder(alternateMeal.id)}
                        className="mt-3.5 w-full bg-[#FC8019] hover:bg-[#E26D0E] text-white font-display font-bold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" />
                        Use Restored ₹12 on {alternateMeal.name.split('—')[0].split('+')[0].trim()}
                      </button>

                      <button
                        type="button"
                        onClick={() => onJumpToTab('reconciliation')}
                        className="mt-2 w-full bg-[#1C1C1C] hover:bg-[#2F2F33] text-white font-semibold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        View in Reconciliation Ledger
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Home Indicator */}
              <div className="bg-white/95 border-t border-[#F0E6DD] px-5 py-2 flex items-center justify-between shrink-0">
                <span className="text-[10px] font-semibold text-[#7E7268]">
                  Swiggy Campus Pilot
                </span>
                <span className="text-[10px] font-bold text-emerald-700 inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Synced Live
                </span>
              </div>
              <div className="bg-white pb-2 flex justify-center shrink-0">
                <div className="w-28 h-1 rounded-full bg-[#D8D3CE]" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Context Panel — Live Sync Inspector */}
        <aside className="space-y-4 lg:sticky lg:top-36">
          <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 shadow-[0_6px_24px_rgba(28,28,28,0.04)]">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1C1C1C]">
                Live Cross-Tab Sync
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between bg-[#FAF6F2] rounded-xl px-3.5 py-2.5 border border-[#EFE4DB]">
                <span className="text-xs text-[#5E5F6B]">Lifecycle Phase</span>
                <span
                  key={phase}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full border animate-pop ${
                    isBeforeCutoff
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {phaseObj.clock} • {phaseObj.cutoffStatus}
                </span>
              </div>
              <div className="flex items-center justify-between bg-[#FAF6F2] rounded-xl px-3.5 py-2.5 border border-[#EFE4DB]">
                <span className="text-xs text-[#5E5F6B]">Hostel A Opt-Outs</span>
                <span
                  key={confirmedOptOuts}
                  className="font-display font-extrabold text-base text-[#1C1C1C] tabular-nums animate-pop"
                >
                  {confirmedOptOuts} / 400
                </span>
              </div>
              <div className="flex items-center justify-between bg-[#FAF6F2] rounded-xl px-3.5 py-2.5 border border-[#EFE4DB]">
                <span className="text-xs text-[#5E5F6B]">Recommended Prep</span>
                <span className="font-display font-extrabold text-base text-[#FC8019] tabular-nums">
                  {PILOT_CONFIG.baselineDiners - (confirmedOptOuts - PILOT_CONFIG.defaultSafetyBuffer)} portions
                </span>
              </div>
              <div className="flex items-center justify-between bg-[#FAF6F2] rounded-xl px-3.5 py-2.5 border border-[#EFE4DB]">
                <span className="text-xs text-[#5E5F6B]">Student Status</span>
                <span className="text-[11px] font-bold text-[#1C1C1C] capitalize">
                  {choice === 'undecided' && 'Viewing options'}
                  {choice === 'keep_mess' && 'Eating at Mess'}
                  {choice === 'opted_out' && (isBeforeCutoff ? 'Opt-Out Scheduled' : '₹12 Credit Ready')}
                  {choice === 'ordered' && 'Order Active (₹87)'}
                  {choice === 'failed' && 'Refunded + Restored'}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onJumpToTab('kitchen')}
                className="w-full text-xs font-bold text-[#1C1C1C] bg-[#FAF4EE] hover:bg-[#F3E8DE] border border-[#E6D7C9] py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Open Mess Kitchen Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FC8019]" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToTab('reconciliation')}
                className="w-full text-xs font-bold text-[#1C1C1C] bg-[#FAF4EE] hover:bg-[#F3E8DE] border border-[#E6D7C9] py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Open Reconciliation & Economics</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FC8019]" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
