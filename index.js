


const {Client, Collection, Events, GatewayIntentBits,MessageFlags } = require("discord.js")
const {init, main} =require("./test.js");
const fs= require('node:fs')
//fs (file system native node module) used for reading the command directory and identify commands

const path = require('node:path')
//helps the messy work of constructing paths and directories.

//the collection is basically a more advanced map suitable for discord stuff


const {token} = require('./config.json')


//create a client instance where the discord bot logs in
const client = new Client({intents: [GatewayIntentBits.Guilds]});

// client.once(Events.ClientReady, ReadyClient=>{
//     console.log(`Ready! Logged in as ${ReadyClient.user.tag}`)
// })


//events manager ( loads them all in)
const eventFoldersPath = path.join(__dirname,'events')
const eventFiles = fs.readdirSync(eventFoldersPath).filter(file=>file.endsWith('.js'));
for (const file of eventFiles){
    const filePath = path.join(eventFoldersPath,file);
    const event = require(filePath);
    if(event.once){
        //execute immediately
        client.once(event.name,(...args)=>event.execute(...args));
    }else{
        client.on(event.name,(...args)=>event.execute(...args));
    }
}

client.login(token)

//command manager ( loads them all in)

client.commands = new Collection();

const foldersPath = path.join(__dirname,'commands')
const commandFolders = fs.readdirSync(foldersPath)

for(const folder of commandFolders){
    const commandsPath =path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for(file of commandFiles){
        const filePath = path.join(commandsPath,file);
        const command = require(filePath);
        //set a new element in the collection with the "command":"value of export when run as the exported module.", for each comand.
        if('data' in command && 'execute' in command ){
            client.commands.set(command.data.name, command)
        }else{
            console.log(
        `CAREFUL!   The command at ${filePath} is missing a "data" or "execute" property.`
            );
        }
    }
}

// //when the command is called
// client.on(Events.InteractionCreate, async interaction =>{
//     if(!interaction.isChatInputCommand()){
//         console.log("sorry bud, but only slash commands.");
//         return; 
//     }

//     console.log(interaction)
//     //theres enough info in the interaction object to dynamically retrieve all the code and execute.
    
//     const command = interaction.client.commands.get(interaction.commandName);
//     if(!command){
//         console.error(`No command matching ${interaction.commandName} found.`)
//         return;
//     }
//     try{
//         await command.execute(interaction);
//     }
//     catch(err){
//         if(interaction.replied||interaction.deferred){
//             await interaction.followUp({content:"There was an error.", flags: MessageFlags.Ephemeral})
//         }else{
//             await interaction.followUp({content:" ereht saw na rorre. trap owt", flags: MessageFlags.Ephemeral});
//         }
//     }
// })



// init();
// main(client);    