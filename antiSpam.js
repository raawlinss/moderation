/* ============================================================
   FLUXER BOT — DASHBOARD STYLES
   ============================================================ */

:root {
  --bg:        #0d0f17;
  --bg2:       #13151f;
  --bg3:       #1a1d2e;
  --border:    #2a2d3e;
  --primary:   #5865f2;
  --primary-h: #4752c4;
  --accent:    #7289da;
  --success:   #57f287;
  --warning:   #fee75c;
  --danger:    #ed4245;
  --muted:     #ff9900;
  --text:      #e8eaf0;
  --text2:     #9ca3af;
  --text3:     #6b7280;
  --card:      #161929;
  --card2:     #1e2235;
  --radius:    12px;
  --shadow:    0 4px 24px rgba(0,0,0,.4);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  font-size: 15px;
  line-height: 1.6;
}

a { color: inherit; text-decoration: none; }
small { color: var(--text3); font-size: .8rem; }
code { font-family: 'JetBrains Mono', monospace; }

/* ── Container ──────────────────────────────────────────── */
.container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }

/* ── Buttons ────────────────────────────────────────────── */
.btn {
  display: inline-flex; align-items: center; gap: .4rem;
  padding: .55rem 1.2rem; border-radius: 8px;
  font-size: .9rem; font-weight: 600; cursor: pointer;
  border: none; transition: all .15s; white-space: nowrap;
}
.btn-primary  { background: var(--primary);   color: #fff; }
.btn-primary:hover  { background: var(--primary-h); transform: translateY(-1px); }
.btn-secondary { background: var(--bg3); color: var(--text); border: 1px solid var(--border); }
.btn-secondary:hover { background: var(--border); }
.btn-ghost    { background: transparent; color: var(--text2); border: 1px solid var(--border); }
.btn-ghost:hover { color: var(--text); border-color: var(--text2); }
.btn-danger   { background: var(--danger); color: #fff; }
.btn-danger:hover { filter: brightness(1.1); }
.btn-lg  { padding: .75rem 1.8rem; font-size: 1rem; border-radius: 10px; }
.btn-sm  { padding: .35rem .8rem; font-size: .82rem; border-radius: 6px; }

/* ── Navbar ─────────────────────────────────────────────── */
.navbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 2rem; position: sticky; top: 0; z-index: 100;
  background: rgba(13,15,23,.85); backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.navbar-dash { background: var(--bg2); backdrop-filter: none; }
.nav-brand { display: flex; align-items: center; gap: .5rem; font-size: 1.2rem; font-weight: 800; }
.brand-icon { font-size: 1.4rem; }
.brand-name { background: linear-gradient(135deg, #5865f2, #7289da); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.nav-links { display: flex; align-items: center; gap: 1rem; }
.nav-links > a:not(.btn) { color: var(--text2); font-weight: 500; transition: color .15s; }
.nav-links > a:not(.btn):hover { color: var(--text); }

/* ── Landing ─────────────────────────────────────────────── */
.landing-page { background: var(--bg); }

.hero { position: relative; padding: 7rem 0 5rem; text-align: center; overflow: hidden; }
.hero-glow {
  position: absolute; top: -100px; left: 50%; transform: translateX(-50%);
  width: 600px; height: 600px; border-radius: 50%;
  background: radial-gradient(circle, rgba(88,101,242,.18) 0%, transparent 70%);
  pointer-events: none;
}
.hero-badge {
  display: inline-block; padding: .3rem .9rem; border-radius: 20px;
  border: 1px solid rgba(88,101,242,.4); color: var(--accent);
  font-size: .85rem; font-weight: 600; margin-bottom: 1.5rem;
}
.hero-title { font-size: clamp(2.2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.15; margin-bottom: 1.2rem; }
.gradient-text { background: linear-gradient(135deg, #5865f2, #9b59b6, #7289da); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.hero-desc { font-size: 1.1rem; color: var(--text2); max-width: 560px; margin: 0 auto 2.5rem; }
.hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 3rem; }
.hero-stats { display: flex; align-items: center; justify-content: center; gap: 2rem; color: var(--text2); font-size: .95rem; }
.stat { display: flex; flex-direction: column; align-items: center; gap: .15rem; }
.stat-num { font-weight: 700; color: var(--text); font-size: 1.1rem; }
.stat-label { font-size: .8rem; }
.stat-div { width: 1px; height: 30px; background: var(--border); }

.features { padding: 5rem 0; }
.section-title { text-align: center; font-size: 2rem; font-weight: 800; margin-bottom: 3rem; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.2rem; }
.feature-card {
  background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 1.8rem; transition: border-color .2s, transform .2s;
}
.feature-card:hover { border-color: var(--primary); transform: translateY(-3px); }
.feature-icon { font-size: 2rem; margin-bottom: .8rem; }
.feature-card h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: .5rem; }
.feature-card p { color: var(--text2); font-size: .9rem; line-height: 1.6; }

.commands-section { padding: 5rem 0; background: var(--bg2); }
.commands-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
.cmd-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.2rem; }
.cmd-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: .5rem; }
.cmd-name { background: var(--bg3); color: var(--primary); padding: .2rem .6rem; border-radius: 6px; font-size: .9rem; }
.cmd-badge { font-size: .75rem; padding: .15rem .5rem; border-radius: 20px; font-weight: 600; }
.cmd-badge-mod   { background: rgba(88,101,242,.2); color: var(--primary); }
.cmd-badge-admin { background: rgba(237,66,69,.2); color: var(--danger); }
.cmd-desc { color: var(--text2); font-size: .87rem; }

.cta-section { padding: 5rem 0; text-align: center; }
.cta-section h2 { font-size: 2rem; font-weight: 800; margin-bottom: .7rem; }
.cta-section p  { color: var(--text2); margin-bottom: 2rem; }

.footer { text-align: center; padding: 2rem; color: var(--text3); font-size: .87rem; border-top: 1px solid var(--border); }

/* ── Dashboard Layout ───────────────────────────────────── */
.dashboard-body { background: var(--bg); }
.dash-main  { padding: 2rem 0; }
.dash-layout { display: flex; min-height: calc(100vh - 60px); }

/* ── Sidebar ────────────────────────────────────────────── */
.sidebar {
  width: 240px; flex-shrink: 0;
  background: var(--bg2); border-right: 1px solid var(--border);
  padding: 1.5rem 1rem; display: flex; flex-direction: column; gap: 2rem;
  position: sticky; top: 60px; height: calc(100vh - 60px); overflow-y: auto;
}
.sidebar-guild { display: flex; align-items: center; gap: .6rem; font-weight: 700; padding: .5rem; }
.sidebar-guild-icon { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
.sidebar-guild-placeholder {
  width: 32px; height: 32px; border-radius: 50%;
  background: var(--primary); display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: .9rem; flex-shrink: 0;
}
.sidebar-nav { display: flex; flex-direction: column; gap: .3rem; }
.sidebar-link {
  display: flex; align-items: center; gap: .6rem;
  padding: .6rem .8rem; border-radius: 8px;
  color: var(--text2); font-size: .9rem; font-weight: 500;
  transition: background .15s, color .15s;
}
.sidebar-link:hover  { background: var(--bg3); color: var(--text); }
.sidebar-link.active { background: rgba(88,101,242,.2); color: var(--primary); }
.sidebar-footer { margin-top: auto; }

/* ── Dash Content ───────────────────────────────────────── */
.dash-content { flex: 1; padding: 2rem; max-width: 900px; }
.page-header  { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 1.5rem; gap: 1rem; }
.page-header h1 { font-size: 1.6rem; font-weight: 800; }
.page-header p  { color: var(--text2); font-size: .9rem; margin-top: .2rem; }

/* ── Stats Row ──────────────────────────────────────────── */
.stats-row { display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.stat-card {
  background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 1.2rem 1.5rem; display: flex; align-items: center; gap: 1rem; flex: 1; min-width: 140px;
}
.stat-card .stat-icon { font-size: 1.8rem; }
.stat-card .stat-val  { font-size: 1.4rem; font-weight: 800; }
.stat-card .stat-lbl  { color: var(--text2); font-size: .82rem; }

/* ── Settings Card ──────────────────────────────────────── */
.settings-card {
  background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 1.8rem; margin-bottom: 1.5rem;
}
.settings-card h2 { font-size: 1.1rem; font-weight: 700; margin-bottom: 1.2rem; }
.card-header-row  { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
.card-header-row h2 { margin-bottom: 0; }

/* ── Forms ──────────────────────────────────────────────── */
.form-group { display: flex; flex-direction: column; gap: .4rem; margin-bottom: 1rem; }
.form-group label { font-size: .87rem; font-weight: 600; color: var(--text2); }
.form-group input, .form-group select, .form-group textarea {
  background: var(--bg3); border: 1px solid var(--border); color: var(--text);
  padding: .6rem .9rem; border-radius: 8px; font-size: .9rem; font-family: inherit;
  outline: none; transition: border-color .15s; width: 100%;
}
.form-group input:focus, .form-group select:focus { border-color: var(--primary); }
.form-group select option { background: var(--bg3); }
.form-row { display: flex; gap: 1rem; flex-wrap: wrap; }
.form-row .form-group { flex: 1; min-width: 140px; }
.form-inline { margin-bottom: 1rem; }
.req { color: var(--danger); }
.checkbox-label { display: flex; align-items: center; gap: .5rem; cursor: pointer; font-size: .87rem; }
.checkbox-label input { width: auto; }

/* ── Toggle ─────────────────────────────────────────────── */
.toggle-label { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.toggle-wrap  { position: relative; }
.toggle-wrap input[type=checkbox] { display: none; }
.toggle-wrap input[type=checkbox] + label {
  display: block; width: 46px; height: 24px; background: var(--bg3);
  border-radius: 12px; cursor: pointer; transition: background .2s;
  border: 1px solid var(--border); position: relative;
}
.toggle-wrap input[type=checkbox] + label::after {
  content: ''; position: absolute; top: 3px; left: 3px;
  width: 16px; height: 16px; border-radius: 50%; background: var(--text3);
  transition: transform .2s, background .2s;
}
.toggle-wrap input[type=checkbox]:checked + label { background: var(--primary); border-color: var(--primary); }
.toggle-wrap input[type=checkbox]:checked + label::after { transform: translateX(22px); background: #fff; }

/* ── Tags Input ─────────────────────────────────────────── */
.link-grids { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.link-col h4 { font-size: .9rem; font-weight: 700; margin-bottom: .2rem; }
.link-col small { display: block; margin-bottom: .6rem; }
.tags-input {
  min-height: 60px; background: var(--bg3); border: 1px solid var(--border);
  border-radius: 8px; padding: .5rem; display: flex; flex-wrap: wrap; gap: .4rem;
}
.tags-input input {
  border: none; background: transparent; color: var(--text);
  font-size: .87rem; outline: none; min-width: 120px; padding: .2rem .3rem;
}
.tag {
  display: inline-flex; align-items: center; gap: .3rem;
  background: rgba(88,101,242,.2); color: var(--primary);
  padding: .2rem .55rem; border-radius: 20px; font-size: .8rem;
}
.tag-red { background: rgba(237,66,69,.15); color: var(--danger); }
.tag button { background: none; border: none; cursor: pointer; color: inherit; font-size: .85rem; padding: 0; line-height: 1; }

/* ── Guilds Grid ────────────────────────────────────────── */
.guilds-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem; }
.guild-card {
  background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 1.2rem; display: flex; align-items: center; gap: 1rem;
  transition: border-color .2s; 
}
.guild-card:hover { border-color: var(--primary); }
.guild-icon { position: relative; flex-shrink: 0; }
.guild-icon img, .guild-icon-placeholder {
  width: 48px; height: 48px; border-radius: 50%; object-fit: cover;
}
.guild-icon-placeholder {
  background: var(--primary); display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 1.1rem;
}
.guild-badge {
  position: absolute; bottom: -2px; right: -2px;
  width: 18px; height: 18px; border-radius: 50%;
  background: var(--bg); display: flex; align-items: center; justify-content: center;
  font-size: .7rem; border: 2px solid var(--bg);
}
.guild-info { flex: 1; overflow: hidden; }
.guild-info h3 { font-size: .95rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.status-active   { font-size: .78rem; color: var(--success); font-weight: 600; }
.status-inactive { font-size: .78rem; color: var(--text3); }

/* ── Regex List ─────────────────────────────────────────── */
.regex-list { display: flex; flex-direction: column; gap: .7rem; }
.regex-item {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;
  background: var(--bg3); border: 1px solid var(--border); border-radius: 8px;
  padding: .9rem 1rem;
}
.regex-info { flex: 1; }
.regex-pattern { color: var(--primary); font-size: .88rem; }
.regex-flags   { color: var(--text3); font-size: .82rem; margin-left: .3rem; }
.regex-desc    { display: block; color: var(--text2); font-size: .82rem; margin-top: .2rem; }
.regex-meta    { display: flex; align-items: center; gap: .4rem; margin-top: .4rem; flex-wrap: wrap; }
.action-badge  { padding: .15rem .5rem; border-radius: 4px; font-size: .72rem; font-weight: 700; }
.action-delete { background: rgba(237,66,69,.2);  color: var(--danger); }
.action-warn   { background: rgba(254,231,92,.2);  color: var(--warning); }
.action-mute   { background: rgba(255,153,0,.2);   color: var(--muted); }
.action-ban    { background: rgba(237,66,69,.35);  color: #ff8080; }
.meta-tag { background: var(--bg2); color: var(--text3); padding: .1rem .4rem; border-radius: 4px; font-size: .72rem; }
.regex-controls { display: flex; align-items: center; gap: .8rem; flex-shrink: 0; }

/* ── Test Result ────────────────────────────────────────── */
.test-grid  { display: flex; gap: 1rem; align-items: flex-end; flex-wrap: wrap; }
.test-result { padding: .6rem 1rem; border-radius: 8px; font-size: .88rem; font-weight: 600; margin-top: .5rem; }
.test-match    { background: rgba(87,242,135,.15); color: var(--success); border: 1px solid rgba(87,242,135,.3); }
.test-no-match { background: var(--bg3); color: var(--text2); border: 1px solid var(--border); }
.test-fail     { background: rgba(237,66,69,.15); color: var(--danger); border: 1px solid rgba(237,66,69,.3); }
.hidden        { display: none !important; }

/* ── Log List ───────────────────────────────────────────── */
.log-list { display: flex; flex-direction: column; gap: .4rem; }
.log-list-full .log-item { font-size: .87rem; }
.log-item {
  display: flex; align-items: center; gap: .8rem; flex-wrap: wrap;
  padding: .5rem .7rem; background: var(--bg3); border-radius: 6px;
}
.log-action  { font-weight: 700; font-size: .75rem; padding: .15rem .45rem; border-radius: 4px; flex-shrink: 0; }
.log-ban     { background: rgba(237,66,69,.2);  color: var(--danger); }
.log-kick    { background: rgba(255,107,0,.2);  color: #ff9933; }
.log-mute    { background: rgba(255,170,0,.2);  color: var(--warning); }
.log-warn    { background: rgba(254,231,92,.2);  color: #ffe066; }
.log-purge   { background: rgba(88,101,242,.2); color: var(--primary); }
.log-regex   { background: rgba(255,105,180,.15); color: #ff69b4; }
.log-link    { background: rgba(255,140,0,.15); color: var(--muted); }
.log-target  { font-family: monospace; font-size: .82rem; color: var(--text2); }
.log-mod     { color: var(--text3); font-size: .8rem; }
.log-reason  { flex: 1; color: var(--text2); font-size: .85rem; min-width: 100px; }
.log-time    { color: var(--text3); font-size: .78rem; margin-left: auto; flex-shrink: 0; }

/* ── Modal ──────────────────────────────────────────────── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.6); backdrop-filter: blur(4px);
  z-index: 999; display: flex; align-items: center; justify-content: center; padding: 1rem;
}
.modal {
  background: var(--card2); border: 1px solid var(--border); border-radius: 14px;
  width: 100%; max-width: 540px; box-shadow: var(--shadow);
}
.modal-header { display: flex; align-items: center; justify-content: space-between; padding: 1.2rem 1.5rem; border-bottom: 1px solid var(--border); }
.modal-header h3 { font-size: 1.05rem; font-weight: 700; }
.modal-close { background: none; border: none; color: var(--text2); font-size: 1.4rem; cursor: pointer; padding: 0; line-height: 1; }
.modal-close:hover { color: var(--text); }
.modal-body   { padding: 1.5rem; }
.modal-footer { display: flex; gap: .8rem; justify-content: flex-end; padding: 1rem 1.5rem; border-top: 1px solid var(--border); }

/* ── Pagination ─────────────────────────────────────────── */
.pagination { display: flex; gap: .4rem; margin-top: 1.2rem; justify-content: center; }
.page-btn {
  padding: .35rem .7rem; background: var(--bg3); border: 1px solid var(--border);
  border-radius: 6px; font-size: .87rem; color: var(--text2); transition: all .15s;
}
.page-btn:hover { border-color: var(--primary); color: var(--primary); }
.page-btn.active { background: var(--primary); border-color: var(--primary); color: #fff; }

/* ── User Chip ──────────────────────────────────────────── */
.user-chip { display: flex; align-items: center; gap: .5rem; font-size: .88rem; font-weight: 600; }
.user-avatar { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }

/* ── Error Page ─────────────────────────────────────────── */
.error-page { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 70vh; gap: 1rem; text-align: center; }
.error-code { font-size: 6rem; font-weight: 900; color: var(--primary); line-height: 1; }
.error-msg  { color: var(--text2); font-size: 1.1rem; }

/* ── Empty State ────────────────────────────────────────── */
.empty-state { text-align: center; padding: 3rem; }
.empty-icon  { font-size: 3rem; margin-bottom: .8rem; }
.empty-state p { color: var(--text2); margin-bottom: 1.2rem; }

/* ── Toast ──────────────────────────────────────────────── */
.toast {
  position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9999;
  padding: .8rem 1.4rem; border-radius: 10px;
  font-size: .9rem; font-weight: 600; box-shadow: var(--shadow);
  transition: opacity .3s;
}
.toast-ok  { background: rgba(87,242,135,.2);  color: var(--success); border: 1px solid rgba(87,242,135,.4); }
.toast-err { background: rgba(237,66,69,.2);   color: var(--danger);  border: 1px solid rgba(237,66,69,.4); }

/* ── Responsive ─────────────────────────────────────────── */
@media (max-width: 768px) {
  .dash-layout  { flex-direction: column; }
  .sidebar      { width: 100%; height: auto; position: static; flex-direction: row; flex-wrap: wrap; gap: .5rem; padding: 1rem; }
  .sidebar-guild { display: none; }
  .sidebar-nav  { flex-direction: row; flex-wrap: wrap; }
  .sidebar-footer { display: none; }
  .dash-content { padding: 1rem; }
  .link-grids   { grid-template-columns: 1fr; }
  .test-grid    { flex-direction: column; }
  .stats-row    { flex-direction: column; }
}
