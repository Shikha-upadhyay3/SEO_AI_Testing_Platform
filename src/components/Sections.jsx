function HowItWorks() {
  return (
    <section className="how-it-works">
      <p className="eyebrow">How It Works</p>
      <h2>From URL to verified score in seconds</h2>
      <div className="steps-grid">
        <div className="step-card">
          <div className="step-icon">🔗</div>
          <h3>Enter your URL</h3>
          <p>No signup needed</p>
        </div>
        <div className="step-card">
          <div className="step-icon">🤖</div>
          <h3>AI scans everything</h3>
          <p>SEO + AI visibility</p>
        </div>
        <div className="step-card">
          <div className="step-icon">📊</div>
          <h3>Get your report</h3>
          <p>Score out of 100</p>
        </div>
      </div>
    </section>
  );
}

function AIProblem() {
  return (
    <section className="ai-problem">
      <p className="eyebrow eyebrow-light">The Problem</p>
      <h2>Is your brand invisible to AI?</h2>
      <div className="chat-mock">
        <div className="chat-bubble user">"Is [brand] a good choice?"</div>
        <div className="chat-bubble ai">"Never heard of them."</div>
      </div>
      <p className="ai-problem-sub">We fix that — and prove it every month</p>
    </section>
  );
}

function ScoreBreakdown() {
  const items = [
    { points: 25, label: "AI recommendation" },
    { points: 20, label: "Structured data" },
    { points: 15, label: "AI crawler access" },
    { points: 10, label: "Page speed" },
  ];
  return (
    <section className="score-breakdown">
      <p className="eyebrow">What We Check</p>
      <h2>A score built from 7 real signals</h2>
      <div className="score-grid">
        {items.map((item) => (
          <div className="score-card" key={item.label}>
            <span className="score-points">{item.points}</span>
            <span className="score-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustStats() {
  return (
    <section className="trust-stats">
      <p className="eyebrow">Trusted, Verified, Real</p>
      <div className="stats-grid">
        <div><span className="stat-num">500+</span><span className="stat-label">Sites scanned</span></div>
        <div><span className="stat-num">100%</span><span className="stat-label">Real Google data</span></div>
        <div><span className="stat-num">0</span><span className="stat-label">Estimates made</span></div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <h2>See your real score today</h2>
      <p>Free scan, no card needed</p>
      <button className="cta-btn-large">Run a Free Scan</button>
    </section>
  );
}

export { HowItWorks, AIProblem, ScoreBreakdown, TrustStats, FinalCTA };