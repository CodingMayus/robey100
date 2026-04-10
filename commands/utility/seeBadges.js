// const { SlashCommandBuilder } = require('discord.js');
// const getAllBadges = require('../../db2/getAll'); // Adjust path to match your project

// module.exports = {
//     data: new SlashCommandBuilder()
//         .setName('seebadges')
//         .setDescription('Returns all the badges currently being tracked'),

//     async execute(interaction) {
//         await interaction.reply('Fetching tracked badges...');

//         const data = await getAllBadges();

//         if (!data || data.length === 0) {
//             await interaction.followUp({ content: 'No badges are currently being tracked.' });
//             return;
//         }

//         // Format badge entries
//         const badgeEntries = data.map((badge, idx) => {
//             const id = badge.id;
//             const name = badge.name || 'Unknown Badge';
//             const gameName = badge.gameName || 'Unknown Game';
//             const awarded = badge.awarded ?? '???';
//             const link = `https://www.roblox.com/badges/${id}`;
//             return `${idx + 1}. **${name}** *(Game: ${gameName})* — [Link](${link}) — 🏅 Awarded: ${awarded}`;
//         });

//         // Send in chunks (Discord message limit)
//         const MAX_CHARS = 1900;
//         let buffer = '';

//         for (const entry of badgeEntries) {
//             if ((buffer + entry + '\n').length > MAX_CHARS) {
//                 await interaction.followUp({ content: `**Tracked Badges:**\n${buffer}` });
//                 buffer = '';
//             }
//             buffer += entry + '\n';
//         }

//         if (buffer.length > 0) {
//             await interaction.followUp({ content: `**Tracked Badges:**\n${buffer}` });
//         }
//     }
// };
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const getAllBadges = require('../../db2/getAll'); // Adjust path if needed

module.exports = {
    data: new SlashCommandBuilder()
        .setName('seebadges')
        .setDescription('Returns all the badges currently being tracked'),

    async execute(interaction) {
        await interaction.reply('Fetching tracked badges...');

        const data = await getAllBadges();
        console.log(data);
        if (!data || data.length === 0) {
            await interaction.followUp({ content: 'No badges are currently being tracked.' });
            return;
        }

        const embeds = data.map((badge, idx) => {
            const id = badge.id;
            const name = badge.name || 'Unknown Badge';
            const gameName = badge.gameName || 'Unknown Game';
            let gameId = badge.gameId || 'ERROR NO ID FOUND';
            if (typeof gameId === 'string' && gameId.endsWith('.0')) {
                gameId = gameId.slice(0, -2);
            }
            if (typeof gameId === 'number') {
                gameId = gameId.toString().replace(/\.0$/, '');
            }
            const awarded = badge.awarded ?? '???';
            const image = badge.image_link || null;
            const badgeUrl = `https://www.roblox.com/badges/${id}`;
            const gameUrl = gameId !== 'ERROR NO ID FOUND'
            ? `https://www.roblox.com/games/${gameId}`
            : null;

            const embed = new EmbedBuilder()
            .setTitle(`${idx + 1}. ${name}`)
            .setURL(badgeUrl)
            .setDescription(
                `🏅 **Awarded:** ${awarded}\n` +
                `🎮 **Game:** ${gameName}` +
                (gameUrl ? ` ([Go to Game](${gameUrl}))` : '')
            )
            .setColor(0x00BFFF);

            if (image) embed.setThumbnail(image);

            return embed;
        });

        // Send in batches of 10 (Discord max)
        const chunkSize = 10;
        for (let i = 0; i < embeds.length; i += chunkSize) {
            const chunk = embeds.slice(i, i + chunkSize);
            await interaction.followUp({ embeds: chunk });
        }
    }
};
