const {
  Client,
  GatewayIntentBits,
  ActivityType,
  SlashCommandBuilder,
  Routes
} = require('discord.js');

const { REST } = require('@discordjs/rest');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', async () => {
  console.log(`Conectado como ${client.user.tag}`);

  client.user.setActivity('/modrinth | MineDrive', {
    type: ActivityType.Playing
  });

  const commands = [
    new SlashCommandBuilder()
      .setName('modrinth')
      .setDescription('Mod link')
      .toJSON()
  ];

  const rest = new REST({ version: '10' }).setToken(TOKEN);

  await rest.put(
    Routes.applicationCommands(CLIENT_ID),
    { body: commands }
  );

  console.log('Slash command listo');
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'modrinth') {
    await interaction.reply({
      content: 'https://modrinth.com/mod/minedrive-fabric',
      ephemeral: true
    });
  }
});

client.login(TOKEN);