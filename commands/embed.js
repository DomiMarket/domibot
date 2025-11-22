const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("embed")
        .setDescription("Crea un embed personalizado")
        .addStringOption(option =>
            option.setName("titulo")
            .setDescription("Título del embed")
            .setRequired(true))
        .addStringOption(option =>
            option.setName("descripcion")
            .setDescription("Descripción del embed")
            .setRequired(true)
        ),

    async execute(interaction) {
        const titulo = interaction.options.getString("titulo");
        const descripcion = interaction.options.getString("descripcion");

        const embed = new EmbedBuilder()
            .setTitle(titulo)
            .setDescription(descripcion)
            .setColor("#0099ff")
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
