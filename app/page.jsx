import EmergencyFundCalculator from "./EmergencyFundCalculator"
import { RELATED_LINKS as RELATED } from "./lib/links"

const staticCss = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #faf8f4; font-family: 'DM Mono', monospace; color: #1a1a1a; }
  .ef-wrap { max-width: 780px; margin: 0 auto; padding: 2rem 1.5rem; }
  .ef-header { border-bottom: 2px solid #1a1a1a; padding-bottom: 1.5rem; margin-bottom: 2rem; }
  .ef-eyebrow { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #888; margin-bottom: .5rem; }
  .ef-title { font-family: 'DM Serif Display', serif; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; }
  .ef-title em { font-style: italic; color: #0369a1; }
  .ef-card { background: #fff; border: 1px solid #e0dbd3; border-radius: 4px; padding: 1.5rem; margin-bottom: 1.5rem; }
  .ef-section-title { font-family: 'DM Serif Display', serif; font-size: 1.2rem; margin-bottom: 1rem; color: #1a1a1a; }
  .ef-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
  .ef-field-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
  .ef-field-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; display: block; margin-bottom: .4rem; }
  .ef-field-hint { font-size: 12px; color: #888; margin-top: .3rem; line-height: 1.5; }
  .ef-input-wrap { position: relative; }
  .ef-prefix { position: absolute; left: 0; top: .4rem; font-size: 1rem; color: #aaa; }
  .ef-suffix { position: absolute; right: 0; top: .4rem; font-size: 1rem; color: #aaa; }
  .ef-input { width: 100%; border: none; border-bottom: 1.5px solid #e0dbd3; background: transparent; font-family: 'DM Mono', monospace; font-size: 1.1rem; color: #1a1a1a; padding: .4rem 1.2rem .4rem 1.2rem; outline: none; transition: border-color .2s; }
  .ef-input.no-prefix { padding-left: 0; }
  .ef-input:focus { border-color: #0369a1; }
  .ef-months-row { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
  .ef-months-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; display: block; margin-bottom: .5rem; }
  .ef-months-tab { padding: .45rem .9rem; border: 1px solid #e0dbd3; border-radius: 2px; font-family: 'DM Mono', monospace; font-size: 12px; color: #555; cursor: pointer; background: none; transition: all .15s; }
  .ef-months-tab.on { border-color: #0369a1; background: #eff6ff; color: #0369a1; }
  .ef-result-hero { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 4px; padding: 1.5rem; margin-bottom: 1.5rem; text-align: center; }
  .ef-result-eyebrow { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #1e40af; margin-bottom: .3rem; }
  .ef-result-val { font-family: 'DM Serif Display', serif; font-size: 3.5rem; color: #1e40af; line-height: 1; }
  .ef-result-sub { font-size: 12px; color: #1e40af; margin-top: .5rem; line-height: 1.6; opacity: .75; }
  .ef-result-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; background: #e0dbd3; border: 1px solid #e0dbd3; border-radius: 2px; overflow: hidden; margin-bottom: 1.5rem; }
  .ef-result-cell { background: #fff; padding: 1rem 1.1rem; }
  .ef-result-cell-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .3rem; }
  .ef-result-cell-val { font-family: 'DM Serif Display', serif; font-size: 1.3rem; color: #1a1a1a; }
  .ef-result-cell-val.blue { color: #0369a1; }
  .ef-result-cell-val.green { color: #166534; }
  .ef-result-cell-val.amber { color: #b45309; }
  .ef-result-cell-val.red { color: #b91c1c; }
  .ef-status { border-radius: 4px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; border-left: 3px solid; }
  .ef-status.funded   { background: #f0fdf4; border-color: #166534; }
  .ef-status.close    { background: #fefce8; border-color: #b45309; }
  .ef-status.partial  { background: #fff7ed; border-color: #c2410c; }
  .ef-status.start    { background: #fff1f2; border-color: #b91c1c; }
  .ef-status-title { font-family: 'DM Serif Display', serif; font-size: 1rem; margin-bottom: .25rem; }
  .ef-status.funded  .ef-status-title { color: #166534; }
  .ef-status.close   .ef-status-title { color: #b45309; }
  .ef-status.partial .ef-status-title { color: #c2410c; }
  .ef-status.start   .ef-status-title { color: #b91c1c; }
  .ef-status-body { font-size: 12px; color: #555; line-height: 1.6; }
  .ef-progress-section { margin-bottom: 1.5rem; }
  .ef-progress-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .5rem; display: flex; justify-content: space-between; }
  .ef-progress-track { height: 10px; background: #e0dbd3; border-radius: 5px; overflow: hidden; margin-bottom: .4rem; }
  .ef-progress-fill { height: 100%; border-radius: 5px; transition: width .6s, background .4s; }
  .ef-progress-legend { font-size: 11px; color: #888; }
  .ef-savings-plan { border: 1.5px dashed #bfdbfe; border-radius: 4px; padding: 1.25rem; margin-bottom: 1rem; }
  .ef-savings-plan-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #0369a1; margin-bottom: .75rem; }
  .ef-savings-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; background: #e0dbd3; border: 1px solid #e0dbd3; border-radius: 2px; overflow: hidden; margin-bottom: .75rem; }
  .ef-savings-cell { background: #fff; padding: .85rem 1rem; text-align: center; }
  .ef-savings-cell-label { font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: #aaa; margin-bottom: .25rem; }
  .ef-savings-cell-val { font-family: 'DM Serif Display', serif; font-size: 1.2rem; color: #0369a1; }
  .ef-savings-input-row { display: flex; align-items: center; gap: .75rem; }
  .ef-savings-input-label { font-size: 12px; color: #555; white-space: nowrap; }
  .ef-savings-input { flex: 1; border: none; border-bottom: 1.5px solid #bfdbfe; background: transparent; font-family: 'DM Mono', monospace; font-size: 1rem; color: #1a1a1a; padding: .3rem 0 .3rem 1rem; outline: none; transition: border-color .2s; }
  .ef-savings-input:focus { border-color: #0369a1; }
  .ef-savings-result { font-size: 12px; color: #0369a1; margin-top: .6rem; min-height: 1.2em; line-height: 1.6; }
  .ef-hysa-note { font-size: 12px; color: #555; padding: .9rem 1rem; background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 3px; line-height: 1.6; }
  .ef-hysa-note span { color: #0369a1; font-weight: 500; }
  .ef-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .ef-info-item { padding: .75rem; border-left: 2px solid #bfdbfe; }
  .ef-info-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .ef-info-body { font-size: 12px; color: #888; line-height: 1.5; }
  .ef-prose p { font-size: 13px; color: #444; line-height: 1.7; margin-bottom: .75rem; }
  .ef-prose p:last-child { margin-bottom: 0; }
  .ef-prose ul { font-size: 13px; color: #444; line-height: 1.8; padding-left: 1.2rem; margin-bottom: .75rem; }
  .ef-prose ul li { margin-bottom: .3rem; }
  .ef-faq-item { border-bottom: 1px solid #e0dbd3; padding: 1rem 0; }
  .ef-faq-item:last-child { border-bottom: none; padding-bottom: 0; }
  .ef-faq-q { font-size: 13px; font-weight: 500; color: #1a1a1a; margin-bottom: .4rem; }
  .ef-faq-a { font-size: 13px; color: #555; line-height: 1.7; }
  .ef-tip-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .ef-tip-num { font-family: 'DM Serif Display', serif; font-size: 2rem; color: #bfdbfe; line-height: 1; margin-bottom: .4rem; }
  .ef-tip-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .ef-tip-body { font-size: 12px; color: #888; line-height: 1.5; }
  .sub-nav { font-size: 12px; margin-bottom: 1.5rem; }
  .sub-nav a { color: #0369a1; text-decoration: none; }
  .sub-nav a:hover { text-decoration: underline; }
  .ef-related-links { display: flex; flex-wrap: wrap; gap: .5rem; }
  .ef-related-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .75rem; }
  .ef-related-link { font-size: 12px; padding: .35rem .75rem; border: 1px solid #e0dbd3; border-radius: 2px; color: #555; text-decoration: none; transition: all .15s; display: inline-block; }
  .ef-related-link:hover { border-color: #1a1a1a; color: #1a1a1a; }
  .ef-disclaimer { font-size: 11px; color: #888; line-height: 1.6; border-top: 1px solid #e0dbd3; padding-top: 1rem; margin-top: 1rem; }
  .ef-footer-links { display: flex; gap: 1rem; font-size: 11px; margin-top: .75rem; }
  .ef-footer-links a { color: #888; text-decoration: underline; }
  @media (max-width: 600px) {
    .ef-field-row, .ef-field-row-3 { grid-template-columns: 1fr; }
    .ef-result-grid, .ef-savings-grid { grid-template-columns: 1fr; }
    .ef-info-grid, .ef-tip-grid { grid-template-columns: 1fr; }
  }
`

const FAQ = [
  {
    q: "How much should I have in my emergency fund?",
    a: "The standard recommendation is 3–6 months of essential expenses. For most people, 6 months is the right balance between security and practicality. However, your situation matters: freelancers, single-income households, or people with variable pay should aim for 9–12 months. Dual-income stable households with job security may be comfortable with 3–4 months. Use the calculator above to find your specific number based on your actual expenses."
  },
  {
    q: "What expenses should I include in my emergency fund calculation?",
    a: "Include only essential expenses — things you absolutely cannot avoid. That means housing (rent or mortgage), food (groceries only), utilities (electric, gas, water, internet, phone), transportation (car payment, insurance, fuel, or transit), insurance premiums, and minimum debt payments. Exclude discretionary spending like dining out, subscriptions, entertainment, and travel — you'd cut those immediately in a real emergency."
  },
  {
    q: "Where should I keep my emergency fund?",
    a: "A high-yield savings account (HYSA) is the ideal home for an emergency fund. It's FDIC insured, fully liquid (you can access the money in 1–2 business days), and currently pays 4–5% APY. Do not use CDs (penalty for early withdrawal), investment accounts (value can drop when you need it most), or your regular checking account (too easy to spend). A separate HYSA at a different bank from your checking account gives you both interest earnings and mental separation from daily spending."
  },
  {
    q: "Should I pay off debt or build an emergency fund first?",
    a: "Build a small starter fund of $1,000 first. This covers most common emergencies without requiring debt. Then focus on high-interest debt (credit cards above 15% APR). Once that debt is gone, build your full 3–6 month fund. For low-interest debt (mortgages, student loans below 6%), build your full emergency fund before making extra payments — the liquidity is worth more than the relatively small interest savings."
  },
  {
    q: "What if I have to use my emergency fund?",
    a: "That's what it's for — don't feel bad about using it. After you draw from it, make replenishing it your top financial priority. Treat it like you're paying yourself back. Pause other savings goals (like investing or extra debt payments) until the fund is restored. An emergency fund that isn't fully funded can't do its job when the next emergency comes."
  },
  {
    q: "Is a $1,000 emergency fund enough?",
    a: "$1,000 is a great start — it covers the most common financial emergencies like car repairs, emergency room visits, or a broken appliance. But it's not enough for a job loss or major medical event. Think of $1,000 as 'phase one' — enough to keep minor emergencies from becoming debt. Then continue building to 3–6 months of expenses as 'phase two' for income replacement."
  }
]

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: staticCss }} />
      <main className="ef-wrap">

        <p className="sub-nav"><a href="https://moneywisecalculator.com">← More free tools at MoneyWise Calculator</a></p>

        <div className="ef-header">
          <p className="ef-eyebrow">Personal Finance</p>
          <h1 className="ef-title">Emergency Fund<br /><em>Calculator</em></h1>
        </div>

        <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.7", marginBottom: "1.5rem" }}>
          Free tool to calculate how much emergency savings you need based on your actual monthly essential expenses. See your target, track your progress, and find out how fast you can reach your goal.
        </p>

        <EmergencyFundCalculator />

        {/* HOW IT WORKS */}
        <div className="ef-card">
          <p className="ef-section-title">How this calculator works</p>
          <div className="ef-prose">
            <p>An emergency fund is sized in months of essential expenses — not total income or total spending. The calculator asks you to enter only the costs you genuinely cannot avoid: housing, food, transportation, utilities, insurance, and essential debt payments. Discretionary spending like dining out, entertainment, and subscriptions is excluded because those would be cut first in a real financial emergency.</p>
            <p>The target coverage selector lets you choose between 3 and 12 months depending on your situation. The savings plan section shows how long it takes to reach your goal at different monthly saving amounts, and estimates the interest you'd earn if you keep your fund in a high-yield savings account throughout the accumulation period.</p>
          </div>
          <div className="ef-info-grid">
            <div className="ef-info-item">
              <p className="ef-info-title">Why essentials only</p>
              <p className="ef-info-body">In a job loss or financial crisis, you'd immediately cut non-essential spending. Basing your fund on essential expenses gives you a more accurate — and usually smaller, more achievable — target than using total monthly spending.</p>
            </div>
            <div className="ef-info-item">
              <p className="ef-info-title">Where to keep it</p>
              <p className="ef-info-body">A high-yield savings account is the right home for an emergency fund — FDIC insured, fully liquid, and currently paying 4–5% APY. Avoid CDs (penalty for early withdrawal) or investment accounts (value can drop when you need it most).</p>
            </div>
            <div className="ef-info-item">
              <p className="ef-info-title">How many months</p>
              <p className="ef-info-body">3 months is the minimum for stable dual-income households with job security. 6 months is the standard recommendation. 9–12 months is appropriate for freelancers, single-income households, commission-based workers, or anyone in a volatile industry.</p>
            </div>
            <div className="ef-info-item">
              <p className="ef-info-title">Replenishing after use</p>
              <p className="ef-info-body">After drawing on your emergency fund, treat restoring it as the top financial priority — ahead of extra debt payments or new investments. The fund only works as a safety net if it stays funded.</p>
            </div>
          </div>
        </div>

        {/* WHY IT MATTERS */}
        <div className="ef-card">
          <p className="ef-section-title">Why an emergency fund is the foundation of financial health</p>
          <div className="ef-prose">
            <p>An emergency fund does something no other financial tool does: it converts financial emergencies into financial inconveniences. A $3,000 car repair or a month of unexpected medical bills is devastating without savings and merely annoying with them. That difference — between an emergency that derails your finances for years and one you handle in an afternoon — is the entire value of the fund.</p>
            <p>Without an emergency fund, unexpected expenses go on credit cards. Credit card debt at 20%+ APR compounds quickly, and what started as a $2,000 emergency can take years to pay off and cost double that in interest. The emergency fund breaks that cycle before it starts.</p>
            <p>It also removes the pressure to make bad financial decisions under stress. When your car breaks down and you have savings, you can take time to get multiple quotes and choose a good mechanic. When you don't, you take whatever solution is fastest — which is almost never the cheapest. The fund buys you options, and options are worth a lot when you're under pressure.</p>
          </div>
        </div>

        {/* REAL-WORLD EXAMPLE */}
        <div className="ef-card">
          <p className="ef-section-title">Real-world example: How an emergency fund changes outcomes</p>
          <div className="ef-prose">
            <p><strong>Meet Marcus.</strong> He has monthly essential expenses of $3,000. He's deciding between building a 6-month emergency fund ($18,000) or keeping just $1,000 in savings.</p>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
            <div style={{ background: "#fff1f2", padding: "1rem", borderRadius: "4px", border: "1px solid #fcd4d4" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: "#b91c1c", marginBottom: ".5rem" }}>⚠️ Without an emergency fund</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>Marcus loses his job. With only $1,000 saved, he puts $2,000/month on credit cards at 22% APR.</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}><strong>After 6 months:</strong> $12,000 in credit card debt.</p>
              <p style={{ fontSize: "13px", color: "#b91c1c", fontWeight: "500", marginTop: ".5rem" }}>It takes him 3+ years to pay it off, costing over $15,000 in interest.</p>
            </div>
            
            <div style={{ background: "#f0fdf4", padding: "1rem", borderRadius: "4px", border: "1px solid #b7d9c8" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: "#166534", marginBottom: ".5rem" }}>✅ With a fully funded emergency fund</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>Marcus has $18,000 saved. He loses his job and draws $3,000/month for 6 months.</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}><strong>After 6 months:</strong> $0 debt, $0 interest paid.</p>
              <p style={{ fontSize: "13px", color: "#166534", fontWeight: "500", marginTop: ".5rem" }}>He finds a new job and replenishes the fund gradually — no debt, no interest, no stress.</p>
            </div>
          </div>
          
          <div style={{ marginTop: "1rem", padding: "1rem", background: "#f5f3ef", borderRadius: "4px" }}>
            <p style={{ fontSize: "13px", color: "#1a1a1a", fontWeight: "500", marginBottom: ".25rem" }}>The bottom line:</p>
            <p style={{ fontSize: "13px", color: "#444" }}>An emergency fund doesn't just save you interest — it saves you <strong>years</strong> of debt repayment and the stress that comes with it. The $18,000 Marcus saved wasn't a cost; it was insurance that paid for itself many times over.</p>
          </div>
        </div>

        {/* TIPS */}
        <div className="ef-card">
          <p className="ef-section-title">How to build your emergency fund faster</p>
          <div className="ef-tip-grid">
            <div>
              <p className="ef-tip-num">01</p>
              <p className="ef-tip-title">Automate the contribution</p>
              <p className="ef-tip-body">Set up an automatic transfer to your HYSA on payday — before you have a chance to spend it. Even $50 or $100 per paycheck builds the habit and the balance simultaneously. Automation removes the decision from your path entirely.</p>
            </div>
            <div>
              <p className="ef-tip-num">02</p>
              <p className="ef-tip-title">Start with a $1,000 mini-fund</p>
              <p className="ef-tip-body">If a fully-funded 3–6 month target feels overwhelming, start with $1,000. This covers the most common financial emergencies — a car repair, a medical bill, a broken appliance — and provides meaningful protection while you build toward the full target.</p>
            </div>
            <div>
              <p className="ef-tip-num">03</p>
              <p className="ef-tip-title">Use windfalls deliberately</p>
              <p className="ef-tip-body">Tax refunds, work bonuses, and side income are the fastest path to a fully funded emergency fund. Directing even half of an unexpected windfall to your fund can compress a multi-year saving timeline into months.</p>
            </div>
            <div>
              <p className="ef-tip-num">04</p>
              <p className="ef-tip-title">Keep it separate and boring</p>
              <p className="ef-tip-body">Your emergency fund should be in a dedicated account you don't see regularly — close enough to access in 1–2 business days, far enough that it doesn't tempt casual spending. A separate HYSA at a different bank from your checking account is the classic setup.</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="ef-card">
          <p className="ef-section-title">Frequently asked questions</p>
          {FAQ.map((item, i) => (
            <div className="ef-faq-item" key={i}>
              <p className="ef-faq-q">{item.q}</p>
              <p className="ef-faq-a">{item.a}</p>
            </div>
          ))}
        </div>

        {/* RELATED TOOLS */}
        <div className="ef-card">
          <p className="ef-section-title">Related tools</p>
          <p className="ef-related-label">More free tools from the MoneyWise Calculator network</p>
          <div className="ef-related-links">
            {RELATED.map((r, i) => (
              <a key={i} className="ef-related-link" href={r.href}>{r.label}</a>
            ))}
          </div>
          <div className="ef-disclaimer">
            This tool provides estimates for informational purposes only and does not constitute financial advice. Results assume a fixed interest rate and fixed monthly payment for the full repayment period. This site uses cookies and analytics. By using this site, you agree to our{" "}
            <a href="/privacy" style={{ color: "#888" }}>Privacy Policy</a> and{" "}
            <a href="/terms" style={{ color: "#888" }}>Terms of Service</a>.
            <div className="ef-footer-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="https://moneywisecalculator.com">MoneyWise Calculator</a>
            </div>
          </div>
        </div>

      </main>
    </>
  )
}