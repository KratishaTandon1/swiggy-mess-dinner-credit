import { useState } from 'react'
import {
  Users,
  UserMinus,
  Clock,
  Lock,
  ChefHat,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  CheckSquare,
  Square,
  ArrowRight,
  AlertCircle,
  Sparkles,
  RotateCcw,
} from 'lucide-react'
import { PILOT_CONFIG, PHASES, calcMessEconomics, formatINR } from '../data/pilotData'

export function KitchenDashboard({
  phase,
  confirmedOptOuts,
  studentOptedOut,
  safetyBuffer,
  setSafetyBuffer,
  onJumpToTab,
}) {
  const phaseObj = PHASES.find((p) => p.id === phase) || PHASES[0]
  const isLocked = phase !== 'before_cutoff'
  const baseline = PILOT_CONFIG.baselineDiners

  const fewerPortions = Math.max(0, confirmedOptOuts - safetyBuffer)
  const recommendedPrep = baseline - fewerPortions
  const netExpectedDiners = baseline - confirmedOptOuts

  const economics = calcMessEconomics({
    optOuts: confirmedOptOuts,
    fewerPortions,
    costPerPortion: PILOT_CONFIG.avoidableCostPerPortion,
    creditPerStudent: PILOT_CONFIG.creditAmount,
    adminCost: PILOT_CONFIG.adminFeePerBatch,
  })

  const [checkedItems, setCheckedItems] = useState({
    rice: true,
    paneer: true,
    buffer: true,
    waste: false,
  })

  const toggleCheck = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const netDinersPct = (netExpectedDiners / baseline) * 100
  const bufferPct = (safetyBuffer / baseline) * 100
  const savedPct = (fewerPortions / baseline) * 100

  const checklist = [
    {
      key: 'rice',
      title: `Hold dry rice/dal batch (${fewerPortions} portions)`,
      subtitle: 'Reversible before 4:30 PM — keeps grain dry in pantry for tomorrow.',
      impact: `Saves ${formatINR(fewerPortions * 9)} est. grain/dal`,
    },
    {
      key: 'paneer',
      title: "Keep uncut paneer refrigerated for tomorrow's lunch",
      subtitle: 'Avoids trimming & gravy commitment for unused dinner portions.',
      impact: 'Chilled storage • Zero spoilage',
    },
    {
      key: 'buffer',
      title: `Zero stockout risk with ${safetyBuffer}-portion buffer`,
      subtitle: `Covers unexpected walk-ins even if ${confirmedOptOuts} opted out.`,
      impact: `${Math.round((safetyBuffer / Math.max(1, confirmedOptOuts)) * 100)}% cushion vs. opt-outs`,
    },
    {
      key: 'waste',
      title: 'Log unserved edible food separately from plate waste',
      subtitle: 'Tracks pilot validation metric for warden & caterer review.',
      impact: 'Pilot audit requirement',
    },
  ]

  const completedCount = Object.values(checkedItems).filter(Boolean).length
  const isProfitable = economics.netBenefit >= 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6 animate-fade-up">
      {/* Pilot Scope Banner */}
      <div className="bg-gradient-to-r from-[#1C1C1C] via-[#262321] to-[#30231A] text-white rounded-2xl p-5 sm:p-6 shadow-[0_12px_30px_rgba(28,28,28,0.12)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FC8019]/15 border border-[#FC8019]/30 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Active Campus Pilot
            </span>
            <span className="text-xs text-white/60">• {PILOT_CONFIG.dinnerDate} • {PILOT_CONFIG.serviceHours}</span>
          </div>
          <h1 className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
            Pilot: {PILOT_CONFIG.hostelName} <span className="text-white/35 mx-1.5">|</span> Dinner Service <span className="text-white/35 mx-1.5">|</span> Partner: <span className="text-[#FC8019]">{PILOT_CONFIG.partnerName}</span>
          </h1>
          <p className="text-xs sm:text-[13px] text-white/70 mt-1">
            Aggregate opt-out planning view for hostel caterer & mess manager. Individual credit details reconcile automatically post-service.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 text-xs font-bold ${
              isLocked
                ? 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
            }`}
          >
            {isLocked ? <Lock className="w-4 h-4" /> : <Clock className="w-4 h-4 animate-pulse" />}
            <div>
              <p className="leading-none">Cutoff {PILOT_CONFIG.cutoffTime}</p>
              <p className="text-[10px] font-medium opacity-85 mt-0.5">
                {phaseObj.cutoffStatus} • {phaseObj.clock}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 shadow-[0_4px_16px_rgba(28,28,28,0.03)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#686B78]">Baseline Expected Diners</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF4EE] text-[#686B78] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="font-display font-extrabold text-3xl text-[#1C1C1C] tabular-nums">
            {baseline}
          </p>
          <p className="text-[11px] text-[#7A726B] mt-1.5">
            Hostel A average Thursday attendance
          </p>
        </div>

        {/* Card 2 */}
        <div
          className={`bg-white rounded-2xl border p-5 shadow-[0_4px_16px_rgba(28,28,28,0.03)] transition-all ${
            studentOptedOut
              ? 'border-[#FC8019] ring-2 ring-[#FC8019]/15'
              : 'border-[#EFE4DB]'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#686B78]">Confirmed Opt-Outs</span>
            <div className="w-8 h-8 rounded-xl bg-[#FFF2E6] text-[#FC8019] flex items-center justify-center">
              <UserMinus className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <p
              key={confirmedOptOuts}
              className="font-display font-extrabold text-3xl text-[#1C1C1C] tabular-nums animate-pop"
            >
              {confirmedOptOuts}
            </p>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                studentOptedOut
                  ? 'bg-[#FFF2E6] text-[#E26D0E] border border-[#FFD7B5]'
                  : 'bg-[#F4ECE5] text-[#686B78]'
              }`}
            >
              {studentOptedOut ? '+1 STU-A304 live' : 'Pre-demo baseline'}
            </span>
          </div>
          <p className="text-[11px] text-[#7A726B] mt-1.5">
            {studentOptedOut
              ? 'Synced live from Student App opt-out'
              : 'Opt out in Tab 1 to increment live to 100'}
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 shadow-[0_4px_16px_rgba(28,28,28,0.03)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#686B78]">Kitchen Prep Cutoff</span>
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isLocked ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {isLocked ? <Lock className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="font-display font-extrabold text-3xl text-[#1C1C1C] tabular-nums">
              {PILOT_CONFIG.cutoffTime}
            </p>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                isLocked
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isLocked ? 'bg-amber-600' : 'bg-emerald-500 animate-pulse'
                }`}
              />
              {phaseObj.cutoffStatus}
            </span>
          </div>
          <p className="text-[11px] text-[#7A726B] mt-1.5">{phaseObj.cutoffNote}</p>
        </div>

        {/* Card 4 */}
        <div className="bg-gradient-to-br from-[#FFF6EE] to-white rounded-2xl border-2 border-[#FC8019]/70 p-5 shadow-[0_6px_22px_rgba(252,128,25,0.1)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#C85A08]">Recommended Portions to Cook</span>
            <div className="w-8 h-8 rounded-xl bg-[#FC8019] text-white flex items-center justify-center shadow-xs">
              <ChefHat className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <p
              key={recommendedPrep}
              className="font-display font-extrabold text-3xl text-[#1C1C1C] tabular-nums animate-pop"
            >
              {recommendedPrep}
            </p>
            <span className="text-xs font-bold text-emerald-700">
              (-{fewerPortions} vs. {baseline})
            </span>
          </div>
          <p className="text-[11px] font-mono text-[#686B78] mt-1.5 bg-white/80 px-2 py-0.5 rounded-md border border-[#F0DFCE] w-fit">
            {baseline} - ({confirmedOptOuts} - {safetyBuffer}) = {recommendedPrep}
          </p>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Kitchen Prep & Safety Buffer Control */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 sm:p-6 shadow-[0_6px_24px_rgba(28,28,28,0.04)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div>
                <h2 className="font-display font-extrabold text-base sm:text-lg text-[#1C1C1C]">
                  Kitchen Prep & Safety Buffer Control
                </h2>
                <p className="text-xs text-[#686B78] mt-0.5">
                  Visual comparison: Normal Prep ({baseline}) vs. Adjusted Prep ({recommendedPrep}) including {safetyBuffer}-portion stockout buffer.
                </p>
              </div>
              {safetyBuffer !== PILOT_CONFIG.defaultSafetyBuffer && (
                <button
                  type="button"
                  onClick={() => setSafetyBuffer(PILOT_CONFIG.defaultSafetyBuffer)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FC8019] bg-[#FFF2E6] hover:bg-[#FFE6CF] px-2.5 py-1 rounded-lg cursor-pointer self-start"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Buffer to 30
                </button>
              )}
            </div>

            {/* Normal Prep Bar */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[#5E5F6B]">Normal Prep (No Pilot)</span>
                  <span className="font-bold text-[#1C1C1C] tabular-nums">{baseline} portions (100%)</span>
                </div>
                <div className="h-9 rounded-xl bg-[#EAE2DA] overflow-hidden flex items-center px-3">
                  <span className="text-[11px] font-bold text-[#5E544C]">
                    400 full baseline dinner portions committed
                  </span>
                </div>
              </div>

              {/* Adjusted Prep Breakdown Bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-[#1C1C1C]">Adjusted Prep (Pilot Active)</span>
                  <span className="font-bold text-[#FC8019] tabular-nums">
                    {recommendedPrep} cooked • {fewerPortions} held back
                  </span>
                </div>
                <div className="h-11 rounded-xl overflow-hidden flex border border-[#E5D8CC] bg-[#FAF6F2]">
                  {/* Expected diners */}
                  <div
                    className="bg-[#1C1C1C] text-white flex items-center justify-center transition-all duration-300 overflow-hidden"
                    style={{ width: `${netDinersPct}%` }}
                    title={`Expected Diners: ${netExpectedDiners}`}
                  >
                    <span className="text-[11px] font-bold px-2 truncate tabular-nums">
                      {netExpectedDiners} diners
                    </span>
                  </div>
                  {/* Safety Buffer */}
                  {safetyBuffer > 0 && (
                    <div
                      className="bg-amber-400 text-[#1C1C1C] flex items-center justify-center transition-all duration-300 overflow-hidden"
                      style={{ width: `${bufferPct}%` }}
                      title={`Safety Buffer: ${safetyBuffer}`}
                    >
                      <span className="text-[10px] font-extrabold px-1 truncate tabular-nums">
                        +{safetyBuffer}
                      </span>
                    </div>
                  )}
                  {/* Avoided / Held Back */}
                  {fewerPortions > 0 && (
                    <div
                      className="bg-emerald-500 text-white flex items-center justify-center transition-all duration-300 overflow-hidden"
                      style={{ width: `${savedPct}%` }}
                      title={`Avoided / Held Back: ${fewerPortions}`}
                    >
                      <span className="text-[11px] font-bold px-1.5 truncate tabular-nums">
                        {fewerPortions} saved
                      </span>
                    </div>
                  )}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-[11px] font-medium text-[#5E5F6B]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#1C1C1C]" />
                    Expected Diners ({netExpectedDiners})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                    Safety Buffer ({safetyBuffer} portions)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                    Avoided / Held Back ({fewerPortions} portions)
                  </span>
                </div>
              </div>

              {/* Safety Buffer Quick Tuner */}
              <div className="pt-4 border-t border-[#F0E6DD]">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="safety-buffer-slider" className="text-xs font-bold text-[#1C1C1C] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    Adjust Safety Buffer (Stockout Cushion)
                  </label>
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full tabular-nums">
                    {safetyBuffer} portions
                  </span>
                </div>
                <input
                  id="safety-buffer-slider"
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={safetyBuffer}
                  onChange={(e) => setSafetyBuffer(Number(e.target.value))}
                  className="swiggy-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #FC8019 ${(safetyBuffer / 60) * 100}%, #EDE3DA ${(safetyBuffer / 60) * 100}%)`,
                  }}
                />
                <div className="flex justify-between text-[10px] text-[#8E8277] mt-1">
                  <span>0 (Aggressive)</span>
                  <span>30 (Pilot Default)</span>
                  <span>60 (Conservative)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actionable Kitchen Checklist */}
          <div className="bg-white rounded-2xl border border-[#EFE4DB] p-5 sm:p-6 shadow-[0_6px_24px_rgba(28,28,28,0.04)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-extrabold text-base text-[#1C1C1C]">
                  Actionable Kitchen Adjustments
                </h2>
                <p className="text-xs text-[#686B78]">
                  Only changes the kitchen can actually execute at 4:30 PM cutoff.
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                {completedCount}/{checklist.length} done
              </span>
            </div>

            <div className="space-y-2.5">
              {checklist.map((item) => {
                const checked = checkedItems[item.key]
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleCheck(item.key)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/55 border-emerald-200'
                        : 'bg-[#FAF7F4] border-[#EFE4DB] hover:border-[#DCCBBC]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-[#A5988C] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p
                          className={`text-[13px] font-bold ${
                            checked ? 'text-emerald-950' : 'text-[#1C1C1C]'
                          }`}
                        >
                          {item.title}
                        </p>
                        <span className="text-[10px] font-bold text-[#686B78] bg-white border border-[#E7DBD0] px-2 py-0.5 rounded-full">
                          {item.impact}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#686B78] mt-0.5">{item.subtitle}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Mess Savings Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-[#EFE4DB] overflow-hidden shadow-[0_10px_30px_rgba(28,28,28,0.06)]">
            <div className="px-6 py-4 bg-[#FAF4EE] border-b border-[#EFE4DB] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FC8019]">
                  Illustrative Live P&L
                </p>
                <h2 className="font-display font-extrabold text-base text-[#1C1C1C]">
                  Live Mess Savings Card
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                  isProfitable
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {isProfitable ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {isProfitable ? 'Self-Funding' : 'Deficit'}
              </span>
            </div>

            <div className="p-6 space-y-3">
              {/* Line 1: Avoidable Spend */}
              <div className="flex items-center justify-between py-2.5 border-b border-dashed border-[#EFE4DB]">
                <div>
                  <p className="text-xs font-bold text-[#1C1C1C]">Avoidable Variable Cost</p>
                  <p className="text-[11px] text-[#686B78] tabular-nums">
                    ₹{PILOT_CONFIG.avoidableCostPerPortion}/portion × {fewerPortions} fewer portions
                  </p>
                </div>
                <span className="font-display font-extrabold text-base text-emerald-700 tabular-nums">
                  {formatINR(economics.avoidedSpend)}
                </span>
              </div>

              {/* Line 2: Max Credit Liability */}
              <div className="flex items-center justify-between py-2.5 border-b border-dashed border-[#EFE4DB]">
                <div>
                  <p className="text-xs font-bold text-[#1C1C1C]">Max Credit Liability</p>
                  <p className="text-[11px] text-[#686B78] tabular-nums">
                    {confirmedOptOuts} opt-outs × ₹{PILOT_CONFIG.creditAmount} (if 100% redeem)
                  </p>
                </div>
                <span className="font-display font-extrabold text-base text-rose-600 tabular-nums">
                  {formatINR(-economics.maxCreditLiability)}
                </span>
              </div>

              {/* Line 3: Admin */}
              <div className="flex items-center justify-between py-2.5 border-b border-[#EFE4DB]">
                <div>
                  <p className="text-xs font-bold text-[#1C1C1C]">Extra Mess Admin & Reconciliation</p>
                  <p className="text-[11px] text-[#686B78]">Daily roster & batch settlement</p>
                </div>
                <span className="font-display font-extrabold text-base text-rose-600 tabular-nums">
                  {formatINR(-economics.adminCost)}
                </span>
              </div>

              {/* Net Benefit Banner */}
              <div
                className={`rounded-2xl p-4 flex items-center justify-between transition-colors ${
                  isProfitable
                    ? 'bg-[#1C1C1C] text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                    Net Benefit to Mess
                  </p>
                  <p className="text-[11px] text-white/75 mt-0.5">
                    After funding 100% credit liability
                  </p>
                </div>
                <p
                  key={economics.netBenefit}
                  className="font-display font-extrabold text-2xl sm:text-3xl tabular-nums animate-pop"
                >
                  {formatINR(economics.netBenefit, { showPlus: true })}
                </p>
              </div>

              {/* Break-even Highlight Box */}
              <div className="bg-[#FFF5EC] border border-[#FFD7B5] rounded-xl p-3.5 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#FC8019] shrink-0 mt-0.5" />
                <div className="text-xs text-[#4F3B2C] leading-relaxed">
                  <p className="font-bold text-[#1C1C1C]">
                    Break-even: {economics.breakEvenPer100} fewer portions cooked per 100 opt-outs.
                  </p>
                  <p className="text-[11px] mt-0.5">
                    At {fewerPortions} fewer portions tonight, you are{' '}
                    <strong className={fewerPortions >= economics.breakEvenPortions ? 'text-emerald-700' : 'text-rose-700'}>
                      {fewerPortions >= economics.breakEvenPortions
                        ? `${fewerPortions - economics.breakEvenPortions} portions above`
                        : `${economics.breakEvenPortions - fewerPortions} portions below`}
                    </strong>{' '}
                    tonight's break-even ({economics.breakEvenPortions} portions for {confirmedOptOuts} opt-outs).
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onJumpToTab('reconciliation')}
                className="w-full bg-[#FC8019] hover:bg-[#E26D0E] text-white font-display font-bold text-xs py-3 rounded-xl shadow-[0_6px_16px_rgba(252,128,25,0.28)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                Stress-Test Economics & View Ledger
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Note on Fixed Costs */}
          <div className="bg-white rounded-2xl border border-[#EFE4DB] p-4 text-xs text-[#5E5F6B] leading-relaxed">
            <p className="font-bold text-[#1C1C1C] mb-1">Why ₹12 Credit instead of full prepaid meal price?</p>
            Staff salaries, gas base charges, and dining hall overhead are fixed costs the mess still pays. Credits are sized strictly from <strong className="text-[#1C1C1C]">avoidable variable cost (₹24/portion)</strong> that earlier notice unlocks.
          </div>
        </div>
      </div>
    </div>
  )
}
