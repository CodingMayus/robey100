//Tracks the updates of an incoming game.

const {SlashCommandBuilder} = require('discord.js')
const Delete = require('../../db/delete');
const Update = require('../../db/update');
const getFirstUpdateTime = require(`../../db/getFirst`);
const InsertPlace = require(`../../db/insert`);

const {getAllSubPlaces, getSubplaceInfo, getUniverseId, getUniUpdateTime} = require(`../../test`);

// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = "mongodb+srv://knowmayus:6384u6q7@cluster0.octhd90.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);






//TODO:
//IMPLEMENT COOLDOWN SYSTEM.

module.exports = {
        cooldown: 1.5,
        data: new SlashCommandBuilder()
                .setName('addgame')
                .setDescription('Adds a game to track! :O')
                .addIntegerOption(option =>
                        option.setName('place_id')
                                .setDescription('The place_id of the game to add')
                                .setRequired(true)
                ),
        async execute(interaction) {
                const place_id = interaction.options.getInteger('place_id');
                if(await getFirstUpdateTime(place_id)){
                        //theres something in there and thus it exists.
                        await interaction.followUp('Already added BRUH');
                        return;
                }else{
                await interaction.reply(`Received, adding "${place_id}" and its subplaces...`);

                const universeId = await getUniverseId(place_id);
                const subplaces = await getAllSubPlaces(universeId);
                const {displayName} = await getUniUpdateTime(universeId);
                for(subplace of subplaces){ 
                        const updateTime = await getSubplaceInfo(subplace.id, universeId);
                        console.log(updateTime);
                        const subName = subplace.name;
                        // console.log(subName);
                        // console.log(updateTime);
                        await InsertPlace(subplace.id,subName,updateTime);
                }
                await interaction.followUp(`Added, ${displayName}, successfully— I think :D!`);
                        return;
                }
                // Your logic to add the game goes here
                // discord requires a response foremost before continuing.
        }

//         async execute(interaction) {
//     const place_id = interaction.options.getInteger('place_id');

//     const existing = await getFirstUpdateTime(place_id); // ✅ AWAIT THIS
//     if (existing) {
//         await interaction.reply('Already added BRUH'); // ✅ Use reply not followUp if this is the first response
//         return;
//     }

//     await interaction.deferReply(); // ✅ Tells Discord you're working on it

//     try {
//         const universeId = await getUniverseId(place_id);
//         const subplaces = await getAllSubPlaces(universeId);

//         for (const subplace of subplaces) { // ✅ Add `const`
//             const { updateTime } = await getSubplaceInfo(subplace.id, universeId); // ✅ Pass correct args
//             await InsertPlace(subplace.id, updateTime); // ✅ Insert the subplace, not the original place_id
//         }

//         await interaction.editReply(`Added successfully— I think :D!`);
//     } catch (err) {
//         console.error(err);
//         await interaction.editReply(`Something went wrong. Check logs.`);
//     }
// }

}


