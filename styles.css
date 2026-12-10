:root {
  --paper: #faf9f5;
  --ink: #1f1e1b;
  --muted: #6f6b63;
  --line: #d8d3ca;
  --accent: #8b4a3a;
  --blue: #24558a;
  --serif: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", serif;
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

::selection { background: var(--accent); color: var(--paper); }

.wrap { width: min(1080px, calc(100% - 64px)); margin: 0 auto; }

section { scroll-margin-top: 84px; }

a { color: inherit; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  min-height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.wordmark {
  font-family: var(--serif);
  font-size: 19px;
  letter-spacing: -0.01em;
  text-decoration: none;
}

.site-header nav {
  display: flex;
  align-items: center;
  gap: 26px;
}

.site-header nav a {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  color: var(--muted);
  text-decoration: none;
}

.site-header nav a:hover,
.site-header nav a:focus-visible { color: var(--ink); }

.print-btn {
  font-family: var(--sans);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 7px 11px;
  cursor: pointer;
}

.print-btn:hover,
.print-btn:focus-visible { color: var(--ink); border-color: var(--muted); }

.hero { padding: 104px 0 92px; }

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 56px;
  align-items: start;
}

.portrait {
  margin: 0;
  padding: 10px;
  border: 1px solid var(--line);
  background: var(--paper);
}

.portrait img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 11px;
  margin: 0;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.17em;
  color: var(--muted);
}

.mark { width: 7px; height: 7px; background: var(--accent); flex: none; }

h1 {
  font-family: var(--serif);
  font-size: clamp(64px, 11vw, 132px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.96;
  margin: 28px 0 26px;
}

.hero-lead {
  font-family: var(--serif);
  font-size: clamp(24px, 3.4vw, 38px);
  line-height: 1.28;
  letter-spacing: -0.015em;
  max-width: 760px;
  margin: 0 0 42px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.hero-meta a {
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}

.hero-meta a:hover { color: var(--ink); border-color: var(--accent); }

.section { padding: 74px 0; border-top: 1px solid var(--line); }

.section-head {
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin: 0 0 44px;
}

.section-num {
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--accent);
  width: 28px;
  flex: none;
}

.section-head h2 {
  font-family: var(--serif);
  font-size: 30px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin: 0;
}

.section-head .rule {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.section-body { max-width: 900px; }

.lead-copy {
  font-family: var(--serif);
  font-size: 19px;
  line-height: 1.78;
  max-width: 780px;
  margin: 0;
  color: var(--blue);
}

.focus-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 30px 0 0;
}

.focus-list li {
  border: 1px solid var(--line);
  padding: 8px 14px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.focus-list li:first-child { color: var(--blue); }

.entry {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 42px;
  padding: 30px 0;
  border-top: 1px solid var(--line);
}

.entry:last-child { border-bottom: 1px solid var(--line); }

.entry-meta p { margin: 0; }

.entry-meta .org {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
}

.entry-meta .detail { font-size: 12px; color: var(--muted); margin-top: 3px; }

.entry-meta .date {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin-top: 8px;
}

.entry-main h3 {
  font-family: var(--serif);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.01em;
  margin: 0 0 10px;
}

.subhead { font-size: 14px; color: var(--muted); margin: 0 0 14px; }

.bullets { list-style: none; padding: 0; margin: 0; }

.bullets li {
  position: relative;
  padding-left: 22px;
  font-size: 14px;
  line-height: 1.7;
  margin-bottom: 8px;
}

.bullets li:last-child { margin-bottom: 0; }

.bullets li::before {
  content: "—";
  position: absolute;
  left: 0;
  color: var(--accent);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.project { padding: 30px 26px 34px 0; border-right: 1px solid var(--line); }
.project:not(:first-child) { padding-left: 26px; }
.project:last-child { border-right: 0; padding-right: 0; }

.project-year {
  margin: 0 0 20px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--accent);
}

.project h3 {
  font-family: var(--serif);
  font-size: 22px;
  font-weight: 400;
  line-height: 1.25;
  margin: 0 0 8px;
}

.project-role { font-size: 12px; color: var(--muted); margin: 0 0 16px; }

.project p:last-child { font-size: 14px; line-height: 1.7; margin: 0; }

.mini-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 44px;
  border-top: 1px solid var(--line);
}

.mini { padding: 24px 0; border-bottom: 1px solid var(--line); }
.mini p { margin: 0; }

.mini-org {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 13px;
  font-weight: 500;
}

.mini-org span {
  font-size: 11px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  white-space: nowrap;
}

.mini-role { font-size: 12px; color: var(--accent); margin: 4px 0 8px !important; }
.mini p:last-child { font-size: 13px; line-height: 1.65; }

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px;
  margin-bottom: 34px;
}

