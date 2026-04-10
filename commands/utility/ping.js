const {SlashCommandBuilder} = require('discord.js')


module.exports={
    data: new SlashCommandBuilder().setName('ping').setDescription("Replies with Pong.  A tutorial."),
    async   execute(interaction){
        await interaction.reply("PONG! ^-^");
    },
}

