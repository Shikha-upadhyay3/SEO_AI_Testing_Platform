import './TechnicalPage.css';

function TechnicalPage() {
  return (
    <div className="technical-page">
      <h1>Technical SEO Report</h1>
      <p className="page-subtitle">Site infrastructure, crawlability & performance checks</p>

      {/* 2.1 Structured Data / Schema Markup */}
      <section className="tech-card">
        <h2>Structured Data / Schema Markup</h2>
        <div className="tech-row">
          <span className="label">JSON-LD Present</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">Schema Valid</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">Schema Type</span>
          <span className="value">—</span>
        </div>
        <div className="tech-row">
          <span className="label">Rich Result Eligible</span>
          <span className="status pending">Pending</span>
        </div>
      </section>

      {/* 2.2 Crawlability & Indexing */}
      <section className="tech-card">
        <h2>Crawlability & Indexing</h2>
        <div className="tech-row">
          <span className="label">Robots.txt</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">XML Sitemap</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">Noindex Tag</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">Meta Robots</span>
          <span className="value">—</span>
        </div>
      </section>

      {/* 2.3 Site Security & Structure */}
      <section className="tech-card">
        <h2>Site Security & Structure</h2>
        <div className="tech-row">
          <span className="label">HTTPS/SSL</span>
          <span className="status pending">Pending</span>
        </div>
        <div className="tech-row">
          <span className="label">Redirects</span>
          <span className="value">—</span>
        </div>
        <div className="tech-row">
          <span className="label">Broken Links</span>
          <span className="value">—</span>
        </div>
        <div className="tech-row">
          <span className="label">Server Status Code</span>
          <span className="value">—</span>
        </div>
      </section>

      {/* 2.4 Performance & Mobile */}
      <section className="tech-card">
        <h2>Performance & Mobile</h2>
        <div className="tech-row">
          <span className="label">LCP</span>
          <span className="value">— s</span>
        </div>
        <div className="tech-row">
          <span className="label">CLS</span>
          <span className="value">—</span>
        </div>
        <div className="tech-row">
          <span className="label">INP</span>
          <span className="value">— ms</span>
        </div>
        <div className="tech-row">
          <span className="label">Page Speed Score</span>
          <span className="value">—/100</span>
        </div>
        <div className="tech-row">
          <span className="label">Mobile Friendly</span>
          <span className="status pending">Pending</span>
        </div>
      </section>

      {/* 2.5 International / Hreflang */}
      <section className="tech-card">
        <h2>International / Hreflang</h2>
        <div className="tech-row">
          <span className="label">Hreflang Tags Valid</span>
          <span className="status pending">Pending</span>
        </div>
      </section>
    </div>
  );
}

export default TechnicalPage;