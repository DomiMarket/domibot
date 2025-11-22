const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("kick")
        .setDescription("Expulsa a un usuario")
        .addUserOption(option =>
            option.setName("usuario")
            .setDescription("Usuario a expulsar")
            .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

    async execute(interaction) {
        const user = interaction.options.getUser("usuario");
        const member = await interaction.guild.members.fetch(user.id);

        await member.kick();
        await interaction.reply(`👢 Usuario **${user.tag}** expulsado.`);
    }
};
