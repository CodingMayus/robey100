const {SlashCommandBuilder} = require('discord.js')
const Delete = require('../../db/delete');
const Update = require('../../db/update');
const FetchUpdateTime = require(`../../db/getFirst`);
const InsertPlace = require(`../../db/insert`);
const {getAllSubPlaces, getSubplaceInfo, getUniverseId} = require(`../../test`);

module.exports={
    data: new SlashCommandBuilder().setName("removegame").setDescription("Use /removegame [placeid] to removes the game from being tracked.").addIntegerOption(option => option.setName('place_id').setDescription('Add the desired place_id to be removed.').setRequired(true)),
    // async execute(interaction){
    //   await  interaction.reply("This game will be removed shortly.");
    //   const place_id = interaction.options.getInteger('place_id');

    //   const universeId = getUniverseId(place_id);
    //   const subplaces = getAllSubPlaces(universeId);
    //   for(subplace of subplaces){
    //     Delete(subplace);
    //   }
  
    //      //remove script is more complicated than i thought, cause it gotta remove all the subplaces.
    //   //alrgiht/

    //   await interaction.followUp("Successfully deleted !");

    //     //add removal script here from the SQLLITE database.
   



    // }   
    async execute(interaction) {
    const place_id = interaction.options.getInteger('place_id');

    await interaction.deferReply(); // defers the reply to avoid timeout

    try {
        const universeId = await getUniverseId(place_id); // ✅ await needed
        const subplaces = await getAllSubPlaces(universeId); // ✅ await needed

        for (const subplace of subplaces) { // ✅ use `const`
            await Delete(subplace.id); // ✅ assume Delete takes subplace id
        }

        await interaction.editReply("Successfully deleted!");
    } catch (err) {
        console.error(err);
        await interaction.editReply("Failed to delete the game.");
    }
}

}