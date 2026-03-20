const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const path = require('path');
const fs   = require('fs');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildModeration,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember],
  allowedMentions: { parse: ['users', 'roles'], repliedUser: false }
});

client.commands = new Collection();
client.cooldowns = new Collection();

// ─── Komutları Yükle ───────────────────────────────────────────────────────
const cmdPath  = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(cmdPath).filter(f => f.endsWith('.js'))) {
  const cmd = require(path.join(cmdPath, file));
  if (cmd.data && cmd.execute) {
    client.commands.set(cmd.data.name, cmd);
    console.log(`[BOT] Komut yüklendi: /${cmd.data.name}`);
  }
}

// ─── Eventleri Yükle ──────────────────────────────────────────────────────
const evPath = path.join(__dirname, 'events');
for (const file of fs.readdirSync(evPath).filter(f => f.endsWith('.js'))) {
  const event = require(path.join(evPath, file));
  const fn    = (...args) => event.execute(...args, client);
  event.once  ? client.once(event.name, fn) : client.on(event.name, fn);
  console.log(`[BOT] Event yüklendi: ${event.name}`);
}

function startBot() {
  client.login(process.env.DISCORD_BOT_TOKEN)
    .then(() => console.log('[BOT] ✅ Discord\'a bağlanıldı!'))
    .catch(err => console.error('[BOT] ❌ Giriş hatası:', err));
}

module.exports = { client, startBot };
