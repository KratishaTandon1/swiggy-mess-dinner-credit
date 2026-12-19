export const PILOT_CONFIG = {
  hostelName: 'Hostel A',
  serviceLabel: "Tonight's Prepaid Dinner",
  partnerName: 'Campus Kitchen Co.',
  dinnerDate: '19 Dec 2026',
  serviceHours: '7:30 PM – 9:30 PM',
  cutoffTime: '4:30 PM',
  collectionPoint: 'Hostel A Main Gate — 8:15 PM Batch Drop',
  baselineDiners: 400,
  baseOptOuts: 99,
  defaultSafetyBuffer: 30,
  avoidableCostPerPortion: 24,
  creditAmount: 12,
  adminFeePerBatch: 100,
  studentId: 'STU-A304',
  studentName: 'Aarav Mehta',
  studentRoom: 'Room 304, Block A',
}

export const PHASES = [
  {
    id: 'before_cutoff',
    label: 'Before Cutoff',
    detail: '3:45 PM — 45m left',
    shortLabel: '3:45 PM • 45m left',
    clock: '3:45 PM',
    cutoffStatus: 'Live',
    cutoffNote: 'Opt-outs editable until 4:30 PM',
  },
  {
    id: 'cutoff_locked',
    label: 'Cutoff Reached',
    detail: '4:30 PM — Locked',
    shortLabel: '4:30 PM • Locked',
    clock: '4:30 PM',
    cutoffStatus: 'Locked',
    cutoffNote: 'Headcount sent to kitchen • Credits unlocked',
  },
  {
    id: 'dinner_service',
    label: 'Dinner Service',
    detail: '8:00 PM',
    shortLabel: '8:00 PM • Service',
    clock: '8:00 PM',
    cutoffStatus: 'Locked',
    cutoffNote: 'Dinner service & hostel-gate handoff live',
  },
]

export const TONIGHT_MESS_MENU = {
  title: 'North Indian Veg Thali',
  servedAt: 'Hostel A Dining Hall • 7:30 PM',
  items: [
    { name: 'Dal Tadka', tag: 'Yellow Lentil' },
    { name: 'Jeera Rice', tag: 'Steamed Basmati' },
    { name: 'Paneer Butter Masala', tag: 'Chef Special' },
    { name: '4 Tawa Rotis', tag: 'Whole Wheat' },
  ],
}

export const REPLACEMENT_MEALS = [
  {
    id: 'rajma',
    name: 'Homestyle Rajma Chawal Bowl',
    partner: 'Campus Kitchen Co.',
    allInPrice: 99,
    description: 'Slow-cooked Jammu rajma over fragrant basmati rice with mint chutney & pickled onions.',
    prepTime: '18–22 min',
    rating: '4.6',
    tag: 'Bestseller • All-in',
    calories: '540 kcal',
  },
  {
    id: 'kathi',
    name: 'Paneer Kathi Roll + Drink',
    partner: 'Campus Kitchen Co.',
    allInPrice: 99,
    description: 'Smoky tandoori paneer tikka wrapped in flaky paratha with spiced onions & chilled nimbu soda.',
    prepTime: '15–20 min',
    rating: '4.5',
    tag: 'Hostel Favorite • All-in',
    calories: '590 kcal',
  },
]

