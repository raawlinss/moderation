const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { logMod } = require('../utils/modLog');

const DURATIONS = {
  '60s':  60,
  '5m':   300,
  '10m':  600,
  '30m':  1800,
  '1h':   3600,
  '6h':   21600,
  '12h':  43200,
  '1g':   86400,
  '3g':   259200,
  '7g':   604800,
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Bir üyeyi susturur (Discord Timeout)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .setDMPermission(false)
    .addUserOption(o => o.setName('kullanici').setDescription('Susturulacak kullanıcı').setRequired(true))
    .addStringOption(o => o
      .setName('sure')
      .setDescription('Susturma süresi')
      .setRequired(true)
      .addChoices(
        { name: '60 Saniye',  value: '60s' },
        { name: '5 Dakika',   value: '5m'  },
        { name: '10 Dakika',  value: '10m' },
        { name: '30 Dakika',  value: '30m' },
        { name: '1 Saat',     value: '1h'  },
        { name: '6 Saat',     value: '6h'  },
        { name: '12 Saat',    value: '12h' },
        { name: '1 Gün',      value: '1g'  },
        { name: '3 Gün',      value: '3g'  },
        { name: '7 Gün',      value: '7g'  },
      ))
    .addStringOption(o => o.setName('sebep').setDescription('Susturma sebebi')),

  async execute(interaction) {
    const target = interaction.options.getMember('kullanici');
    const sure   = interaction.options.getString('sure');
    const reason = interaction.options.getString('sebep') || 'Sebep belirtilmedi';
    const secs   = DURATIONS[sure];

    if (!target)           return interaction.reply({ content: '❌ Kullanıcı bulunamadı.', ephemeral: true });
    if (!target.moderatable) return interaction.reply({ content: '❌ Bu kullanıcıyı susturamam.', ephemeral: true });
    if (target.id === interaction.user.id) return interaction.reply({ content: '❌ Kendinizi susturmak?', ephemeral: true });

    await interaction.deferReply();
    await target.timeout(secs * 1000, `${interaction.user.tag}: ${reason}`);

    const embed = new EmbedBuilder()
      .setColor(0xFFAA00)
      .setTitle('🔇 Kullanıcı Susturuldu')
      .setThumbnail(target.user.displayAvatarURL())
      .addFields(
        { name: 'Kullanıcı', value: `${target.user.tag}\n\`${target.id}\``, inline: true },
        { name: 'Moderatör', value: interaction.user.tag, inline: true },
        { name: 'Süre', value: sure, inline: true },
        { name: 'Sebep', value: reason }
      )
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
    await logMod(interaction.guild, 'MUTE', target.user, interaction.user, reason, `Süre: ${sure}`);
  }
};
