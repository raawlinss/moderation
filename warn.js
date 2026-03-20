const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const db = require('../../database/db');
const { logMod } = require('../utils/modLog');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Bir üyeyi sunucudan yasaklar')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false)
    .addUserOption(o => o.setName('kullanici').setDescription('Yasaklanacak kullanıcı').setRequired(true))
    .addStringOption(o => o.setName('sebep').setDescription('Yasaklama sebebi'))
    .addIntegerOption(o => o.setName('gun').setDescription('Mesaj silme süresi (gün, 0-7)').setMinValue(0).setMaxValue(7)),

  async execute(interaction) {
    const target = interaction.options.getMember('kullanici');
    const reason = interaction.options.getString('sebep') || 'Sebep belirtilmedi';
    const days   = interaction.options.getInteger('gun') ?? 0;

    if (!target)                      return interaction.reply({ content: '❌ Kullanıcı bulunamadı.', ephemeral: true });
    if (!target.bannable)             return interaction.reply({ content: '❌ Bu kullanıcıyı yasaklayamam (rol hiyerarşisi).', ephemeral: true });
    if (target.id === interaction.user.id) return interaction.reply({ content: '❌ Kendinizi yasaklayamazsınız.', ephemeral: true });
    if (target.id === interaction.guild.ownerId) return interaction.reply({ content: '❌ Sunucu sahibini yasaklayamazsınız.', ephemeral: true });

    await interaction.deferReply();

    // DM gönder
    await target.send({
      embeds: [new EmbedBuilder()
        .setColor(0xFF0000)
        .setTitle(`🔨 ${interaction.guild.name} sunucusundan yasaklandınız`)
        .addFields({ name: 'Sebep', value: reason })
        .setTimestamp()
      ]
    }).catch(() => {});

    await target.ban({ deleteMessageSeconds: days * 86400, reason: `${interaction.user.tag}: ${reason}` });

    const embed = new EmbedBuilder()
      .setColor(0xFF0000)
      .setTitle('🔨 Kullanıcı Yasaklandı')
      .setThumbnail(target.user.displayAvatarURL())
      .addFields(
        { name: 'Kullanıcı', value: `${target.user.tag}\n\`${target.id}\``, inline: true },
        { name: 'Moderatör', value: `${interaction.user.tag}`, inline: true },
        { name: 'Sebep', value: reason },
        { name: 'Mesaj Silme', value: `${days} gün`, inline: true }
      )
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
    await logMod(interaction.guild, 'BAN', target.user, interaction.user, reason, `${days} gün mesaj silme`);
  }
};
