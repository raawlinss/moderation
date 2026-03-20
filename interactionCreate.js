const { EmbedBuilder } = require('discord.js');
const db = require('../../database/db');

const ACTION_COLORS = {
  BAN:    0xFF0000,
  KICK:   0xFF6B00,
  MUTE:   0xFFAA00,
  UNMUTE: 0x00FF88,
  WARN:   0xFFD700,
  PURGE:  0x5865F2,
  REGEX:  0xFF69B4,
  LINK:   0xFF8C00,
};

const ACTION_ICONS = {
  BAN:    '🔨', KICK:   '👟', MUTE: '🔇',
  UNMUTE: '🔊', WARN:   '⚠️',  PURGE: '🗑️',
  REGEX:  '🔍', LINK:   '🔗',
};

/**
 * Mod log kanalına embed gönderir ve DB'ye kaydeder.
 */
async function logMod(guild, action, target, moderator, reason = 'Sebep belirtilmedi', extra = '') {
  // DB'ye kaydet
  db.logMod(guild.id, action, target.id ?? target, moderator?.id ?? 'SYSTEM', reason, extra);

  // Kanal ayarını al
  const settings = db.getGuild(guild.id);
  if (!settings.mod_log_channel) return;

  const channel = guild.channels.cache.get(settings.mod_log_channel);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor(ACTION_COLORS[action] ?? 0x5865F2)
    .setTitle(`${ACTION_ICONS[action] ?? '📋'} ${action}`)
    .setTimestamp();

  if (target?.tag) embed.addFields({ name: 'Hedef', value: `${target.tag} (${target.id})`, inline: true });
  if (moderator)   embed.addFields({ name: 'Moderatör', value: `${moderator.tag ?? moderator}`, inline: true });
  embed.addFields({ name: 'Sebep', value: reason });
  if (extra) embed.addFields({ name: 'Detay', value: extra });

  await channel.send({ embeds: [embed] }).catch(() => {});
}

module.exports = { logMod };
