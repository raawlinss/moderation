const express = require('express');
const router  = express.Router();
const db      = require('../../database/db');
const { client } = require('../../bot/client');

const CLIENT_ID  = '1484497198359249016';
const BOT_INVITE = 'https://discord.com/oauth2/authorize?client_id=1484497198359249016&permissions=8&integration_type=0&scope=bot';

// ─── Auth Middleware ─────────────────────────────────────────────────────────
function requireAuth(req, res, next) {
  if (!req.session.user) return res.redirect('/auth/login');
  next();
}

function requireGuildAccess(req, res, next) {
  const guildId = req.params.guildId;
  const user    = req.session.user;
  const guild   = user.guilds.find(g => g.id === guildId);
  if (!guild) return res.status(403).render('error', { code: 403, message: 'Bu sunucuya erişim yetkiniz yok.' });
  req.userGuild = guild;
  next();
}

// ─── /dashboard ─ Sunucu listesi ────────────────────────────────────────────
router.get('/', requireAuth, (req, res) => {
  const user          = req.session.user;
  const botGuildIds   = client.guilds.cache.map(g => g.id);
  const managedGuilds = user.guilds.map(g => ({
    ...g,
    botPresent: botGuildIds.includes(g.id)
  }));

  res.render('dashboard/index', {
    user,
    managedGuilds,
    clientId:  CLIENT_ID,
    botInvite: BOT_INVITE,
  });
});

// ─── /dashboard/:guildId ─ Sunucu ana panel ─────────────────────────────────
router.get('/:guildId', requireAuth, requireGuildAccess, (req, res) => {
  const guildId  = req.params.guildId;
  const settings = db.getGuild(guildId);
  const botGuild = client.guilds.cache.get(guildId);

  if (!botGuild) {
    return res.render('dashboard/no-bot', {
      user:      req.session.user,
      guild:     req.userGuild,
      botInvite: BOT_INVITE + `&guild_id=${guildId}`,
      clientId:  CLIENT_ID,
    });
  }

  const channels = botGuild.channels.cache
    .filter(c => c.type === 0)
    .map(c => ({ id: c.id, name: c.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const roles = botGuild.roles.cache
    .filter(r => !r.managed && r.id !== botGuild.id)
    .map(r => ({ id: r.id, name: r.name, color: r.hexColor }))
    .sort((a, b) => b.position - a.position);

  const recentLogs = db.prepare(
    'SELECT * FROM mod_logs WHERE guild_id = ? ORDER BY created_at DESC LIMIT 10'
  ).all(guildId);

  const warnCount  = db.prepare('SELECT COUNT(*) as c FROM warnings WHERE guild_id = ?').get(guildId)?.c || 0;
  const logCount   = db.prepare('SELECT COUNT(*) as c FROM mod_logs WHERE guild_id = ?').get(guildId)?.c || 0;
  const regexCount = db.getRegexPatterns(guildId).length;

  res.render('dashboard/guild', {
    user:     req.session.user,
    guild:    req.userGuild,
    botGuild: { name: botGuild.name, memberCount: botGuild.memberCount },
    settings,
    channels,
    roles,
    recentLogs,
    stats:    { warnCount, logCount, regexCount },
    clientId: CLIENT_ID,
  });
});

// ─── /dashboard/:guildId/regex ─ Regex yönetim sayfası ─────────────────────
router.get('/:guildId/regex', requireAuth, requireGuildAccess, (req, res) => {
  const guildId  = req.params.guildId;
  const patterns = db.getRegexPatterns(guildId);
  const botGuild = client.guilds.cache.get(guildId);
  if (!botGuild) return res.redirect(`/dashboard/${guildId}`);

  res.render('dashboard/regex', {
    user:     req.session.user,
    guild:    req.userGuild,
    patterns,
  });
});

// ─── /dashboard/:guildId/logs ─ Mod log sayfası ─────────────────────────────
router.get('/:guildId/logs', requireAuth, requireGuildAccess, (req, res) => {
  const guildId = req.params.guildId;
  const page    = Math.max(1, parseInt(req.query.page) || 1);
  const limit   = 20;
  const offset  = (page - 1) * limit;

  const logs  = db.prepare(
    'SELECT * FROM mod_logs WHERE guild_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?'
  ).all(guildId, limit, offset);
  const total = db.prepare('SELECT COUNT(*) as c FROM mod_logs WHERE guild_id = ?').get(guildId)?.c || 0;

  res.render('dashboard/logs', {
    user:       req.session.user,
    guild:      req.userGuild,
    logs,
    page,
    totalPages: Math.ceil(total / limit),
  });
});

module.exports = router;
