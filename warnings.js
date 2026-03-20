module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    console.log(`[BOT] ✅ ${client.user.tag} olarak giriş yapıldı!`);
    console.log(`[BOT] 📡 ${client.guilds.cache.size} sunucuda aktif`);

    client.user.setPresence({
      activities: [{ name: '⚡ Fluxer | /help', type: 3 }],
      status: 'online'
    });
  }
};
