const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Get information about CSIE CAMP 2026'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x0099FF)
      .setTitle(config.campInfo.name)
      .setDescription(config.campInfo.description)
      .addFields(
        { name: '📅 Dates', value: config.campInfo.dates, inline: true },
        { name: '📍 Location', value: config.campInfo.location, inline: true }
      )
      .setTimestamp()
      .setFooter({ text: 'CSIE CAMP 2026 Bot' });

    await interaction.reply({ embeds: [embed] });
  },
};
