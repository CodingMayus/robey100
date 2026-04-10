const {Events, MessageFlags} = require('discord.js');

module.exports={
    name: Events.InteractionCreate,
    async execute(interaction){
        if(!interaction.isChatInputCommand()){
            return
    }
        const command = interaction.client.commands.get(interaction.commandName)
        //get command object
        if(!command){
            console.error("No command matching"+interaction.commandName+"was found");
            return;
        }
        try{
            await command.execute(interaction);
        }catch(error){
            console.error(error);
            if(interaction.replied||interaction.deferred){
                await interaction.followup({content:"There was an error while executing this command.", flags: MessageFlags.Ephemeral})
                //ephemeral only u can see it.
                //discord only allows bots to reply once, the rest has to be follow ups :O
            }else{
                await interaction.reply({content:"There was an error while executing this command unfortunately... Please tell @knowmayus to lock the fuck in.", flags: MessageFlags.Ephemeral})
            }
        }

}
};