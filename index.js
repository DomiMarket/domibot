require("dotenv").config();
const { Client, GatewayIntentBits, Collection, Events } = require("discord.js");
const fs = require("fs");
const path = require("path");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});

// Cargar comandos
client.commands = new Collection();
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    client.commands.set(command.data.name, command);
}

// Evento cuando un comando es usado
client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        await interaction.reply({
            content: "❌ Hubo un error ejecutando este comando.",
            ephemeral: true,
        });
    }
});

// ✔ BOT LISTO + ROTACIÓN DE ESTADOS
client.on("ready", () => {
    console.log(`Bot listo como: ${client.user.tag}`);

    // 🎉 MENSAJES QUE VAN CAMBIANDO
    const statuses = [
        "🔥 Los mejores recursos MTA",
        "🛒 Compra seguro en DomiMarket",
        "⚡ Calidad garantizada",
        "💙 Soporte 24/7",
        "🌎 Servimos a toda Latinoamérica",
        "⭐ Gracias por preferirnos"
    ];

    let i = 0;
    setInterval(() => {
        client.user.setActivity(statuses[i], { type: 3 }); // 3 = WATCHING (Viendo)
        i = (i + 1) % statuses.length;
    }, 5000); // Cambia cada 5 segundos
});

client.login(process.env.TOKEN);
