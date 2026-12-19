import { useState } from 'react'
import {
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Scale,
  RotateCcw,
  CheckCircle2,
  Clock,
  RefreshCcw,
  Ban,
  AlertTriangle,
  SlidersHorizontal,
  Info,
  Bike,
  Package,
  Lock,
  Sparkles,
} from 'lucide-react'
import {
  PILOT_CONFIG,
  PHASES,
  FULFILLMENT_MODES,
  SWIGGY_ECONOMICS_CONFIG,
  calcMessEconomics,
  calcSwiggyIncremental,
  formatINR,
} from '../data/pilotData'

const STATUS_STYLES = {
  'Matched & Settled': {
    bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: CheckCircle2,
  },
  'Pending Redemption': {
    bg: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Clock,
  },
  'Refunded & Credit Restored': {
    bg: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: RefreshCcw,
  },
  'Duplicate Blocked': {
    bg: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: Ban,
  },
}

function EconomicsBarChart({ avoidedSpend, maxCreditLiability, adminCost, netBenefit }) {
  const totalOutflow = maxCreditLiability + adminCost
  const maxVal = Math.max(avoidedSpend, totalOutflow, 1000) * 1.18
  const chartHeight = 190
  const baseY = 212

  const avoidedH = Math.max(4, (avoidedSpend / maxVal) * chartHeight)
  const creditH = Math.max(4, (maxCreditLiability / maxVal) * chartHeight)
  const adminH = Math.max(4, (adminCost / maxVal) * chartHeight)
  const totalOutflowH = creditH + adminH

  const gridSteps = [0, 0.25, 0.5, 0.75, 1]
  const isPositive = netBenefit >= 0
  const breakEvenLineY = baseY - totalOutflowH

  return (
    <div className="bg-[#FAF7F4] rounded-2xl border border-[#EFE4DB] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#686B78]">
            Avoided Spend vs. Credit + Admin Cost
          </p>
          <p className="text-xs text-[#7A726B]">
            Comparing 100% credit liability stress-test against real variable savings
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-full tabular-nums ${
            isPositive
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-3.5 h-3.5" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5" />
          )}
          Net: {formatINR(netBenefit, { showPlus: true })}
        </span>
      </div>

      <svg
        viewBox="0 0 476 258"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Bar chart comparing Avoided Spend against Credit Liability plus Admin Cost"
      >
        {/* Grid lines & Y-axis labels */}
        {gridSteps.map((step) => {
          const y = baseY - step * chartHeight
          const val = Math.round((maxVal * step) / 100) * 100
          return (
            <g key={step}>
              <line
                x1="56"
                y1={y}
                x2="438"
                y2={y}
                stroke={step === 0 ? '#D8C9BC' : '#EDE3DA'}
                strokeWidth={step === 0 ? '1.5' : '1'}
                strokeDasharray={step === 0 ? undefined : '4 4'}
              />
              <text
                x="48"
                y={y + 4}
                textAnchor="end"
                className="fill-[#8E8277] text-[10px] font-medium"
              >
                ₹{val.toLocaleString('en-IN')}
              </text>
            </g>
          )
        })}

        {/* Avoided Spend Bar */}
        <g>
          <rect
            x="108"
            y={baseY - avoidedH}
            width="92"
            height={avoidedH}
            rx="10"
            fill={isPositive ? '#10B981' : '#EF4444'}
            className="transition-all duration-300"
          />
          <text
            x="154"
            y={baseY - avoidedH - 9}
            textAnchor="middle"
            className={`text-[13px] font-extrabold ${
              isPositive ? 'fill-emerald-800' : 'fill-rose-700'
            }`}
          >
            {formatINR(avoidedSpend)}
          </text>
          <text
            x="154"
            y={baseY + 20}
            textAnchor="middle"
            className="fill-[#1C1C1C] text-[12px] font-bold"
          >
            Avoided Spend
          </text>
          <text
            x="154"
            y={baseY + 34}
            textAnchor="middle"
            className="fill-[#7A726B] text-[10px]"
          >
            (Variable food saved)
          </text>
        </g>

        {/* Stacked Outflow Bar (Credit + Admin) */}
        <g>
          {/* Credit Liability (bottom) */}
          <rect
            x="278"
            y={baseY - creditH}
            width="92"
            height={creditH}
            rx="8"
            fill="#FC8019"
            className="transition-all duration-300"
          />
          {/* Admin Fee (top stack) */}
          <rect
            x="278"
            y={baseY - totalOutflowH}
            width="92"
            height={Math.max(adminH, 6)}
            rx="5"
            fill="#1C1C1C"
            className="transition-all duration-300"
          />
          <text
            x="324"
            y={baseY - totalOutflowH - 9}
            textAnchor="middle"
            className="fill-[#1C1C1C] text-[13px] font-extrabold"
          >
            {formatINR(totalOutflow)}
          </text>
          {creditH > 32 && (
            <text
              x="324"
              y={baseY - creditH / 2 + 4}
              textAnchor="middle"
              className="fill-white text-[10.5px] font-bold"
            >
              {formatINR(maxCreditLiability)}
            </text>
          )}
          <text
            x="324"
            y={baseY + 20}
            textAnchor="middle"
            className="fill-[#1C1C1C] text-[12px] font-bold"
          >
            Credit + Admin
          </text>
          <text
            x="324"
            y={baseY + 34}
            textAnchor="middle"
            className="fill-[#7A726B] text-[10px]"
          >
            (Max liability + ₹{adminCost})
          </text>
        </g>

        {/* Dashed break-even threshold line across Avoided Spend */}
        <line
          x1="92"
          y1={breakEvenLineY}
          x2="388"
          y2={breakEvenLineY}
          stroke="#1C1C1C"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        <text
          x="395"
          y={breakEvenLineY + 3.5}
          className="fill-[#5E544C] text-[10px] font-bold"
        >
          Break-even
        </text>
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-2 pt-3 border-t border-[#ECE1D7] text-[11px] font-medium text-[#5E5F6B]">
        <span className="inline-flex items-center gap-1.5">
          <span className={`w-2.5 h-2.5 rounded-sm ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          Avoided Variable Spend
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#FC8019]" />
          Max Credit Liability
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1C1C1C]" />
          Admin Fee (₹{adminCost})
        </span>
      </div>
    </div>
  )
}

export function ReconciliationEconomics({
  phase,
  confirmedOptOuts,
  fulfillmentMode,
  setFulfillmentMode,
  ledgerRows,
  duplicateAlert,
  onTestDuplicate,
  onDismissDuplicateAlert,
}) {
  const phaseObj = PHASES.find((p) => p.id === phase) || PHASES[0]
  const isLocked = phase !== 'before_cutoff'

  const [simOptOuts, setSimOptOuts] = useState(100)
  const [simFewerPortions, setSimFewerPortions] = useState(70)
  const [simCostPerPortion, setSimCostPerPortion] = useState(24)
  const [simCredit, setSimCredit] = useState(12)
  const [newOrderPct, setNewOrderPct] = useState(70)
  const [statusFilter, setStatusFilter] = useState('All')

  const swiggyEcon = calcSwiggyIncremental({
    newOrderPct,
    fulfillmentMode,
    redemptions: SWIGGY_ECONOMICS_CONFIG.redemptionsBatch,
  })
  const batchCompare = calcSwiggyIncremental({
    newOrderPct,
    fulfillmentMode: 'batch',
    redemptions: SWIGGY_ECONOMICS_CONFIG.redemptionsBatch,
  })
  const individualCompare = calcSwiggyIncremental({
    newOrderPct,
    fulfillmentMode: 'individual',
    redemptions: SWIGGY_ECONOMICS_CONFIG.redemptionsBatch,
  })

  const maxFewerPortions = Math.max(100, simOptOuts)
  const clampedFewerPortions = Math.min(simFewerPortions, maxFewerPortions)

  const econ = calcMessEconomics({
    optOuts: simOptOuts,
    fewerPortions: clampedFewerPortions,
    costPerPortion: simCostPerPortion,
    creditPerStudent: simCredit,
    adminCost: PILOT_CONFIG.adminFeePerBatch,
  })

  const isLoss = econ.netBenefit < 0
  const isBreakEvenZone =
    clampedFewerPortions === econ.breakEvenPortions && econ.netBenefit >= 0

  const handleResetSimulator = () => {
    setSimOptOuts(100)
    setSimFewerPortions(70)
    setSimCostPerPortion(24)
    setSimCredit(12)
  }

  const applyPreset = (portions) => {
    setSimOptOuts(100)
    setSimCostPerPortion(24)
    setSimCredit(12)
    setSimFewerPortions(portions)
  }

  const filterOptions = [
    'All',
    'Matched & Settled',
    'Pending Redemption',
    'Refunded & Credit Restored',
    'Duplicate Blocked',
  ]

  const filteredRows =
    statusFilter === 'All'
      ? ledgerRows
      : ledgerRows.filter((row) => row.status === statusFilter)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6 animate-fade-up">
      {/* === Section 1: Mess Kitchen Unit Economics Simulator === */}
      <section
        id="mess-simulator"
        className="bg-white rounded-2xl border border-[#EFE4DB] p-5 sm:p-6 shadow-[0_8px_28px_rgba(28,28,28,0.05)] scroll-mt-36"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-5 border-b border-[#EFE4DB]">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FFF2E6] border border-[#FFD7B5] px-2.5 py-0.5 rounded-full">
                <SlidersHorizontal className="w-3 h-3" />
                Stress-Test Simulator
              </span>
              <span
                key={phase}
                className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border animate-pop ${
                  isLocked
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {isLocked ? <Lock className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                Cutoff: {PILOT_CONFIG.cutoffTime} ({phaseObj.cutoffStatus})
              </span>
              <span className="text-xs text-[#686B78]">Base case: PDF Brief p.3</span>
            </div>
            <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1C1C]">
              Mess Kitchen Unit Economics Simulator
            </h1>
            <p className="text-xs sm:text-[13px] text-[#686B78] mt-0.5">
              Drag sliders to verify when mess savings cover full credit liability + ₹100 admin reconciliation cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSimOptOuts(confirmedOptOuts)}
              className="text-[11px] font-bold text-[#1C1C1C] bg-[#FAF4EE] hover:bg-[#F2E7DC] border border-[#E5D7CA] px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
            >
              Sync Opt-Outs ({confirmedOptOuts})
            </button>
            <button
              type="button"
              onClick={handleResetSimulator}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FC8019] bg-[#FFF2E6] hover:bg-[#FFE6CF] border border-[#FFD7B5] px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Base Case
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
          {/* Sliders Column */}
          <div className="lg:col-span-6 space-y-5">
            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#686B78] uppercase tracking-wider mr-1">
                Quick Tests:
              </span>
              <button
                type="button"
                onClick={() => applyPreset(50)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  simOptOuts === 100 && clampedFewerPortions === 50 && simCostPerPortion === 24 && simCredit === 12
                    ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                }`}
              >
                50 portions (-₹100 loss)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(55)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  simOptOuts === 100 && clampedFewerPortions === 55 && simCostPerPortion === 24 && simCredit === 12
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
              >
                55 portions (Break-Even)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(70)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  simOptOuts === 100 && clampedFewerPortions === 70 && simCostPerPortion === 24 && simCredit === 12
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                70 portions (+₹380 base)
              </button>
            </div>

            {/* Slider 1: Confirmed Opt-Outs */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="sim-optouts" className="text-xs font-bold text-[#1C1C1C]">
                  Confirmed Opt-Outs
                </label>
                <span className="text-xs font-extrabold text-[#1C1C1C] bg-[#FAF4EE] border border-[#E5D7CA] px-2.5 py-0.5 rounded-full tabular-nums">
                  {simOptOuts} students
                </span>
              </div>
              <input
                id="sim-optouts"
                type="range"
                min={40}
                max={200}
                step={5}
                value={simOptOuts}
                onChange={(e) => {
                  const val = Number(e.target.value)
                  setSimOptOuts(val)
                  if (simFewerPortions > Math.max(100, val)) {
                    setSimFewerPortions(Math.max(100, val))
                  }
                }}
                className="swiggy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #FC8019 ${((simOptOuts - 40) / 160) * 100}%, #EDE3DA ${((simOptOuts - 40) / 160) * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[10px] text-[#8E8277] mt-1">
                <span>40</span>
                <span>100 (default)</span>
                <span>200</span>
              </div>
            </div>

            {/* Slider 2: Fewer Portions Actually Cooked */}
            <div className="bg-[#FFF9F4] rounded-xl border border-[#F5DFCC] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="sim-portions" className="text-xs font-bold text-[#1C1C1C]">
                  Fewer Portions Actually Cooked
                </label>
                <span
                  className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full tabular-nums border ${
                    isLoss
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : isBreakEvenZone
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}
                >
                  {clampedFewerPortions} portions
                </span>
              </div>
              <input
                id="sim-portions"
                type="range"
                min={40}
                max={maxFewerPortions}
                step={1}
                value={clampedFewerPortions}
                onChange={(e) => setSimFewerPortions(Number(e.target.value))}
                className="swiggy-slider w-full"
                style={{
                  background: `linear-gradient(to right, ${
                    isLoss ? '#EF4444' : isBreakEvenZone ? '#F59E0B' : '#10B981'
                  } ${((clampedFewerPortions - 40) / Math.max(1, maxFewerPortions - 40)) * 100}%, #EDE3DA ${
                    ((clampedFewerPortions - 40) / Math.max(1, maxFewerPortions - 40)) * 100
                  }%)`,
                }}
              />
              <div className="flex justify-between text-[10px] text-[#8E8277] mt-1 tabular-nums">
                <span>40</span>
                <span className="font-bold text-[#1C1C1C]">
                  Break-even: {econ.breakEvenPortions}
                </span>
                <span>{maxFewerPortions}</span>
              </div>
            </div>

            {/* Slider 3: Avoidable Kitchen Cost/Portion */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="sim-cost" className="text-xs font-bold text-[#1C1C1C]">
                  Avoidable Kitchen Cost / Portion
                </label>
                <span className="text-xs font-extrabold text-[#1C1C1C] bg-[#FAF4EE] border border-[#E5D7CA] px-2.5 py-0.5 rounded-full tabular-nums">
                  ₹{simCostPerPortion}
                </span>
              </div>
              <input
                id="sim-cost"
                type="range"
                min={10}
                max={50}
                step={1}
                value={simCostPerPortion}
                onChange={(e) => setSimCostPerPortion(Number(e.target.value))}
                className="swiggy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #FC8019 ${((simCostPerPortion - 10) / 40) * 100}%, #EDE3DA ${((simCostPerPortion - 10) / 40) * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[10px] text-[#8E8277] mt-1">
                <span>₹10</span>
                <span>₹24 (default)</span>
                <span>₹50</span>
              </div>
            </div>

            {/* Slider 4: Credit per Student */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="sim-credit" className="text-xs font-bold text-[#1C1C1C]">
                  Credit per Student
                </label>
                <span className="text-xs font-extrabold text-[#FC8019] bg-[#FFF2E6] border border-[#FFD7B5] px-2.5 py-0.5 rounded-full tabular-nums">
                  ₹{simCredit}
                </span>
              </div>
              <input
                id="sim-credit"
                type="range"
                min={5}
                max={30}
                step={1}
                value={simCredit}
                onChange={(e) => setSimCredit(Number(e.target.value))}
                className="swiggy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #FC8019 ${((simCredit - 5) / 25) * 100}%, #EDE3DA ${((simCredit - 5) / 25) * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[10px] text-[#8E8277] mt-1">
                <span>₹5</span>
                <span>₹12 (default)</span>
                <span>₹30</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Outcome Card + Custom SVG Bar Chart */}
          <div className="lg:col-span-6 space-y-4">
            {/* Result Banner */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border-2 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                isLoss
                  ? 'bg-rose-50 border-rose-400'
                  : isBreakEvenZone
                  ? 'bg-amber-50 border-amber-400'
                  : 'bg-emerald-50 border-emerald-400'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isLoss
                        ? 'bg-rose-600 text-white'
                        : isBreakEvenZone
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {isLoss
                      ? 'Loss Alert'
                      : isBreakEvenZone
                      ? 'Break-Even Point'
                      : 'Net Surplus'}
                  </span>
                  <span className="text-[11px] font-semibold text-[#5E5F6B] tabular-nums">
                    Break-even: {econ.breakEvenPortions} portions
                  </span>
                </div>
                <p className="text-xs text-[#4B4D56] mt-1.5 tabular-nums">
                  {formatINR(econ.avoidedSpend)} avoided − {formatINR(econ.maxCreditLiability)} credits − ₹{econ.adminCost} admin
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p
                  className={`font-display font-extrabold text-3xl tabular-nums ${
                    isLoss
                      ? 'text-rose-700'
                      : isBreakEvenZone
                      ? 'text-amber-800'
                      : 'text-emerald-800'
                  }`}
                >
                  {formatINR(econ.netBenefit, { showPlus: true })}
                </p>
                <p className="text-[10.5px] font-semibold text-[#5E5F6B]">
                  {isLoss ? 'Net Mess Loss' : 'Net Benefit to Mess'}
                </p>
              </div>
            </div>

            {/* SVG Bar Chart */}
            <EconomicsBarChart
              avoidedSpend={econ.avoidedSpend}
              maxCreditLiability={econ.maxCreditLiability}
              adminCost={econ.adminCost}
              netBenefit={econ.netBenefit}
            />
          </div>
        </div>

        {/* Swiggy-Side Economics Callout (Brief p.3) */}
        <div className="mt-5 pt-4 border-t border-[#EFE4DB] flex items-start gap-2.5 text-xs text-[#5E5F6B]">
          <Info className="w-4 h-4 text-[#FC8019] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#1C1C1C]">Swiggy Economics Check (tracked separately):</strong> Compare contribution across ordinary + replacement orders vs. baseline — accounting for delivery/collection cost, payment fees, refunds, support, and any ordinary orders displaced by the ₹99 replacement offer.
          </p>
        </div>
      </section>

      {/* === Section 2: Swiggy Incremental Contribution Simulator === */}
      <section
        id="swiggy-simulator"
        className="bg-white rounded-2xl border border-[#EFE4DB] p-5 sm:p-6 shadow-[0_8px_28px_rgba(28,28,28,0.05)] scroll-mt-36"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-5 border-b border-[#EFE4DB]">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019] bg-[#FFF2E6] border border-[#FFD7B5] px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" />
                Platform P&L • Synced w/ Student Checkout
              </span>
              <span className="text-xs text-[#686B78]">Per 100 redemptions (₹99 all-in)</span>
            </div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1C1C]">
              Swiggy Incremental Contribution Simulator
            </h2>
            <p className="text-xs sm:text-[13px] text-[#686B78] mt-0.5">
              Tests whether replacement orders generate positive incremental margin after fulfillment cost and ordinary-order cannibalization.
            </p>
          </div>

          <span
            key={`${fulfillmentMode}-${swiggyEcon.isPositive}`}
            className={`self-start md:self-auto inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full border animate-pop ${
              swiggyEcon.isPositive
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-rose-100 text-rose-700 border-rose-300'
            }`}
          >
            {swiggyEcon.isPositive ? (
              <>
                <TrendingUp className="w-3.5 h-3.5" />
                Positive Contribution
              </>
            ) : (
              <>
                <TrendingDown className="w-3.5 h-3.5" />
                Margin Negative — Use Batch Drop
              </>
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-5">
            {/* Fulfillment Mode Toggle */}
            <div>
              <p className="text-xs font-bold text-[#1C1C1C] mb-2">
                Fulfillment Mode <span className="font-normal text-[#7A726B]">(syncs live to Tab 1 checkout)</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.values(FULFILLMENT_MODES).map((mode) => {
                  const active = fulfillmentMode === mode.id
                  const Icon = mode.id === 'batch' ? Package : Bike
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFulfillmentMode(mode.id)}
                      className={`text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                        active
                          ? mode.id === 'batch'
                            ? 'border-emerald-500 bg-emerald-50/70 shadow-sm'
                            : 'border-rose-400 bg-rose-50/70 shadow-sm'
                          : 'border-[#EFE4DB] bg-[#FAF7F4] hover:border-[#DECABB]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          className={`w-4 h-4 ${
                            active
                              ? mode.id === 'batch'
                                ? 'text-emerald-700'
                                : 'text-rose-700'
                              : 'text-[#686B78]'
                          }`}
                        />
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full tabular-nums ${
                            active
                              ? mode.id === 'batch'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 text-white'
                              : 'bg-white border border-[#E5D7CA] text-[#5E5F6B]'
                          }`}
                        >
                          ₹{mode.deliveryCost}/order
                        </span>
                      </div>
                      <p className="font-display font-bold text-xs text-[#1C1C1C] mt-2 leading-snug">
                        {mode.label}
                      </p>
                      <p className="text-[10.5px] text-[#686B78] mt-0.5">
                        ₹{mode.deliveryCost} delivery cost
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* % Truly New Slider */}
            <div className="bg-[#FFF9F4] rounded-xl border border-[#F5DFCC] p-4">
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="swiggy-new-pct" className="text-xs font-bold text-[#1C1C1C]">
                  % of Orders Truly New to Swiggy
                </label>
                <span className="text-xs font-extrabold text-[#1C1C1C] bg-white border border-[#E8D5C4] px-2.5 py-0.5 rounded-full tabular-nums">
                  {newOrderPct}% new • {100 - newOrderPct}% cannibalized
                </span>
              </div>
              <input
                id="swiggy-new-pct"
                type="range"
                min={0}
                max={100}
                step={5}
                value={newOrderPct}
                onChange={(e) => setNewOrderPct(Number(e.target.value))}
                className="swiggy-slider w-full"
                style={{
                  background: `linear-gradient(to right, ${
                    swiggyEcon.isPositive ? '#10B981' : '#EF4444'
                  } ${newOrderPct}%, #EDE3DA ${newOrderPct}%)`,
                }}
              />
              <div className="flex justify-between text-[10px] text-[#8E8277] mt-1 tabular-nums">
                <span>0% (All shifted)</span>
                <span className="font-bold text-[#1C1C1C]">
                  {swiggyEcon.canBreakEven
                    ? `Break-even: ${swiggyEcon.breakEvenNewPct}% new`
                    : 'Cannot break even at ₹22/order'}
                </span>
                <span>100% (All new)</span>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-[#F0DFCE]">
                {[
                  { pct: 30, label: '30% New (High Cannibalization)' },
                  { pct: 40, label: '40% New (Batch Break-Even)' },
                  { pct: 70, label: '70% New (Default)' },
                ].map((preset) => (
                  <button
                    key={preset.pct}
                    type="button"
                    onClick={() => setNewOrderPct(preset.pct)}
                    className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                      newOrderPct === preset.pct
                        ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                        : 'bg-white text-[#5E5F6B] border-[#E5D7CA] hover:border-[#FC8019]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Side-by-Side Comparison Strip */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Batch Drop (₹8)', data: batchCompare, modeId: 'batch' },
                { label: 'Individual (₹22)', data: individualCompare, modeId: 'individual' },
              ].map((item) => (
                <button
                  key={item.modeId}
                  type="button"
                  onClick={() => setFulfillmentMode(item.modeId)}
                  className={`rounded-xl p-3 border text-left transition-all cursor-pointer ${
                    fulfillmentMode === item.modeId
                      ? 'ring-2 ring-[#FC8019]/30 border-[#FC8019] bg-[#FFF8F2]'
                      : 'border-[#EFE4DB] bg-[#FAF7F4] hover:bg-white'
                  }`}
                >
                  <p className="text-[10.5px] font-bold text-[#686B78]">{item.label}</p>
                  <p
                    className={`font-display font-extrabold text-lg tabular-nums mt-0.5 ${
                      item.data.isPositive ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatINR(item.data.netContribution, { showPlus: true })}
                  </p>
                  <p className="text-[10px] text-[#7A726B] tabular-nums">
                    {item.data.isPositive ? '+' : '-'}₹{Math.abs(item.data.perOrderContribution).toFixed(0)}/order at {newOrderPct}% new
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Live Breakdown Card */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className={`rounded-2xl p-5 border-2 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                swiggyEcon.isPositive
                  ? 'bg-emerald-50 border-emerald-400'
                  : 'bg-rose-50 border-rose-400'
              }`}
            >
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#5E5F6B]">
                  Net Incremental Contribution (100 Redemptions)
                </p>
                <p className="text-xs font-semibold text-[#1C1C1C] mt-1">
                  {swiggyEcon.mode.label} • {swiggyEcon.newOrders} new / {swiggyEcon.cannibalizedOrders} displaced
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p
                  key={swiggyEcon.netContribution}
                  className={`font-display font-extrabold text-3xl tabular-nums animate-pop ${
                    swiggyEcon.isPositive ? 'text-emerald-800' : 'text-rose-700'
                  }`}
                >
                  {formatINR(swiggyEcon.netContribution, { showPlus: true })}
                </p>
                <p className="text-[11px] font-bold text-[#5E5F6B] tabular-nums">
                  {formatINR(swiggyEcon.perOrderContribution, { showPlus: true })} per order
                </p>
              </div>
            </div>

            {/* P&L Line Items */}
            <div className="bg-[#FAF7F4] rounded-2xl border border-[#EFE4DB] p-4 sm:p-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-dashed border-[#E5D7CA]">
                <div>
                  <p className="font-bold text-[#1C1C1C]">Platform Commission (22% of ₹99)</p>
                  <p className="text-[10.5px] text-[#686B78]">100 replacement orders × ₹{SWIGGY_ECONOMICS_CONFIG.commissionPerOrder}</p>
                </div>
                <span className="font-display font-extrabold text-sm text-emerald-700 tabular-nums">
                  {formatINR(swiggyEcon.grossCommission, { showPlus: true })}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-dashed border-[#E5D7CA]">
                <div>
                  <p className="font-bold text-[#1C1C1C]">Payment Gateway & Support Reserve</p>
                  <p className="text-[10.5px] text-[#686B78]">100 orders × ₹{SWIGGY_ECONOMICS_CONFIG.pgAndSupportPerOrder}</p>
                </div>
                <span className="font-display font-extrabold text-sm text-rose-600 tabular-nums">
                  {formatINR(-swiggyEcon.pgAndSupport)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-dashed border-[#E5D7CA]">
                <div>
                  <p className="font-bold text-[#1C1C1C]">Fulfillment Cost ({swiggyEcon.mode.shortLabel})</p>
                  <p className="text-[10.5px] text-[#686B78]">100 orders × ₹{swiggyEcon.mode.deliveryCost}</p>
                </div>
                <span className="font-display font-extrabold text-sm text-rose-600 tabular-nums">
                  {formatINR(-swiggyEcon.deliveryCostTotal)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-bold text-[#1C1C1C]">Displaced Ordinary Order Margin</p>
                  <p className="text-[10.5px] text-[#686B78]">
                    {swiggyEcon.cannibalizedOrders} cannibalized orders × ₹{SWIGGY_ECONOMICS_CONFIG.displacedOrderMargin} foregone margin
                  </p>
                </div>
                <span className="font-display font-extrabold text-sm text-rose-600 tabular-nums">
                  {formatINR(-swiggyEcon.displacedMargin)}
                </span>
              </div>

              <div className="pt-2.5 border-t border-[#DFD1C4] flex items-center justify-between text-[11px] text-[#5E5F6B]">
                <span>Illustrative Swiggy economics check (excluding fixed onboarding setup)</span>
                <span className="font-bold text-[#1C1C1C]">
                  {fulfillmentMode === 'batch' ? 'Batch Drop Active' : 'High-Cost Mode'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Section 3: Two-Sided Reconciliation Ledger === */}
      <section
        id="reconciliation-ledger"
        className="bg-white rounded-2xl border border-[#EFE4DB] overflow-hidden shadow-[0_8px_28px_rgba(28,28,28,0.05)] scroll-mt-36"
      >
        <div className="p-5 sm:p-6 border-b border-[#EFE4DB] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                <Scale className="w-3 h-3" />
                Audit & Guardrails
              </span>
              <span className="text-xs text-[#686B78]">
                Max 1 credit per eligible dinner
              </span>
            </div>
            <h2 className="font-display font-extrabold text-lg text-[#1C1C1C]">
              Two-Sided Reconciliation Ledger
            </h2>
            <p className="text-xs text-[#686B78] mt-0.5">
              Live student transactions from Tab 1 appear automatically at the top of the ledger.
            </p>
          </div>

          <button
            type="button"
            onClick={onTestDuplicate}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-[#1C1C1C] hover:bg-rose-700 text-white font-display font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shadow-sm cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4 text-[#FC8019]" />
            Test Duplicate Claim Guardrail
          </button>
        </div>

        {/* Duplicate Alert Banner */}
        {duplicateAlert && (
          <div className="mx-5 sm:mx-6 mt-4 bg-rose-50 border-2 border-rose-300 rounded-xl p-3.5 flex items-start justify-between gap-3 animate-fade-up">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-rose-800 uppercase tracking-wider">
                  Guardrail Triggered • Claim Rejected
                </p>
                <p className="text-sm font-bold text-rose-950 mt-0.5">
                  Duplicate claim prevented — max 1 credit per eligible dinner.
                </p>
                <p className="text-[11px] text-rose-800/80 mt-0.5">
                  Attempt logged for <strong>{duplicateAlert.studentId}</strong> on {PILOT_CONFIG.dinnerDate} ({duplicateAlert.time}). Roster lock prevented double payout.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onDismissDuplicateAlert}
              className="text-xs font-bold text-rose-700 hover:text-rose-900 px-2 py-1 rounded cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Pills */}
        <div className="px-5 sm:px-6 pt-4 pb-3 flex items-center gap-1.5 flex-wrap">
          {filterOptions.map((opt) => {
            const active = statusFilter === opt
            const count =
              opt === 'All'
                ? ledgerRows.length
                : ledgerRows.filter((r) => r.status === opt).length
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setStatusFilter(opt)}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FC8019] text-white border-[#FC8019]'
                    : 'bg-[#FAF6F2] text-[#5E5F6B] border-[#EAE0D6] hover:bg-white'
                }`}
              >
                {opt} ({count})
              </button>
            )
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF4EE] border-y border-[#EFE4DB] text-[11px] font-bold uppercase tracking-wider text-[#686B78]">
                <th className="py-3 px-5">Student ID</th>
                <th className="py-3 px-4">Dinner Date</th>
                <th className="py-3 px-4">Opt-Out Status</th>
                <th className="py-3 px-4">Swiggy Order ID</th>
                <th className="py-3 px-4 text-right">Credit (₹12)</th>
                <th className="py-3 px-5">Reconciliation Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2E9E1] text-xs">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#7A726B]">
                    No ledger records match the selected status filter.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const style = STATUS_STYLES[row.status] || STATUS_STYLES['Pending Redemption']
                  const StatusIcon = style.icon
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        row.isLive
                          ? 'bg-[#FFF7EE] hover:bg-[#FFF1E2]'
                          : row.status === 'Duplicate Blocked'
                          ? 'bg-rose-50/40 hover:bg-rose-50/70'
                          : 'bg-white hover:bg-[#FCF9F6]'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-semibold text-[#1C1C1C] whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold">{row.studentId}</span>
                          {row.isLive && (
                            <span className="text-[9.5px] font-extrabold uppercase tracking-wider bg-[#FC8019] text-white px-1.5 py-0.5 rounded">
                              LIVE
                            </span>
                          )}
                        </div>
                        {row.note && (
                          <p className="text-[10.5px] font-normal text-[#7A726B] mt-0.5">
                            {row.note}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#4E463F] whitespace-nowrap">
                        {row.dinnerDate}
                      </td>
                      <td className="py-3.5 px-4 text-[#4E463F] whitespace-nowrap">
                        {row.optOutStatus}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`font-mono text-[11.5px] font-bold px-2 py-0.5 rounded ${
                            row.orderId === 'BLOCKED'
                              ? 'bg-rose-100 text-rose-700'
                              : row.orderId === '—'
                              ? 'text-[#9A8E83]'
                              : 'bg-[#F4ECE5] text-[#1C1C1C]'
                          }`}
                        >
                          {row.orderId}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-display font-bold tabular-nums whitespace-nowrap">
                        {row.credit > 0 ? (
                          <span className="text-[#1C1C1C]">₹{row.credit}</span>
                        ) : (
                          <span className="text-rose-600">₹0</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${style.bg}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Ledger Footer Summary */}
        <div className="bg-[#FAF6F2] border-t border-[#EFE4DB] px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#686B78]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Two-sided match enforced between Hostel A Mess Roster & Swiggy Order Engine
          </span>
          <span className="font-semibold text-[#1C1C1C] tabular-nums">
            Showing {filteredRows.length} of {ledgerRows.length} audit entries
          </span>
        </div>
      </section>
    </div>
  )
}
