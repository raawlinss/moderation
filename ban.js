const db = require('../../database/db');
const { logMod } = require('./modLog');

// URL regex - genel link tespiti
const URL_REGEX = /https?:\/\/[^\s]+|discord\.gg\/[^\s]+|www\.[^\s]+/gi;

/**
 * Mesajı regex pattern'lara karşı kontrol eder.
 * @returns {object|null} Eşleşen pattern veya null
 */
function checkRegex(message, guildId) {
  const patterns = db.getRegexPatterns(guildId, true);
  const content  = message.content;

  for (const p of patterns) {
    try {
      const re = new RegExp(p.pattern, p.flags || 'gi');
      if (re.test(content)) return p;
    } catch {
      // Geçersiz regex - atla
    }
  }
  return null;
}

/**
 * Mesajdaki linkleri kontrol eder.
 * @returns {boolean} true = engelle, false = izin ver
 */
function checkLinks(message, settings) {
  if (!settings.link_filter) return false;

  const content = message.content.toLowerCase();
  const urls    = content.match(URL_REGEX);
  if (!urls || urls.length === 0) return false;

  const whitelist = settings.link_whitelist || [];
  const blacklist = settings.link_blacklist || [];

  for (const url of urls) {
    const urlLower = url.toLowerCase();

    // Whitelist'te var mı?
    const isWhitelisted = whitelist.some(w => urlLower.includes(w.toLowerCase()));
    if (isWhitelisted) continue;

    // Blacklist'te var mı?
    if (blacklist.length > 0) {
      const isBlacklisted = blacklist.some(b => urlLower.includes(b.toLowerCase()));
      if (isBlacklisted) return true;
    } else {
      // Blacklist boşsa, whitelist'te olmayanları engelle
      return true;
    }
  }
  return false;
}

/**
 * Regex ihlalinde aksiyon uygular.
 */
async function applyRegexAction(message, pattern) {
  const { guild, member, channel } = message;
  const action = pattern.action || 'delete';

  try {
    // Mesajı sil
    await message.delete().catch(() => {});

    if (pattern.warn_user) {
      db.addWarning(guild.id, member.id, 'SYSTEM', `Otomatik: Regex filtresi (${pattern.description || pattern.pattern})`);
      await channel.send({
        content: `⚠️ ${member} Mesajın kural ihlali nedeniyle silindi.`,
      }).then(m => setTimeout(() => m.delete().catch(() => {}), 5000));
    }

    if (pattern.log_mod) {
      await logMod(guild, 'REGEX', member.user, null,
        `Pattern: ${pattern.description || pattern.pattern}`,
        `Mesaj: ${message.content.slice(0, 200)}`
      );
    }

    // Ek aksiyonlar
    if (action === 'mute') {
      await member.timeout(10 * 60 * 1000, 'Regex filtresi ihlali').catch(() => {});
    } else if (action === 'ban') {
      await member.ban({ reason: 'Regex filtresi ihlali - otomatik' }).catch(() => {});
    }
  } catch (err) {
    console.error('[FILTER] Regex aksiyon hatası:', err);
  }
}

/**
 * Link ihlalinde aksiyon uygular.
 */
async function applyLinkAction(message) {
  const { guild, member, channel } = message;

  try {
    await message.delete().catch(() => {});
    await channel.send({
      content: `🔗 ${member} Bu sunucuda link paylaşmak yasak!`,
    }).then(m => setTimeout(() => m.delete().catch(() => {}), 5000));

    await logMod(guild, 'LINK', member.user, null,
      'Link filtresi ihlali',
      `Mesaj: ${message.content.slice(0, 200)}`
    );
  } catch (err) {
    console.error('[FILTER] Link aksiyon hatası:', err);
  }
}

module.exports = { checkRegex, checkLinks, applyRegexAction, applyLinkAction };
