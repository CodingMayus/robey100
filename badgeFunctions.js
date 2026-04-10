const api_key =``;

// const getBadgeImage = async (badge_id) => {
//     const response = await fetch(`https://apis.roblox.com/legacy-game-internationalization/v1/badges/${badge_id}/icons`);
//     const data = await response.json();
//     // Find the first entry with a valid imageUrl
//     const badgeImage = data?.data?.find(entry => entry?.imageUrl);
//     const badge_image_link = badgeImage ? badgeImage.imageUrl : null;
//     return badge_image_link;
// }
const getBadgeImage = async (badge_id) => {
    const response = await fetch(`https://apis.roblox.com/legacy-game-internationalization/v1/badges/${badge_id}/icons`,
        {
                   headers: { "x-api-key": api_key }

        }
    );
    const data = await response.json();
    // console.log(data);
    // Strictly check for a non-null, non-empty imageUrl
    const badgeImage = data?.data?.find(entry => entry?.imageUrl);
    const badge_image_link = badgeImage ? badgeImage.imageUrl : null;
    return badge_image_link;
};

// const getBadgeInfo = async (badge_id) => {
//     const response = await fetch(`https://badges.roblox.com/v1/badges/${badge_id}`,
//          {
//                    headers: { "x-api-key": api_key }

//         }
//     );
//     const data = await response.json();
//     const awardCount = data.statistics.awardedCount;
//     const name = data.name;
//     const gameName = data.awardingUniverse.name;
//     const gameId = data.awardingUniverse.rootPlaceId;
//     return { awardCount, name,gameName, gameId};
// }

const getBadgeInfo = async (badge_id) => {
    const response = await fetch(`https://badges.roblox.com/v1/badges/${badge_id}`, {
        headers: { "x-api-key": api_key }
    });

    if (!response.ok) {
        console.error(`❌ Failed to fetch badge info for ${badge_id}: ${response.status}`);
        return null;
    }

    const data = await response.json();

    if (!data || typeof data !== 'object' || !data.statistics || !data.awardingUniverse) {
        console.error(`❌ Invalid or incomplete badge data for ${badge_id}:`, data);
        return null;
    }

    const awardCount = data.statistics.awardedCount;
    const name = data.name;
    const gameName = data.awardingUniverse.name;
    const gameId = data.awardingUniverse.rootPlaceId;

    return { awardCount, name, gameName, gameId };
};

module.exports ={getBadgeImage,getBadgeInfo};