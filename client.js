/**
 * Anti-Spam / Flood Koruması
 * - Aynı kullanıcıdan kısa sürede çok mesaj → mute
 * - Aynı mesajı tekrar tekrar gönderme → delete + warn
 */

// Kullanıcı mesaj geçmişi: Map<userId, { count, timestamps, lastContent, dupeCount }>
const spamMap = new Map();

const SPAM_CONFIG = {
  MAX_MESSAGES:    5,    // Bu süre içinde max mesaj
  TIME_WINDOW_MS:  4000, // 4 saniye pencere
  MUTE_DURATION:   5 * 60 * 1000, // 5 dakika mute
  MAX_DUPES:       3,    // Aynı mesaj kaç kez tekrarlanabilir
};

/**
 * Spam kontrolü yapar.
 * @returns {'spam'|'dupe'|null}
 */
function checkSpam(message) {
  // Admin muaf
  if (message.member?.permissions.has('Administrator')) return null;
  if (message.author.bot) return null;

  const userId = message.author.id;
  const now    = Date.now();
  const content = message.content.trim().toLowerCase();

  let entry = spamMap.get(userId) || { count: 0, timestamps: [], lastContent: '', dupeCount: 0 };

  // Eski timestampları temizle
  entry.timestamps = entry.timestamps.filter(t => now - t < SPAM_CONFIG.TIME_WINDOW_MS);
  entry.timestamps.push(now);
  entry.count = entry.timestamps.length;

  // Aynı mesaj tekrar mı?
  if (content && content === entry.lastContent && content.length > 3) {
    entry.dupeCount++;
  } else {
    entry.dupeCount = 0;
    entry.lastContent = content;
  }

  spamMap.set(userId, entry);

  // Temizleme timer
  setTimeout(() => {
    if (spamMap.has(userId)) {
      const e = spamMap.get(userId);
      if (Date.now() - Math.max(...e.timestamps) > 60000) spamMap.delete(userId);
    }
  }, 60000);

  if (entry.count > SPAM_CONFIG.MAX_MESSAGES)  return 'spam';
  if (entry.dupeCount >= SPAM_CONFIG.MAX_DUPES) return 'dupe';
  return null;
}

/**
 * Spam aksiyonu uygular.
 */
async function applySpamAction(message, type) {
  const { guild, member, channel, author } = message;
  if (!member?.moderatable) return;

  try {
    await message.delete().catch(() => {});

    if (type === 'spam') {
      await member.timeout(SPAM_CONFIG.MUTE_DURATION, 'Anti-spam: Çok hızlı mesaj gönderimi').catch(() => {});
      await channel.send({
        content: `🚫 ${member} Çok hızlı mesaj gönderdiğin için **5 dakika** susturuldun.`
      }).then(m => setTimeout(() => m.delete().catch(() => {}), 6000));
    } else if (type === 'dupe') {
      await channel.send({
        content: `⚠️ ${member} Aynı mesajı tekrar tekrar gönderme!`
      }).then(m => setTimeout(() => m.delete().catch(() => {}), 5000));
    }
  } catch (err) {
    console.error('[ANTI-SPAM] Hata:', err);
  }
}

module.exports = { checkSpam, applySpamAction };
