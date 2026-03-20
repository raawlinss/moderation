const { EmbedBuilder } = require('discord.js');
const db = require('../../database/db');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    const settings = db.getGuild(member.guild.id);

    // ─── Otomatik Rol ────────────────────────────────────────────
    if (settings.auto_role) {
      const role = member.guild.roles.cache.get(settings.auto_role);
      if (role) {
        await member.roles.add(role).catch(err =>
          console.error('[AUTO-ROLE] Rol verilemedi:', err.message)
        );
      }
    }

    // ─── Hoşgeldin Mesajı ────────────────────────────────────────
    if (settings.welcome_channel) {
      const channel = member.guild.channels.cache.get(settings.welcome_channel);
      if (!channel) return;

      const msg = (settings.welcome_message || 'Hoş geldin {user}! 🎉')
        .replace('{user}',         member.toString())
        .replace('{username}',     member.user.username)
        .replace('{server}',       member.guild.name)
        .replace('{membercount}',  member.guild.memberCount.toString());

      const embed = new EmbedBuilder()
        .setColor(0x5865F2)
        .setTitle('👋 Yeni Üye!')
        .setDescription(msg)
        .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
        .addFields({
          name: '📊 Üye Sayısı',
          value: `${member.guild.memberCount}. üye`,
          inline: true
        })
        .setTimestamp();

      await channel.send({ embeds: [embed] }).catch(() => {});
    }
  }
};
