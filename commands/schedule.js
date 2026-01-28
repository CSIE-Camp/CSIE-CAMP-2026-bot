const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('schedule')
    .setDescription('View the camp schedule')
    .addIntegerOption(option =>
      option.setName('day')
        .setDescription('Select which day to view (1 or 2)')
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(config.schedule.length)
    ),
  
  async execute(interaction) {
    const dayOption = interaction.options.getInteger('day');
    
    if (dayOption) {
      // Show specific day
      const dayIndex = dayOption - 1;
      const daySchedule = config.schedule[dayIndex];
      
      const embed = new EmbedBuilder()
        .setColor(0x00FF00)
        .setTitle(`📅 ${daySchedule.day} Schedule`)
        .setDescription('Here is the schedule for this day:')
        .setTimestamp()
        .setFooter({ text: 'CSIE CAMP 2026 Bot' });
      
      daySchedule.events.forEach(event => {
        embed.addFields({
          name: `⏰ ${event.time}`,
          value: event.activity,
          inline: false
        });
      });
      
      await interaction.reply({ embeds: [embed] });
    } else {
      // Show all days overview
      const embed = new EmbedBuilder()
        .setColor(0x00FF00)
        .setTitle('📅 Full Camp Schedule')
        .setDescription('Use `/schedule day:<number>` for detailed information about a specific day.')
        .setTimestamp()
        .setFooter({ text: 'CSIE CAMP 2026 Bot' });
      
      config.schedule.forEach((day, index) => {
        const eventList = day.events.map(e => `• ${e.time} - ${e.activity}`).join('\n');
        embed.addFields({
          name: `${day.day}`,
          value: eventList,
          inline: false
        });
      });
      
      await interaction.reply({ embeds: [embed] });
    }
  },
};
