"""
CSIE-CAMP-2026 Discord Bot

進入點：讀取 .env 的 DISCORD_TOKEN，啟動 bot 並註冊 slash 指令。
"""
import os

import discord
from discord import app_commands
from dotenv import load_dotenv

load_dotenv()

DISCORD_TOKEN = os.getenv("DISCORD_TOKEN")
GUILD_ID = os.getenv("GUILD_ID")  # 選填，用來加快 slash 同步

if not DISCORD_TOKEN:
    raise RuntimeError("請在 .env 設定 DISCORD_TOKEN")

intents = discord.Intents.default()
client = discord.Client(intents=intents)
tree = app_commands.CommandTree(client)


# --- Slash 指令範例 ---

@tree.command(name="ping", description="檢查延遲（ms）")
async def ping(interaction: discord.Interaction) -> None:
    latency_ms = round(client.latency * 1000)
    await interaction.response.send_message(f"🏓 Pong! 延遲 {latency_ms} ms")


@tree.command(name="hello", description="和機器人打招呼")
async def hello(interaction: discord.Interaction) -> None:
    await interaction.response.send_message(f"你好，{interaction.user.mention}！")


# --- 事件 ---

@client.event
async def on_ready() -> None:
    if GUILD_ID:
        guild = discord.Object(id=int(GUILD_ID))
        await tree.sync(guild=guild)
        print(f"Slash 指令已同步至伺服器 ID: {GUILD_ID}")
    else:
        await tree.sync()
        print("Slash 指令已同步至全域（約 1 小時內生效）")
    print(f"Bot 已上線：{client.user} (ID: {client.user.id})")


def main() -> None:
    client.run(DISCORD_TOKEN)


if __name__ == "__main__":
    main()
