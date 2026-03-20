const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    // Cooldown kontrolü
    const { cooldowns } = client;
    if (!cooldowns.has(command.data.name)) cooldowns.set(command.data.name, new Map());
    const now       = Date.now();
    const timestamps = cooldowns.get(command.data.name);
    const cooldown  = (command.cooldown ?? 3) * 1000;

    if (timestamps.has(interaction.user.id)) {
      const exp  = timestamps.get(interaction.user.id) + cooldown;
      if (now < exp) {
        const secs = ((exp - now) / 1000).toFixed(1);
        return interaction.reply({
          content: `⏳ Bu komutu tekrar kullanmak için **${secs}s** beklemeniz gerekiyor.`,
          ephemeral: true
        });
      }
    }
    timestamps.set(interaction.user.id, now);
    setTimeout(() => timestamps.delete(interaction.user.id), cooldown);

    try {
      await command.execute(interaction, client);
    } catch (err) {
      console.error(`[CMD ERROR] /${interaction.commandName}:`, err);
      const errEmbed = new EmbedBuilder()
        .setColor(0xFF0000)
        .setTitle('❌ Komut Hatası')
        .setDescription('Bir hata oluştu. Lütfen tekrar deneyin.')
        .setTimestamp();

      if (interaction.deferred || interaction.replied) {
        await interaction.editReply({ embeds: [errEmbed] }).catch(() => {});
      } else {
        await interaction.reply({ embeds: [errEmbed], ephemeral: true }).catch(() => {});
      }
    }
  }
};
