"use client"

import { useState } from "react"

const MONTH_OPTIONS = [3, 4, 6, 8, 9, 12]

function fmt(n) { return "$" + Math.round(n).toLocaleString("en-US") }

function getStatus(pct) {
  if (pct >= 100) return { key: "funded",  title: "Fully funded",       msg: "Your emergency fund meets your target. Focus on keeping it topped up and consider moving excess to longer-term savings or investments." }
  if (pct >= 75)  return { key: "close",   title: "Almost there",       msg: "You're within striking distance of your goal. A few more months of consistent saving will get you fully funded." }
  if (pct >= 25)  return { key: "partial", title: "Partially funded",   msg: "You have a meaningful start. Keep building — even a partial fund significantly reduces the financial impact of an unexpected expense." }
  return               { key: "start",   title: "Just getting started", msg: "Every dollar you add matters. An emergency fund is the foundation of financial stability — prioritize this before other savings goals." }
}

function getProgressColor(pct) {
  if (pct >= 100) return "#166534"
  if (pct >= 75)  return "#0369a1"
  if (pct >= 25)  return "#b45309"
  return "#b91c1c"
}

export default function EmergencyFundCalculator() {
  const [housing,     setHousing]     = useState("1500")
  const [food,        setFood]        = useState("600")
  const [transport,   setTransport]   = useState("400")
  const [utilities,   setUtilities]   = useState("200")
  const [insurance,   setInsurance]   = useState("300")
  const [other,       setOther]       = useState("200")
  const [targetMonths, setTargetMonths] = useState(6)
  const [currentSavings, setCurrentSavings] = useState("0")
  const [monthlySaving,  setMonthlySaving]  = useState("")
  const [hysaRate,       setHysaRate]       = useState("4.5")

  const monthly = [housing, food, transport, utilities, insurance, other]
    .reduce((sum, v) => sum + (parseFloat(v) || 0), 0)

  const target  = monthly * targetMonths
  const current = parseFloat(currentSavings) || 0
  const gap     = Math.max(target - current, 0)
  const pct     = target > 0 ? Math.min((current / target) * 100, 100) : 0
  const status  = target > 0 ? getStatus(pct) : null

  const ms = parseFloat(monthlySaving) || 0
  const monthsToGoal = ms > 0 ? Math.ceil(gap / ms) : null

  const hysaMonthlyRate = (parseFloat(hysaRate) || 0) / 100 / 12
  const hysaGrowth = ms > 0 && monthsToGoal
    ? current * Math.pow(1 + hysaMonthlyRate, monthsToGoal) +
      ms * ((Math.pow(1 + hysaMonthlyRate, monthsToGoal) - 1) / (hysaMonthlyRate || 1)) - current - ms * monthsToGoal
    : 0

  const scenarios = [100, 200, 500].map(amt => ({
    amt,
    months: gap > 0 ? Math.ceil(gap / amt) : 0,
  }))

  return (
    <div className="ef-card">
      <p className="ef-section-title" style={{ marginBottom: ".5rem" }}>Monthly essential expenses</p>
      <p style={{ fontSize: "12px", color: "#888", marginBottom: "1.25rem", lineHeight: 1.5 }}>
        Enter only essential costs — the expenses that must be paid regardless of circumstances.
      </p>

      <div className="ef-field-row">
        <div>
          <label className="ef-field-label" htmlFor="housing">Housing</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="housing" className="ef-input" type="number" min="0" placeholder="1500"
              value={housing} onChange={e => setHousing(e.target.value)} />
          </div>
          <p className="ef-field-hint">Rent or mortgage payment</p>
        </div>
        <div>
          <label className="ef-field-label" htmlFor="food">Food</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="food" className="ef-input" type="number" min="0" placeholder="600"
              value={food} onChange={e => setFood(e.target.value)} />
          </div>
          <p className="ef-field-hint">Groceries only — not dining out</p>
        </div>
      </div>

      <div className="ef-field-row">
        <div>
          <label className="ef-field-label" htmlFor="transport">Transportation</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="transport" className="ef-input" type="number" min="0" placeholder="400"
              value={transport} onChange={e => setTransport(e.target.value)} />
          </div>
          <p className="ef-field-hint">Car payment, insurance, fuel, or transit</p>
        </div>
        <div>
          <label className="ef-field-label" htmlFor="utilities">Utilities</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="utilities" className="ef-input" type="number" min="0" placeholder="200"
              value={utilities} onChange={e => setUtilities(e.target.value)} />
          </div>
          <p className="ef-field-hint">Electric, gas, water, internet, phone</p>
        </div>
      </div>

      <div className="ef-field-row">
        <div>
          <label className="ef-field-label" htmlFor="insurance">Insurance &amp; medical</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="insurance" className="ef-input" type="number" min="0" placeholder="300"
              value={insurance} onChange={e => setInsurance(e.target.value)} />
          </div>
          <p className="ef-field-hint">Health, life, renters/homeowners insurance</p>
        </div>
        <div>
          <label className="ef-field-label" htmlFor="other">Other essentials</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="other" className="ef-input" type="number" min="0" placeholder="200"
              value={other} onChange={e => setOther(e.target.value)} />
          </div>
          <p className="ef-field-hint">Minimum debt payments, prescriptions, childcare</p>
        </div>
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <span className="ef-months-label">Target coverage — how many months?</span>
        <div className="ef-months-row">
          {MONTH_OPTIONS.map(m => (
            <button key={m} className={"ef-months-tab" + (targetMonths === m ? " on" : "")}
              onClick={() => setTargetMonths(m)}>
              {m} months
            </button>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "#888", lineHeight: 1.5 }}>
          3–4 months for stable dual-income households · 6 months is the standard recommendation · 9–12 months for freelancers, single income, or variable pay
        </p>
      </div>

      <div className="ef-field-row" style={{ marginBottom: "1.5rem" }}>
        <div>
          <label className="ef-field-label" htmlFor="current">Current emergency savings</label>
          <div className="ef-input-wrap">
            <span className="ef-prefix">$</span>
            <input id="current" className="ef-input" type="number" min="0" placeholder="0"
              value={currentSavings} onChange={e => setCurrentSavings(e.target.value)} />
          </div>
          <p className="ef-field-hint">What you have set aside today</p>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: ".4rem" }}>
          {monthly > 0 && (
            <p style={{ fontSize: "12px", color: "#888", lineHeight: 1.6 }}>
              Your total monthly essentials: <strong style={{ color: "#1a1a1a", fontWeight: 500 }}>{fmt(monthly)}</strong>
            </p>
          )}
        </div>
      </div>

      {target > 0 && (
        <>
          <div className="ef-result-hero">
            <p className="ef-result-eyebrow">Emergency fund target</p>
            <p className="ef-result-val">{fmt(target)}</p>
            <p className="ef-result-sub">
              {fmt(monthly)}/month × {targetMonths} months
              {gap > 0 ? " · " + fmt(gap) + " still needed" : " · fully funded"}
            </p>
          </div>

          <div className="ef-result-grid">
            <div className="ef-result-cell">
              <p className="ef-result-cell-label">Monthly essentials</p>
              <p className="ef-result-cell-val blue">{fmt(monthly)}</p>
            </div>
            <div className="ef-result-cell">
              <p className="ef-result-cell-label">Currently saved</p>
              <p className={"ef-result-cell-val " + (pct >= 100 ? "green" : pct >= 50 ? "blue" : "amber")}>{fmt(current)}</p>
            </div>
            <div className="ef-result-cell">
              <p className="ef-result-cell-label">Gap remaining</p>
              <p className={"ef-result-cell-val " + (gap === 0 ? "green" : "red")}>{gap === 0 ? "None" : fmt(gap)}</p>
            </div>
          </div>

          {status && (
            <div className={"ef-status " + status.key}>
              <p className="ef-status-title">{status.title}</p>
              <p className="ef-status-body">{status.msg}</p>
            </div>
          )}

          <div className="ef-progress-section">
            <div className="ef-progress-label">
              <span>Progress toward goal</span>
              <span>{pct.toFixed(0)}% funded</span>
            </div>
            <div className="ef-progress-track">
              <div className="ef-progress-fill" style={{ width: pct + "%", background: getProgressColor(pct) }} />
            </div>
            <p className="ef-progress-legend">{fmt(current)} saved of {fmt(target)} target</p>
          </div>

          {gap > 0 && (
            <div className="ef-savings-plan">
              <p className="ef-savings-plan-title">How fast can you get there?</p>
              <div className="ef-savings-grid">
                {scenarios.map((s, i) => (
                  <div className="ef-savings-cell" key={i}>
                    <p className="ef-savings-cell-label">{fmt(s.amt)}/month</p>
                    <p className="ef-savings-cell-val">
                      {s.months < 12 ? s.months + " mo" : Math.floor(s.months / 12) + "y " + (s.months % 12) + "m"}
                    </p>
                  </div>
                ))}
              </div>
              <div className="ef-savings-input-row" style={{ marginTop: ".75rem" }}>
                <span className="ef-savings-input-label">I can save</span>
                <span style={{ fontSize: ".9rem", color: "#aaa" }}>$</span>
                <input className="ef-savings-input" type="number" min="0" placeholder="250"
                  value={monthlySaving} onChange={e => setMonthlySaving(e.target.value)} />
                <span className="ef-savings-input-label">/month</span>
              </div>
              {monthsToGoal && (
                <p className="ef-savings-result">
                  At {fmt(ms)}/month you'll reach your goal in{" "}
                  <strong style={{ fontWeight: 500 }}>
                    {monthsToGoal < 12 ? monthsToGoal + " months" : Math.floor(monthsToGoal / 12) + " years and " + (monthsToGoal % 12) + " months"}
                  </strong>
                  {hysaGrowth > 1 ? " — earning an estimated " + fmt(hysaGrowth) + " in HYSA interest along the way." : "."}
                </p>
              )}
            </div>
          )}

          <div className="ef-hysa-note">
            Keep your emergency fund in a <span>high-yield savings account</span> — not a checking account. At current HYSA rates around <span>4–5% APY</span>, a fully funded {targetMonths}-month emergency fund of <span>{fmt(target)}</span> earns roughly <span>{fmt(target * 0.045)}/year</span> in interest while remaining fully liquid.
          </div>
        </>
      )}
    </div>
  )
}