//Helps the noobies out :D
const {SlashCommandBuilder} = require(`discord.js`);

module.exports=
    {
    data: new SlashCommandBuilder().setName("help").setDescription("Lists out the all the commands to be used with the bot."),
    async execute(interaction){
        await interaction.reply({
            embeds: [
            {
                color: 0x5865F2,
                title: "Bot Help",
                description: "This bot is simple to use! Every 45 seconds, it tracks badges and games you've chosen.",
                fields: [
                {
                    name: "/addgame [placeid]",
                    value: "Start tracking a game. Example: `/addgame 123456789`"
                },
                {
                    name: "/addbadge [badgeid]",
                    value: "Start tracking a badge. Example: `/addbadge 987654321`"
                },
                {
                    name: "/removegame [gameid]",
                    value: "Stop tracking a game."
                },
                {
                    name: "/removebadge [badgeid]",
                    value: "Stop tracking a badge."
                },
                {
                    name: "How to find IDs",
                    value: "The `placeid` or `badgeid` is the large number in the URL:\n- Game: https://www.roblox.com/games/**place-id**/\n- Badge: https://www.roblox.com/badges/**badge-id**/"
                }
                ],
                footer: {
                text: "Need more help? Contact the @knowmayus on discord."
                }
            }
            ]
        });
    } 
}
