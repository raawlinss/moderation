const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { logMod } = require('../utils/modLog');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('temizle')
    .setDescription('Kanaldan mesaj siler')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .setDMPermission(false)
    .addIntegerOption(o => o
      .setName('adet')
      .setDescription('Silinecek mesaj sayısı (1-100)')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(100))
    .addUserOption(o => o.setName('kullanici').setDescription('Sadece bu kullanıcının mesajlarını sil')),

  async execute(interaction) {
    const adet    = interaction.options.getInteger('adet');
    const target  = interaction.options.getUser('kullanici');

    await interaction.deferReply({ ephemeral: true });

    let deleted = 0;

    if (target) {
      // Belirli kullanıcının mesajlarını sil
      const fetched = await interaction.channel.messages.fetch({ limit: 100 });
      const filtered = fetched.filter(m =>
        m.author.id === target.id &&
        (Date.now() - m.createdTimestamp) < 14 * 24 * 60 * 60 * 1000
      ).first(adet);

      const result = await interaction.channel.bulkDelete(filtered, true).catch(() => null);
      deleted = result ? result.size : 0;
    } else {
      const result = await interaction.channel.bulkDelete(adet, true).catch(() => null);
      deleted = result ? result.size : 0;
    }

    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('🗑️ Mesajlar Silindi')
      .addFields(
        { name: 'Silinen', value: `${deleted} mesaj`, inline: true },
        { name: 'Kanal', value: `${interaction.channel}`, inline: true },
        { name: 'Moderatör', value: interaction.user.tag, inline: true }
      )
      .setTimestamp();

    if (target) embed.addFields({ name: 'Kullanıcı', value: target.tag });

    await interaction.editReply({ embeds: [embed] });
    await logMod(interaction.guild, 'PURGE', { id: interaction.channel.id, tag: `#${interaction.channel.name}` },
      interaction.user, `${deleted} mesaj silindi`, target ? `Kullanıcı: ${target.tag}` : '');
  }
};
