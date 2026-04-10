const getFirstUpdateTime = require('./getFirst.js');
const { getAllSubPlaces,getUniverseId,getSubplaceInfo,getUniUpdateTime} = require('../test');
const {getBadgeImage,getBadgeInfo} = require(`../badgeFunctions.js`);
const Delete = require(`../db2/delete.js`);
const Update = require('../db2/update');
const getFirstAwardNumber = require(`../db2/getFirst`);
const InsertBadge = require(`../db2/insert`);
(async () => {
//     const uniid = await getUniverseId(5438861164);
//     // console.log(uniid);
//  const universeName  = (await getUniUpdateTime(uniid)).displayName;
//  console.log(universeName);
const badge_id = 2674725331988212;
const image_link = await getBadgeImage(badge_id);//cosemic purposes only.
// console.log(image_link)
const data = await getBadgeInfo(badge_id);
const awardCount = data.awardCount;
const name = data.name;
const game_name = data.gameName;
const game_id = data.gameId;
console.log(game_name   )
await InsertBadge(badge_id, name, awardCount, image_link);
    // const shit = await getAllSubPlaces(uniid);
    // // console.log(shit);
    // for(shits of shit){
    //     //console.log(shits);
    //     // console.log(await getSubplaceInfo(shits.id, uniid));
    //     const poop = await getSubplaceInfo(shits.id);
    //     console.log(poop);
    //     console.log(poop);
    // }

    //   const res = await fetch(`https://develop.roblox.com/v1/universes/${uniid}/places`, {
    //     headers: { "x-api-key": "dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E=" }
    // });
    // const data = await res.json();
    // console.log(data);

// for(let i  = 0;i<150;i++){
//     const poop= await getUniverseId(5438861164);
//     console.log(poop);
// }
})();