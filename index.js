<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fluxer — <%= guild.name %></title>
  <link rel="stylesheet" href="/css/style.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body class="dashboard-body">

  <%- include('../partials/navbar') %>

  <div class="dash-layout">
    <%- include('../partials/sidebar', { guildId: guild.id, active: 'settings' }) %>

    <main class="dash-content">
      <div class="page-header">
        <div>
          <h1><%= botGuild.name %></h1>
          <p><%= botGuild.memberCount %> üye</p>
        </div>
      </div>

      <!-- İstatistikler -->
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon">⚠️</div>
          <div><div class="stat-val"><%= stats.warnCount %></div><div class="stat-lbl">Uyarı</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📋</div>
          <div><div class="stat-val"><%= stats.logCount %></div><div class="stat-lbl">Mod Log</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔍</div>
          <div><div class="stat-val"><%= stats.regexCount %></div><div class="stat-lbl">Regex</div></div>
        </div>
      </div>

      <!-- Genel Ayarlar -->
      <div class="settings-card">
        <h2>⚙️ Genel Ayarlar</h2>
        <form id="settingsForm">
          <input type="hidden" name="_csrf" value="<%= csrfToken %>">

          <div class="form-group">
            <label>📢 Mod Log Kanalı</label>
            <select name="mod_log_channel">
              <option value="">— Kapal —</option>
              <% channels.forEach(ch => { %>
                <option value="<%= ch.id %>" <%= settings.mod_log_channel === ch.id ? 'selected' : '' %>>#<%= ch.name %></option>
              <% }); %>
            </select>
          </div>

          <div class="form-group">
            <label>👋 Hoşgeldin Kanalı</label>
            <select name="welcome_channel">
              <option value="">— Kapal —</option>
              <% channels.forEach(ch => { %>
                <option value="<%= ch.id %>" <%= settings.welcome_channel === ch.id ? 'selected' : '' %>>#<%= ch.name %></option>
              <% }); %>
            </select>
          </div>

          <div class="form-group">
            <label>💬 Hoşgeldin Mesajı</label>
            <input type="text" name="welcome_message" value="<%= settings.welcome_message || '' %>"
              placeholder="Hoş geldin {user}! {server} sunucusuna katıldın 🎉">
            <small>Kullanılabilir: {user} {username} {server} {membercount}</small>
          </div>

          <div class="form-group">
            <label>🎭 Otomatik Rol</label>
            <select name="auto_role">
              <option value="">— Kapal —</option>
              <% roles.forEach(r => { %>
                <option value="<%= r.id %>" <%= settings.auto_role === r.id ? 'selected' : '' %>><%= r.name %></option>
              <% }); %>
            </select>
          </div>

          <div class="form-group form-inline">
            <label class="toggle-label">
              <span>🔗 Link Filtresi</span>
              <div class="toggle-wrap">
                <input type="checkbox" name="link_filter" id="linkFilter" <%= settings.link_filter ? 'checked' : '' %>>
                <label for="linkFilter" class="toggle"></label>
              </div>
            </label>
          </div>

          <button type="submit" class="btn btn-primary">💾 Kaydet</button>
        </form>
      </div>

      <!-- Link Whitelist/Blacklist -->
      <div class="settings-card" id="linkSettings" style="<%= settings.link_filter ? '' : 'display:none' %>">
        <h2>🔗 Link Yönetimi</h2>
        <div class="link-grids">
          <div class="link-col">
            <h4>✅ Whitelist (İzin Ver)</h4>
            <small>Bu domainlere izin verilir</small>
            <div id="whitelist-tags" class="tags-input">
              <% (settings.link_whitelist || []).forEach(d => { %>
                <span class="tag" data-val="<%= d %>"><%= d %> <button onclick="removeTag(this)">×</button></span>
              <% }); %>
              <input type="text" placeholder="domain.com ekle..." onkeydown="addTag(event, 'whitelist')">
            </div>
          </div>
          <div class="link-col">
            <h4>❌ Blacklist (Engelle)</h4>
            <small>Bu domainler engellenecek (boşsa hepsi engel)</small>
            <div id="blacklist-tags" class="tags-input">
              <% (settings.link_blacklist || []).forEach(d => { %>
                <span class="tag tag-red" data-val="<%= d %>"><%= d %> <button onclick="removeTag(this)">×</button></span>
              <% }); %>
              <input type="text" placeholder="domain.com ekle..." onkeydown="addTag(event, 'blacklist')">
            </div>
          </div>
        </div>
        <button onclick="saveLinks()" class="btn btn-primary" style="margin-top:1rem">💾 Link Ayarlarını Kaydet</button>
      </div>

      <!-- Son Loglar -->
      <% if (recentLogs.length > 0) { %>
      <div class="settings-card">
        <div class="card-header-row">
          <h2>📋 Son Mod Loglar</h2>
          <a href="/dashboard/<%= guild.id %>/logs" class="btn btn-secondary btn-sm">Tümü</a>
        </div>
        <div class="log-list">
          <% recentLogs.forEach(log => { %>
            <div class="log-item">
              <span class="log-action log-<%= log.action.toLowerCase() %>"><%= log.action %></span>
              <span class="log-target"><%= log.target_id %></span>
              <span class="log-reason"><%= log.reason || '—' %></span>
              <span class="log-time"><%= new Date(log.created_at * 1000).toLocaleString('tr-TR') %></span>
            </div>
          <% }); %>
        </div>
      </div>
      <% } %>
    </main>
  </div>

  <div id="toast" class="toast hidden"></div>

  <script>
    const GUILD_ID = '<%= guild.id %>';
    const CSRF     = '<%= csrfToken %>';

    // Genel ayar formu
    document.getElementById('settingsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = {};
      fd.forEach((v, k) => { if (k !== '_csrf') body[k] = v; });
      body.link_filter = document.getElementById('linkFilter').checked;

      const res = await fetch(`/api/guild/${GUILD_ID}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CSRF-Token': CSRF },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      showToast(data.success ? '✅ Ayarlar kaydedildi!' : '❌ ' + data.error, data.success);
    });

    // Link filtre toggle
    document.getElementById('linkFilter').addEventListener('change', (e) => {
      document.getElementById('linkSettings').style.display = e.target.checked ? '' : 'none';
    });

    // Tag input
    function addTag(e, list) {
      if (e.key !== 'Enter') return;
      const input = e.target;
      const val   = input.value.trim().toLowerCase();
      if (!val) return;
      const container = document.getElementById(`${list}-tags`);
      const tag = document.createElement('span');
      tag.className = list === 'whitelist' ? 'tag' : 'tag tag-red';
      tag.dataset.val = val;
      tag.innerHTML = `${val} <button onclick="removeTag(this)">×</button>`;
      container.insertBefore(tag, input);
      input.value = '';
      e.preventDefault();
    }

    function removeTag(btn) { btn.parentElement.remove(); }

    async function saveLinks() {
      const whitelist = [...document.querySelectorAll('#whitelist-tags .tag')].map(t => t.dataset.val);
      const blacklist = [...document.querySelectorAll('#blacklist-tags .tag')].map(t => t.dataset.val);
      const res = await fetch(`/api/guild/${GUILD_ID}/links`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CSRF-Token': CSRF },
        body: JSON.stringify({ whitelist, blacklist })
      });
      const data = await res.json();
      showToast(data.success ? '✅ Link ayarları kaydedildi!' : '❌ ' + data.error, data.success);
    }

    function showToast(msg, ok = true) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.className   = `toast ${ok ? 'toast-ok' : 'toast-err'}`;
      setTimeout(() => t.className = 'toast hidden', 3000);
    }
  </script>
</body>
</html>
