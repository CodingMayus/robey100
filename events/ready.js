const {Events, ActivityType} = require('discord.js')
const {main}= require('../test')
module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
     await client.user.setPresence({
            status: 'online',
            activities: [{
                name: 'the sniper was not the play guys.',
                type: ActivityType.Playing // ✅ not the string "PLAYING"
            }]
        });
        console.log(`Ready! Logged in as ${client.user.tag}`);
        // Ensure init() finishes before main()
        // await init();
    //    await init();
        await main(client);
        
    }
}
