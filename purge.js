const db = require('../../database/db');
const { checkRegex, checkLinks, applyRegexAction, applyLinkAction } = require('../utils/filter');
const { checkSpam, applySpamAction } = require('../utils/antiSpam');

module.exports = {
  name: 'messageCreate',
  async execute(message) {
    if (message.author.bot) return;
    if (!message.guild)     return;
    if (!message.content)   return;

    const member = message.member;
    if (!member) return;

    // Admin filtreden muaf
    if (member.permissions.has('Administrator')) return;

    const settings = db.getGuild(message.guild.id);

    // ─── 1. ANTI-SPAM ──────────────────────────────────────────
    const spamType = checkSpam(message);
    if (spamType) {
      await applySpamAction(message, spamType);
      return;
    }

    // ─── 2. REGEX FİLTRESİ ────────────────────────────────────
    const matchedPattern = checkRegex(message, message.guild.id);
    if (matchedPattern) {
      await applyRegexAction(message, matchedPattern);
      return;
    }

    // ─── 3. LİNK FİLTRESİ ────────────────────────────────────
    const shouldBlock = checkLinks(message, settings);
    if (shouldBlock) {
      await applyLinkAction(message);
    }
  }
};
