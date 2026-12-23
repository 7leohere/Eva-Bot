const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const GUILD_ID = '1527626672340205598';
const CHANNEL_ID = '1577286947356016690';
const TOKEN = process.env.DISCORD_TOKEN;

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

function connectToVoice() {
  const guild = client.guilds.cache.get(GUILD_ID);
  if (!guild) {
    console.log('لم يتم العثور على السيرفر، تأكد من GUILD_ID');
    return;
  }

  const channel = guild.channels.cache.get(CHANNEL_ID);
  if (!channel || !channel.isVoiceBased()) {
    console.log('لم يتم العثور على الروم الصوتي، تأكد من CHANNEL_ID');
    return;
  }

  joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: true,
    selfMute: false
  });
}

client.once('ready', () => {
  console.log(`تم تسجيل الدخول باسم ${client.user.tag}`);
  connectToVoice();
  setInterval(connectToVoice, 30000);
});

client.login(TOKEN);
