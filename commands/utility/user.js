const {SlashCommandBuilder}= require('discord.js')


module.exports={
    data: new SlashCommandBuilder().setName('users').setDescription("Check the user who sent this command.  A tutorial."),
    async execute(interaction){
        //interaction.user = representing the User that ran this command.
        //interaction.member = represents the GuildMember Object, which represents the server 
        await interaction.reply(`This command was run by: ${interaction.user}, who joined this server on ${interaction.member.joinedAt}.`);
    }
}