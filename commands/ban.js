const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ban")
        .setDescription("Banea a un usuario")
        .addUserOption(option =>
            option.setName("usuario")
            .setDescription("El usuario a banear")
            .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction) {
        const user = interaction.options.getUser("usuario");
        const member = await interaction.guild.members.fetch(user.id);

        await member.ban();
        await interaction.reply(`🚫 Usuario **${user.tag}** baneado correctamente.`);
    }
};
