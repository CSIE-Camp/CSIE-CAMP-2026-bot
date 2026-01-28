const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('List all available commands and their descriptions'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0xFFAA00)
      .setTitle('🤖 Bot Commands')
      .setDescription('Here are all the available commands:')
      .addFields(
        { 
          name: '/ping', 
          value: 'Check the bot\'s latency and responsiveness', 
          inline: false 
        },
        { 
          name: '/info', 
          value: 'Get general information about CSIE CAMP 2026', 
          inline: false 
        },
        { 
          name: '/schedule [day]', 
          value: 'View the camp schedule. Optionally specify a day (1 or 2)', 
          inline: false 
        },
        { 
          name: '/help', 
          value: 'Show this help message', 
          inline: false 
        }
      )
      .setTimestamp()
      .setFooter({ text: 'CSIE CAMP 2026 Bot' });

    await interaction.reply({ embeds: [embed] });
  },
};
