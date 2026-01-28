require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Validate environment variables
if (!process.env.DISCORD_TOKEN) {
  console.error('❌ Error: DISCORD_TOKEN is not defined in .env file');
  process.exit(1);
}

if (!process.env.CLIENT_ID) {
  console.error('❌ Error: CLIENT_ID is not defined in .env file');
  process.exit(1);
}

const commands = [];

// Load all command files
const commandsPath = path.join(__dirname, 'commands');

if (!fs.existsSync(commandsPath)) {
  console.error('❌ Error: commands directory not found');
  process.exit(1);
}

const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  
  if ('data' in command && 'execute' in command) {
    commands.push(command.data.toJSON());
    console.log(`✓ Loaded command: ${command.data.name}`);
  } else {
    console.log(`⚠ Warning: The command at ${filePath} is missing required "data" or "execute" property.`);
  }
}

// Construct and prepare an instance of the REST module
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

// Deploy commands
(async () => {
  try {
    console.log(`\nStarted refreshing ${commands.length} application (/) commands.`);

    let data;
    
    if (process.env.GUILD_ID) {
      // Deploy to a specific guild (faster for testing)
      data = await rest.put(
        Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
        { body: commands },
      );
      console.log(`✓ Successfully deployed ${data.length} commands to guild ${process.env.GUILD_ID}`);
    } else {
      // Deploy globally (takes up to an hour)
      data = await rest.put(
        Routes.applicationCommands(process.env.CLIENT_ID),
        { body: commands },
      );
      console.log(`✓ Successfully deployed ${data.length} commands globally`);
      console.log('Note: Global commands may take up to an hour to appear');
    }
  } catch (error) {
    console.error('❌ Error deploying commands:', error);
  }
})();