export const INITIAL_LEDGER_ROWS = [
  {
    id: 'row-101',
    studentId: 'STU-A118',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Locked at 4:30 PM',
    orderId: 'SWG-DC-8814',
    credit: 12,
    status: 'Matched & Settled',
    isLive: false,
    note: 'Rajma Chawal Bowl • Gate handoff verified',
  },
  {
    id: 'row-102',
    studentId: 'STU-A205',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Locked at 4:30 PM',
    orderId: 'SWG-DC-8819',
    credit: 12,
    status: 'Matched & Settled',
    isLive: false,
    note: 'Paneer Kathi Roll + Drink • Settled in batch #1',
  },
  {
    id: 'row-103',
    studentId: 'STU-A412',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Locked at 4:30 PM',
    orderId: '—',
    credit: 12,
    status: 'Pending Redemption',
    isLive: false,
    note: 'Credit unlocked • Expires 9:30 PM tonight',
  },
  {
    id: 'row-104',
    studentId: 'STU-A089',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Locked at 4:30 PM',
    orderId: 'SWG-DC-8827',
    credit: 12,
    status: 'Refunded & Credit Restored',
    isLive: false,
    note: 'Kitchen out of stock • ₹87 refunded + ₹12 restored',
  },
  {
    id: 'row-105',
    studentId: 'STU-A271',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Locked at 4:30 PM',
    orderId: 'SWG-DC-8833',
    credit: 12,
    status: 'Matched & Settled',
    isLive: false,
    note: 'Rajma Chawal Bowl • Gate handoff verified',
  },
  {
    id: 'row-106',
    studentId: 'STU-A156',
    dinnerDate: '19 Dec 2026',
    optOutStatus: 'Duplicate Attempt',
    orderId: 'BLOCKED',
    credit: 0,
    status: 'Duplicate Blocked',
    isLive: false,
    note: 'Second claim attempt rejected by hostel roster check',
  },
]

export const TOUR_STEPS = [
  {
    id: 1,
    tab: 'student',
    title: 'Release Dinner & see live sync',
    targetTabLabel: 'Tab 1 • Student App',
    instruction:
      'Click "Release Dinner for ₹12 Swiggy Credit" inside the phone frame and watch live opt-outs jump from 99 → 100 (try "Undo Opt-Out" too).',
    tip: 'Notice existing hostel rebate policies stay unchanged.',
  },
  {
    id: 2,
    tab: 'kitchen',
    title: 'Check Kitchen 30-portion safety buffer & ₹380 savings',
    targetTabLabel: 'Tab 2 • Mess Kitchen Dashboard',
    instruction:
      'Confirm the kitchen sees 100 opt-outs, recommends 330 portions (keeping a 30-portion safety buffer), and nets +₹380 after funding 100% credit liability.',
    tip: 'Break-even is 55 fewer portions per 100 opt-outs.',
  },
  {
    id: 3,
    tab: 'student',
    title: 'Fast-forward to 4:30 PM cutoff, pay ₹87 & test Fallback',
    targetTabLabel: 'Tab 1 • Student App',
    instruction:
      'Click "Fast-Forward to 4:30 PM Cutoff" (watch the top simulator bar lock across all tabs), verify Batch Drop ₹0 extra fee, pay ₹87, then click "Simulate Restaurant Unable to Fulfill".',
    tip: '₹87 is refunded + ₹12 credit restored automatically.',
  },
  {
    id: 4,
    tab: 'reconciliation',
    scrollTarget: 'reconciliation-ledger',
    title: 'Test Duplicate Claim Guardrail',
    targetTabLabel: 'Tab 3 • Reconciliation Ledger',
    instruction:
      'Find STU-A304 marked LIVE at the top of the ledger, then click "Test Duplicate Claim Guardrail" to trigger the max-1-credit-per-dinner block alert.',
    tip: 'A Duplicate Blocked audit row is appended immediately.',
  },
  {
    id: 5,
    tab: 'reconciliation',
    scrollTarget: 'mess-simulator',
    title: 'Stress-test Mess Break-Even & Swiggy Cannibalization',
    targetTabLabel: 'Tab 3 • Unit Economics',
    instruction:
      'Test 50 vs. 55 vs. 70 portions on the Mess simulator, then scroll to the Swiggy Incremental Simulator to toggle Batch Drop (₹8) vs. Individual Delivery (₹22).',
    tip: 'Batch Drop stays profitable even at 40% new orders!',
  },
]

export function formatINR(value, { showPlus = false } = {}) {
  const abs = Math.abs(Math.round(value)).toLocaleString('en-IN')
  if (value < 0) return `-₹${abs}`
  if (value > 0 && showPlus) return `+₹${abs}`
  return `₹${abs}`
}

