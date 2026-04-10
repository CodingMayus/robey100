const {SlashCommandBuilder} = require('discord.js')

module.exports=
{
data: new SlashCommandBuilder().setName("server").setDescription("Outputs the information of the server this command was called from."),
async execute(interaction){
    await interaction.reply(`This server, ${interaction.guild.name}, has ${interaction.guild.memberCount} members.`);
}
};