.skill-col h3 {
  font-family: var(--sans);
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--accent);
  border-bottom: 1px solid var(--line);
  padding-bottom: 10px;
  margin: 0 0 14px;
}

.skill-col p { font-size: 14px; line-height: 1.85; margin: 0; }

.notes { border-top: 1px solid var(--line); padding-top: 24px; }

.notes p { font-size: 13px; line-height: 1.7; margin: 0 0 10px; }

.notes strong {
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
  margin-right: 10px;
}

.contact-lead {
  font-family: var(--serif);
  font-size: 26px;
  line-height: 1.35;
  letter-spacing: -0.01em;
  max-width: 640px;
  margin: 0 0 32px;
}

.contact-list { list-style: none; padding: 0; margin: 0; max-width: 780px; }

.contact-list li {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 20px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  font-size: 14px;
}

.contact-list li:last-child { border-bottom: 1px solid var(--line); }

.contact-list li > span:first-child {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.contact-list a { text-decoration: none; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; }
.contact-list a:hover { border-color: var(--accent); }

.site-footer { border-top: 1px solid var(--line); padding: 28px 0; }

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.footer-inner a { text-decoration: none; }
.footer-inner a:hover { color: var(--ink); }

@media (max-width: 760px) {
  .wrap { width: min(100% - 36px, 1080px); }
  .header-inner { flex-wrap: wrap; gap: 8px 18px; padding: 14px 0; }
  .site-header nav { gap: 14px; flex-wrap: wrap; }
  .site-header nav a, .print-btn { font-size: 10px; letter-spacing: 0.08em; }
  .hero { padding: 72px 0 64px; }
  .hero-grid { grid-template-columns: 1fr; gap: 30px; }
  .portrait { order: -1; width: 180px; }
  h1 { font-size: clamp(52px, 15vw, 84px); margin: 24px 0 22px; }
  .hero-lead { font-size: 24px; margin-bottom: 32px; }
  .hero-meta { gap: 10px 20px; }
  .section { padding: 56px 0; }
  .section-head { gap: 12px; margin-bottom: 32px; }
  .section-head h2 { font-size: 25px; }
  .lead-copy { font-size: 17px; }
  .entry { grid-template-columns: 1fr; gap: 12px; padding: 26px 0; }
  .project-grid { grid-template-columns: 1fr; }
  .project, .project:not(:first-child), .project:last-child { padding: 26px 0; border-right: 0; border-bottom: 1px solid var(--line); }
  .project:last-child { border-bottom: 0; }
  .mini-grid, .skills-grid { grid-template-columns: 1fr; gap: 0 24px; }
  .mini-org { flex-wrap: wrap; gap: 4px 12px; }
  .skills-grid { gap: 24px; }
  .contact-list li { grid-template-columns: 1fr; gap: 5px; }
  .footer-inner { flex-direction: column; gap: 10px; }
}

@media print {
  @page { margin: 18mm; }
  body { background: #fff; color: #000; font-size: 11px; }
  .site-header nav, .print-btn, .site-footer, .focus-list { display: none !important; }
  .site-header { position: static; border: 0; }
  .header-inner { min-height: 0; padding: 0 0 12px; }
  .hero { padding: 0 0 20px; }
  .hero-grid { grid-template-columns: 1fr 140px; gap: 28px; }
  .portrait { padding: 5px; }
  .lead-copy, .focus-list li:first-child { color: #000 !important; }
  h1 { font-size: 42px; margin: 12px 0; }
  .hero-lead { font-size: 20px; margin-bottom: 16px; }
  .section { padding: 18px 0; break-inside: auto; }
  .section-head { margin-bottom: 18px; }
  .section-head h2 { font-size: 21px; }
  .entry, .project, .mini { break-inside: avoid; padding: 14px 0; }
  .entry { grid-template-columns: 190px 1fr; gap: 24px; }
  .project h3 { font-size: 17px; }
  .bullets li, .project p:last-child, .lead-copy { font-size: 12px; }
  a { text-decoration: none; border: 0 !important; }
}
