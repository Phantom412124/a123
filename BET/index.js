const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

const TOKEN = "MTM4MTI0NDgxMDAzOTM5ODQ1MA.G_sFdK.rU5wXNoBdTn68VXxeJzhZMgcPi1nYk7aNbZ0K0"; // ide a bot token
const CHANNEL_ID = "1392940492026548376"; // csak ebben a csatornában működjön
const ROLE_ID = "1411313819774357564"; // Admin Kadét rang ID

client.on("messageCreate", async (message) => {
  // Ha bot írja, hagyjuk figyelmen kívül
  if (message.author.bot) return;

  // Csak a megadott csatornában figyeljen
  if (message.channel.id !== CHANNEL_ID) return;

  // Ellenőrizzük hogy tartalmazza-e az "elfogadva" szót és pingelt tagot
  if (message.content.toLowerCase().includes("elfogadva") && message.mentions.members.size > 0) {
    const member = message.mentions.members.first();
    const role = message.guild.roles.cache.get(ROLE_ID);

    if (!role) {
      return message.reply("Nem találom a megadott rangot!");
    }

    try {
      await member.roles.add(role);
      message.reply(`${member} megkapta a(z) **${role.name}** rangot! ✅`);
    } catch (err) {
      console.error(err);
      message.reply("Hiba történt a rang kiosztásakor.");
    }
  }
});

client.login(TOKEN);
