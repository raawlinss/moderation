<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fluxer — Mod Loglar</title>
  <link rel="stylesheet" href="/css/style.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body class="dashboard-body">
  <%- include('../partials/navbar') %>
  <div class="dash-layout">
    <%- include('../partials/sidebar', { guildId: guild.id, active: 'logs' }) %>
    <main class="dash-content">
      <div class="page-header">
        <h1>📋 Mod Loglar</h1>
      </div>
      <div class="settings-card">
        <% if (logs.length === 0) { %>
          <div class="empty-state">
            <div class="empty-icon">📋</div>
            <p>Henüz mod log kaydı yok.</p>
          </div>
        <% } else { %>
          <div class="log-list log-list-full">
            <% logs.forEach(log => { %>
              <div class="log-item">
                <span class="log-action log-<%= log.action.toLowerCase() %>"><%= log.action %></span>
                <span class="log-target"><%= log.target_id %></span>
                <span class="log-mod">Mod: <%= log.moderator_id %></span>
                <span class="log-reason"><%= log.reason || '—' %></span>
                <span class="log-time"><%= new Date(log.created_at * 1000).toLocaleString('tr-TR') %></span>
              </div>
            <% }); %>
          </div>

          <% if (totalPages > 1) { %>
            <div class="pagination">
              <% for (let i = 1; i <= totalPages; i++) { %>
                <a href="?page=<%= i %>" class="page-btn <%= page === i ? 'active' : '' %>"><%= i %></a>
              <% } %>
            </div>
          <% } %>
        <% } %>
      </div>
    </main>
  </div>
</body>
</html>
