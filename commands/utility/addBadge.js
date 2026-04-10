const {SlashCommandBuilder} = require('discord.js');
const Delete = require('../../db2/delete');
const Update = require('../../db2/update');
const getFirstAwardNumber = require(`../../db2/getFirst`);
const InsertBadge = require(`../../db2/insert`);
const  {getBadgeImage,getBadgeInfo} =require(`../../badgeFunctions`);









module.exports = {
    data: new SlashCommandBuilder()
        .setName(`addbadge`)
        .setDescription(`Add a badge to track! Tracks the award number.`)
        .addIntegerOption(option =>
            option
                .setName('badge_id')
                .setRequired(true)
                .setDescription(`The badge_id of the badge to be tracked.`)
        ),
    async execute(interaction) {
            const badge_id = interaction.options.getInteger(`badge_id`);
        await interaction.reply(`Adding badge, ${badge_id}`);

               if(await getFirstAwardNumber(badge_id)){
                    //theres something in there and thus it exists.
        await interaction.followUp('Already added BRUH');
                                    return;
                                    
                            }else{
const image_link = await getBadgeImage(badge_id);//cosemic purposes only.
const data = await getBadgeInfo(badge_id);
console.log(data);
const awardCount = data.awardCount;
const name = data.name;
const game_name = data.gameName;
const game_id = data.gameId;
console.log(game_name);
console.log(game_id);
await InsertBadge(badge_id, name, awardCount, image_link, game_name, game_id);
interaction.followUp(`Added the badge, ${name} from ${game_name} (*https://www.roblox.com/games/${game_id}*)  successfully— I think :D!`)
return;
    }
}
}