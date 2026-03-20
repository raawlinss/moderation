const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { logMod } = require('../utils/modLog');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('Kullanıcının timeout süresini kaldırır')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .setDMPermission(false)
    .addUserOption(o => o.setName('kullanici').setDescription('Susturması kaldırılacak kullanıcı').setRequired(true))
    .addStringOption(o => o.setName('sebep').setDescription('Sebep')),

  async execute(interaction) {
    const target = interaction.options.getMember('kullanici');
    const reason = interaction.options.getString('sebep') || 'Sebep belirtilmedi';

    if (!target) return interaction.reply({ content: '❌ Kullanıcı bulunamadı.', ephemeral: true });

    if (!target.isCommunicationDisabled()) {
      return interaction.reply({ content: '❌ Bu kullanıcı zaten susturulmuş değil.', ephemeral: true });
    }

    await interaction.deferReply();
    await target.timeout(null, `${interaction.user.tag}: ${reason}`);

    const embed = new EmbedBuilder()
      .setColor(0x00FF88)
      .setTitle('🔊 Susturma Kaldırıldı')
      .setThumbnail(target.user.displayAvatarURL())
      .addFields(
        { name: 'Kullanıcı',  value: `${target.user.tag}\n\`${target.id}\``, inline: true },
        { name: 'Moderatör',  value: interaction.user.tag, inline: true },
        { name: 'Sebep',      value: reason }
      )
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
    await logMod(interaction.guild, 'UNMUTE', target.user, interaction.user, reason);
  }
};