export const FULFILLMENT_MODES = {
  batch: {
    id: 'batch',
    label: 'Hostel-Gate Batch Collection',
    shortLabel: 'Batch Drop',
    deliveryCost: 8,
    studentLabel: 'Hostel A Main Gate — 8:15 PM Batch Drop',
    studentFeeText: '₹0 extra fee',
    studentSubtext: 'Shared campus drop keeps unit economics positive',
  },
  individual: {
    id: 'individual',
    label: 'Individual Delivery',
    shortLabel: 'Individual',
    deliveryCost: 22,
    studentLabel: 'Hostel A Individual Delivery — Gate / Doorstep',
    studentFeeText: '₹0 extra fee',
    studentSubtext: 'Single-order drop (₹22 cost — lowers Swiggy margin)',
  },
}

export const SWIGGY_ECONOMICS_CONFIG = {
  redemptionsBatch: 100,
  commissionPerOrder: 22, // ~22% on ₹99 all-in campus partner meal
  pgAndSupportPerOrder: 2, // payment gateway + exception support reserve
  displacedOrderMargin: 20, // foregone margin per cannibalized ordinary order
}

export function calcSwiggyIncremental({
  newOrderPct,
  fulfillmentMode = 'batch',
  redemptions = SWIGGY_ECONOMICS_CONFIG.redemptionsBatch,
}) {
  const mode = FULFILLMENT_MODES[fulfillmentMode] || FULFILLMENT_MODES.batch
  const newOrders = Math.round((redemptions * newOrderPct) / 100)
  const cannibalizedOrders = redemptions - newOrders

  const grossCommission = redemptions * SWIGGY_ECONOMICS_CONFIG.commissionPerOrder
  const pgAndSupport = redemptions * SWIGGY_ECONOMICS_CONFIG.pgAndSupportPerOrder
  const deliveryCostTotal = redemptions * mode.deliveryCost
  const displacedMargin = cannibalizedOrders * SWIGGY_ECONOMICS_CONFIG.displacedOrderMargin

  const netContribution =
    grossCommission - pgAndSupport - deliveryCostTotal - displacedMargin
  const perOrderContribution = netContribution / redemptions

  // Minimum % of truly new orders required to break even under current fulfillment mode
  const maxDisplaced =
    (grossCommission - pgAndSupport - deliveryCostTotal) /
    SWIGGY_ECONOMICS_CONFIG.displacedOrderMargin
  const canBreakEven = maxDisplaced >= 0
  const breakEvenNewPct = canBreakEven
    ? Math.min(100, Math.max(0, Math.ceil(((redemptions - maxDisplaced) / redemptions) * 100)))
    : null

  return {
    mode,
    redemptions,
    newOrders,
    cannibalizedOrders,
    grossCommission,
    pgAndSupport,
    deliveryCostTotal,
    displacedMargin,
    netContribution,
    perOrderContribution,
    breakEvenNewPct,
    canBreakEven,
    isPositive: netContribution >= 0,
  }
}

export function calcMessEconomics({
  optOuts,
  fewerPortions,
  costPerPortion,
  creditPerStudent,
  adminCost = PILOT_CONFIG.adminFeePerBatch,
}) {
  const avoidedSpend = fewerPortions * costPerPortion
  const maxCreditLiability = optOuts * creditPerStudent
  const totalOutflow = maxCreditLiability + adminCost
  const netBenefit = avoidedSpend - totalOutflow
  const breakEvenPortions =
    costPerPortion > 0 ? Math.ceil(totalOutflow / costPerPortion) : 0
  const breakEvenPer100 =
    costPerPortion > 0
      ? Math.ceil((100 * creditPerStudent + adminCost) / costPerPortion)
      : 0

  return {
    avoidedSpend,
    maxCreditLiability,
    adminCost,
    totalOutflow,
    netBenefit,
    breakEvenPortions,
    breakEvenPer100,
  }
}
