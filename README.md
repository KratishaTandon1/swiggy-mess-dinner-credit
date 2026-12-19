# Swiggy × Campus Mess — Dinner Credit Pilot

An interactive product prototype built for the **Swiggy Food for Thought 2.0** challenge.

**Mess Dinner Credit** lets hostel students trade a prepaid mess dinner they know they will miss for a single-use, same-evening Swiggy replacement meal credit—tied directly to the mess kitchen's prep cutoff so the kitchen can cook fewer portions and fund the credit from avoided variable ingredient costs.

> **Live Prototype:** https://swiggy-mess-dinner-credit.vercel.app/

---

## What's Inside the Prototype

All three views share live synced state, plus a **Demo State Simulator** bar (`Before Cutoff` → `Cutoff Reached` → `Dinner Service`) and a floating **60s Judge Tour** walkthrough.

### 1. Student App (Mobile View)
* View tonight's prepaid mess menu alongside the kitchen prep cutoff (`4:30 PM`).
* **Release Dinner** for a ₹12 Swiggy credit (undoable anytime before cutoff; existing hostel rebate policies remain unchanged).
* **Fast-Forward to Cutoff** to lock eligibility, unlock the single-use credit, and check out an approved ₹99 all-in replacement meal for **₹87** via Hostel-Gate Batch Drop.
* **Fulfillment Fallback:** Simulate a restaurant unable to fulfill to verify instant ₹87 refund + ₹12 credit restoration.

### 2. Mess Kitchen Manager Dashboard
* Live opt-out counter synced in real time with the Student App (`400` baseline diners → `100` opt-outs).
* **Prep & Safety Buffer Control:** Adjusts recommended cooking volume to `330` portions (`70` held back + `30`-portion stockout safety buffer).
* **Live Mess Savings Card:** Tracks avoidable variable spend (`₹24/portion × 70 = ₹1,680`) against max credit liability (`-₹1,200`) and admin cost (`-₹100`) for a **+₹380 net benefit**.

### 3. Reconciliation & Unit Economics
* **Mess Unit Economics Simulator:** Interactive sliders and one-click presets (`50 portions / -₹100 loss`, `55 portions / Break-Even`, `70 portions / +₹380 base`) with a live SVG bar chart.
* **Swiggy Incremental Contribution Simulator:** Stress-test truly new vs. cannibalized orders and toggle between **Hostel-Gate Batch Collection** and **Individual Delivery**.
* **Two-Sided Reconciliation Ledger:** Matches each released dinner to at most one redeemed order, with a **Duplicate Claim Guardrail** test.

---

## Tech Stack
* React + Vite
* Tailwind CSS
* Custom lightweight SVG charts (zero backend required for instant judge walkthroughs)

## Run Locally

```bash
npm install
npm run dev
