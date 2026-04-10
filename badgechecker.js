const sqlite3 = require('sqlite3');
const {getBadgeInfo} = require(`./badgeFunctions`);
const Delete = require('./db2/delete');
const Update = require('./db2/update');
const getFirstAwardNumber = require(`./db2/getFirst`);
const getAll = require(`./db2/getAll`)
const {EmbedBuilder} = require(`discord.js`);
const InsertBadge = require(`./db2/insert`);
let badgesToCheck=[2350908833250990];

const init = async()=>{
    const response = await getAll();
    badgesToCheck = response.map(badgeid => badgeid.id);
    console.log(response);
}
const main = async(client)=>{
    const channel = await client.channels.fetch("1391814356538491011");
// setInterval(async function() {

await init();
    for (const badge of badgesToCheck) {
        const prevBadgeInfo = await getFirstAwardNumber(badge);
        const image_link = prevBadgeInfo.image_link;
        const prevCnt = prevBadgeInfo.awarded;
        const badgeInfo = await getBadgeInfo(badge);
        const newCnt = badgeInfo.awardCount;
        const name = badgeInfo.name || "the badge";
        const gameName = badgeInfo.gameName || "the game";
        const gameId = badgeInfo.gameId || "0";
        console.log(`badge: ${badge}, prevCnt: ${prevCnt}, newCnt: ${newCnt}, difference: ${newCnt - prevCnt}, name: ${name}, gameName: ${gameName}, gameId: ${gameId}, image_link: ${image_link}`);
        if (prevCnt != newCnt) {
            console.log(`BADGE COUNT CHANGE: https://www.roblox.com/badges/${badge}`);
            const difference = newCnt - prevCnt;
            const embed = new EmbedBuilder()
                .setColor(0x00FFFFFF)
                .setTitle(`Badge Count Updated`)
                .setURL(`https://www.roblox.com/badges/${badge}`)
                .addFields(
                    { name: `Old Award Count`, value: prevCnt.toString(), inline: true },
                    { name: `New Award Count`, value: newCnt.toString(), inline: true },
                    { name: `Difference`, value: (difference > 0 ? `+${difference}` : `${difference}`), inline: true }
                )
                .setDescription(`Someone got ${name} from the [${gameName}](https://www.roblox.com/games/${gameId}). Go to the [HATCH](https://www.roblox.com/games/98209635344835/The-Hatch)`)
                .setTimestamp()
                .setFooter({ text: 'The Hatch Bros' }).setThumbnail(image_link);

            await channel.send({ embeds: [embed] });
            Update(badge,newCnt);
        }
    }
// }, 20000);

console.log("Done checking badges. Now checking games :)");
}
// main();
module.exports= main;