# CSIE-CAMP-2026-bot

A Discord bot for CSIE CAMP 2026 to help manage camp activities, provide information, and engage with participants.

## Features

- 📊 **Camp Information**: Get details about the camp dates, location, and description
- 📅 **Schedule Management**: View the complete camp schedule or specific days
- 🏓 **Ping Command**: Check bot responsiveness and latency
- ❓ **Help Command**: List all available commands

## Prerequisites

Before you begin, ensure you have:
- [Node.js](https://nodejs.org/) (v16.9.0 or higher)
- npm (comes with Node.js)
- A Discord account
- A Discord server where you have admin permissions

## Setup Instructions

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to the "Bot" tab and click "Add Bot"
4. Under the bot's username, click "Reset Token" and copy your bot token (keep it secret!)
5. Enable the following Privileged Gateway Intents:
   - Message Content Intent
   - Server Members Intent (if needed)
6. Go to the "OAuth2" > "General" tab and copy your Client ID

### 2. Invite the Bot to Your Server

1. In the Developer Portal, go to "OAuth2" > "URL Generator"
2. Select the following scopes:
   - `bot`
   - `applications.commands`
3. Select the following bot permissions:
   - Send Messages
   - Use Slash Commands
   - Embed Links
   - Read Message History
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

### 3. Configure the Bot

1. Clone this repository:
   ```bash
   git clone https://github.com/CSIE-Camp/CSIE-CAMP-2026-bot.git
   cd CSIE-CAMP-2026-bot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Edit the `.env` file and fill in your bot credentials:
   ```env
   DISCORD_TOKEN=your_bot_token_here
   CLIENT_ID=your_client_id_here
   GUILD_ID=your_guild_id_here
   ```

   To get your Guild ID (Server ID):
   - Enable Developer Mode in Discord (Settings > Advanced > Developer Mode)
   - Right-click your server icon and select "Copy ID"

### 4. Deploy Slash Commands

Deploy the commands to your Discord server:
```bash
npm run deploy
```

### 5. Start the Bot

Run the bot:
```bash
npm start
```

You should see a message indicating the bot is logged in and ready!

## Available Commands

| Command | Description |
|---------|-------------|
| `/ping` | Check the bot's latency and responsiveness |
| `/info` | Get general information about CSIE CAMP 2026 |
| `/schedule [day]` | View the camp schedule (optionally specify day 1 or 2) |
| `/help` | Display all available commands |

## Configuration

The bot's camp information and schedule can be customized in `config.json`:

```json
{
  "campInfo": {
    "name": "CSIE CAMP 2026",
    "description": "Computer Science and Information Engineering Camp",
    "dates": "TBD",
    "location": "TBD"
  },
  "schedule": [...]
}
```

Update this file with your actual camp details.

## Project Structure

```
CSIE-CAMP-2026-bot/
├── commands/           # Slash command files
│   ├── ping.js
│   ├── info.js
│   ├── schedule.js
│   └── help.js
├── config.json        # Camp configuration
├── index.js           # Main bot file
├── deploy-commands.js # Command deployment script
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variables template
└── README.md          # This file
```

## Troubleshooting

### Bot doesn't respond to commands
- Make sure you ran `npm run deploy` to register the slash commands
- Check that the bot has the necessary permissions in your server
- Verify your `.env` file has the correct token and IDs

### Commands not showing up
- Guild commands appear instantly, global commands can take up to an hour
- Make sure you included a `GUILD_ID` in your `.env` for faster testing

### Bot goes offline
- Check your console for error messages
- Ensure your `DISCORD_TOKEN` is valid
- Verify you have a stable internet connection

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC
