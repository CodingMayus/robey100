const {SlashCommandBuilder} = require('discord.js');
const Delete = require('../../db/delete');
const Update = require('../../db/update');
const FetchUpdateTime = require(`../../db/getFirst`);
const InsertPlace = require(`../../db/insert`);
const {getEverythingig} = require(`../../db/getAll`);
module.exports = {
    data: new SlashCommandBuilder()
        .setName('seegames')
        .setDescription('Look at all the tracked games!'),
    async execute(interaction) {
        await interaction.reply("Alright. Hold up.");
        const data = await getEverythingig();
        if (!data || data.length === 0) {
            await interaction.followUp({ content: "No games are currently being tracked." });
            return;
        }
        // Format and sort the games
        const sortedData = data.slice().sort((a, b) => {
            const dateA = a.updatedTime ? new Date(a.updatedTime) : 0;
            const dateB = b.updatedTime ? new Date(b.updatedTime) : 0;
            return dateB - dateA;
        });

        // Split the list into chunks to avoid Discord message limits (e.g., 2000 chars)
        const chunkArray = (arr, size) => {
            const result = [];
            for (let i = 0; i < arr.length; i += size) {
                result.push(arr.slice(i, i + size));
            }
            return result;
        };

        // Format each game entry
        const gameEntries = sortedData.map((game, idx) => {
            const id = game.id;
            const name = game.name || "Unknown Name";
            const date = game.updatedTime;
            let timestamp = null;
            if (date) {
                const cleanDate = date.length > 19 ? date.slice(0, 19) + "Z" : date;
                timestamp = Math.floor(new Date(cleanDate).getTime() / 1000);
            }
            const formattedDate = timestamp
                ? `<t:${timestamp}:F>`
                : "No date";
            return `${idx + 1}. ${name}: *https://www.roblox.com/games/${id}* (${formattedDate})`;
        });

        // Discord embed fields have a 1024 char limit, messages have 2000 char limit
        // We'll send the list in multiple followUp messages if needed
        const MAX_CHARS = 1900; // leave room for formatting
        let buffer = "";
        for (const entry of gameEntries) {
            if ((buffer + entry + "\n").length > MAX_CHARS) {
                await interaction.followUp({ content: `**Tracked Games:**\n${buffer}` });
                buffer = "";
            }
            buffer += entry + "\n";
        }
        if (buffer.length > 0) {
            await interaction.followUp({ content: `**Tracked Games:**\n${buffer}` });
        }
    }
}