const {SlashCommandBuilder} = require('discord.js');
const DeleteBadge = require(`../../db2/delete`);

module.exports = {
    data: new SlashCommandBuilder()
        .setName('removebadge')
        .setDescription('With the badge id, remove a tracked badge.')
        .addIntegerOption(option =>
            option
                .setName('badge_id')
                .setDescription('Enter the badge id of the badge you want to track.')
                .setRequired(true)
        ),
    async execute(interaction) {
        const badge_id = interaction.options.getInteger('badge_id');
        await interaction.deferReply();
        // await interaction.reply(`Deleting the badge, ${badge_id}`);
        try{
        await DeleteBadge(badge_id);
        await interaction.editReply(`Successfully deleted!`);
        }catch(err){
        await interaction.editReply(`Unsuccessfully deleted!:()`);
        }
    }
};