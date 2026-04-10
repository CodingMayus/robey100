//     // const {ContainerBuilder, UserSelectMenuBuilder, ButtonStyle, MessageFlags}= require('discord.js');
//     const {EmbedBuilder} = require('discord.js');
    
    
    


//     const fs = require("node:fs");
//     const badgesToCheck = [""]
//     const placesToCheck = [
//         "98209635344835",
//         "8260276694",
//         "17262338236",
//         "103410145208388",
//         "90251107895288",
//         "16859146415",
//         "920587237"
//     ]
//     const subTimes= new Map();
//     const universeTimes =[]
//     //"place_id":"time"
//     //https://apis.roblox.com/universes/v1/places/PLACEID/universe
//     //https://apis.roblox.com/universes/v1/places/98209635344835/universe


//     //https://badges.roblox.com/v1/badges/{badgeId}
//     //https://apis.roblox.com/cloud/v2/universes/{universe_id}

//     // https://develop.roblox.com/v1/universes/7618901016/places



//     async function getUniverseId(input){
//         const response = await fetch(`https://apis.roblox.com/universes/v1/places/${input}/universe`,
//             {
//                 "headers":{
//                     "x-api-key":"dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
//                 }
//             }
//     );
//     const data = await response.json();
//     return data.universeId;
//     }
//     async function getUniUpdateTime(universe_id){
//     //    console.log("I got here.")
//         const response = await fetch(`https://apis.roblox.com/cloud/v2/universes/${universe_id}`,
//             {
//                 "headers":{
//                     "x-api-key":"dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
//                 }
//             }
//         )
//         const data = await response.json();
//         // console.log(`[DEBUG] getUniUpdateTime(${universe_id}) =>`, data);

//       //  console.log(data)
//         return {
//             "updateTime":data.updateTime,
//             "displayName":data.displayName
//         };
//     }

//     async function getAllSubPlaces(universeId){
//         const response = await fetch(`https://develop.roblox.com/v1/universes/${universeId}/places`,
//             {
//                 "headers":{
//                     "x-api-key":"dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
//                 }
//             }
//         )
//         const data = await response.json();

//         return data.data;
//     }

//     async function getSubplaceInfo(subplace_id, universe_id) {  
//         const response = await fetch(
//             `https://apis.roblox.com/cloud/v2/universes/${universe_id}/places/${subplace_id}`,{
//                 "headers":{
//                     "x-api-key":"dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
//                 }
//             } );
//         const data = await response.json();
//         return {
//             updateTime: data.updateTime
//         };
//     }
//     async function  init(){
//         console.log("Starting up...");
//  for (const place of placesToCheck) {
//                 const universe_id = await getUniverseId(place);
//                 const getCurrentTimeandName = await  getUniUpdateTime(universe_id);
//                 const currentTime = getCurrentTimeandName.updateTime;
//                 const previousTime = universeTimes[universe_id];
//           //      console.log((universe_id))
//             //    console.log(currentTime)
//               //  console.log(previousTime)

//                 // if (currentTime !== previousTime) {
//                  //   console.log("UPDATED! https://www.roblox.com/games/" + place);
//                     universeTimes[universe_id] = currentTime;

//                     const subplaces = await getAllSubPlaces(universe_id);
//                     for (const subplace of subplaces) {
//                         const subPreviousTime = subTimes[subplace.id];  
//                         const subPlaceInfo = await getSubplaceInfo(subplace.id, universe_id);
//                         const subCurrentTime = subPlaceInfo.updateTime;
//                         const subCurrentName = subplace.name;

//                         if (subPreviousTime !== subCurrentTime) {
//                       //      console.log(`🔔 Subplace "${subCurrentName}" updated: https://www.roblox.com/games/${subplace.id}`);
//                             subTimes[subplace.id] = subCurrentTime;
//                             // saveTimes(); // persist if needed
//                         }
//                     }
//                 // }
//             }
//     }
//     void function saveTimes(){
//         //save time to json
//     }


// async function getGameThumbnail(place_id){
// const response = await fetch(`https://thumbnails.roblox.com/v1/places/gameicons?placeIds=${place_id}&size=150x150&format=Png&IsCircular=false&returnPolicy=PlaceHolder`,
//     {
//         "headers":{
//             "x-api-key":"dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
//         }
//     }
// );
// const data = await response.json();
// const firstImageURL = data.data && data.data.length > 0 ? data.data[0].imageUrl : null;
// // console.log(firstImageURL);
// return firstImageURL;
// }
// //     async function main(client) {
// //         // const channelId ="1391247545153486858"
// //      //   console.log("poPOPQWEOPQWOEPQWOPEQWOPE QDNKQEQWD")
// //        // console.log(client)
// //         // const channel = await client.channels.fetch(channelId);


// //     //initiate and fill up the maps:
// //     //subTimes AND UniverseTimes








// //  const channel = await client.channels.fetch("1391247545153486858");

// //     setInterval(async () => {
// //         for (const place of placesToCheck) {
// //             const universe_id = await getUniverseId(place);
// //             const currentTimeandUniName = await getUniUpdateTime(universe_id);
// //             const currentTime = currentTimeandUniName.updateTime;
// //             const displayName = currentTimeandUniName.displayName;
// //             const previousTime = universeTimes[universe_id];

// //             universeTimes[universe_id] = currentTime;

// //             const subplaces = await getAllSubPlaces(universe_id);

// //             for (const subplace of subplaces) {
// //                 const subPreviousTime = subTimes[subplace.id];
// //                 const subPlaceInfo = await getSubplaceInfo(subplace.id, universe_id);
// //                 const subCurrentTime = subPlaceInfo.updateTime;
// //                 const subCurrentName = subplace.name;
// //                 console.log(`${subCurrentName} | Current: ${subCurrentTime} | Previous: ${subPreviousTime}`);    
                
// //                 if (subPreviousTime !== subCurrentTime) {
// //                     // const thumbnail = await getGameThumbnail(universe_id);

// //                     function formatTime(isoString) {
// //                         if (!isoString) return "Unknown";
// //                         const date = new Date(isoString);
// //                         const unixTimestamp = Math.floor(date.getTime() / 1000);
// //                         return `<t:${unixTimestamp}:F>`;
// //                     }

// //                     const embedMessage = new EmbedBuilder()
// //                         .setColor(0x11FFE8)
// //                         .setTitle('Game Updated!')
// //                         .setURL(`https://www.roblox.com/games/98209635344835/The-Hatch`)
// //                         .setDescription(
// //                             `The Game: [${displayName}](https://www.roblox.com/games/${place}) has been. Click the title to go to the HATCH.`
// //                         )
// //                         // .setThumbnail(thumbnail)
// //                         .addFields(
// //                             {
// //                                 name: 'Subplace',
// //                                 value: `[${subCurrentName}](https://www.roblox.com/games/${subplace.id})`,
// //                                 inline: true
// //                             },
// //                             {
// //                                 name: 'Old Update Time',
// //                                 value: formatTime(subPreviousTime),
// //                                 inline: true
// //                             },
// //                             {
// //                                 name: 'New Update Time',
// //                                 value: formatTime(subCurrentTime),
// //                                 inline: true
// //                             }
// //                         )
// //                         .setTimestamp()
// //                         .setFooter({ text: 'The Hatch Bros' });

// //                     if (channel) {
// //                         channel.send({ embeds: [embedMessage] });
// //                     } else {
// //                         console.error("No channel found. RIP.");
// //                     }

// //                     subTimes[subplace.id] = subCurrentTime;
// //                 }
// //             }
// //         }
// //     }, 20000);

// //         // setInterval(async () => {
// //         //     for (const place of placesToCheck) {
// //         //         const universe_id = await getUniverseId(place);
// //         //         const currentTimeandUniName = await getUniUpdateTime(universe_id);
// //         //         const currentTime = currentTimeandUniName.updateTime;
// //         //         const displayName = currentTimeandUniName.displayName;
// //         //         const previousTime = universeTimes[universe_id];
// //         //    //     console.log((universe_id))
// //         //  //       console.log(currentTime)
// //         //      //   console.log(previousTime)

// //         //         // if (currentTime !== previousTime) {
// //         //             // console.log("UPDATED! https://www.roblox.com/games/" + place);
// //         //             universeTimes[universe_id] = currentTime;

// //         //             const subplaces = await getAllSubPlaces(universe_id);
// //         //             for (const subplace of subplaces) {
// //         //                 console.log(subplace);
// //         //                 const subPreviousTime = subTimes[subplace.id];  
// //         //                 const subPlaceInfo = await getSubplaceInfo(subplace.id, universe_id);
// //         //               //  console.log(`[DEBUG] currentTimeandUniName:`, currentTimeandUniName);
// //         //                 const subCurrentTime = subPlaceInfo.updateTime;
// //         //                 const subCurrentName = subplace.name;

// //         //                 if (subPreviousTime !== subCurrentTime) {
// //         //                   //  console.log(`🔔 Subplace "${subCurrentName}" updated: https://www.roblox.com/games/${subplace.id}`);
// //         //                     // saveTimes(); // persist if needed


// //         //                     //construct the required embed message to send to discord.
// //         //                     const thumbnail = await getGameThumbnail(universe_id);
// //         //                     // Format the times to a more readable format in UTC (Discord will auto-convert to local time for users)
// //         //                     function formatTime(isoString) {
// //         //                         if (!isoString) return "Unknown";
// //         //                         const date = new Date(isoString);
// //         //                         // Discord supports <t:unix:format> for automatic timezone conversion
// //         //                         const unixTimestamp = Math.floor(date.getTime() / 1000);
// //         //                         return `<t:${unixTimestamp}:F>`; // Full date/time, auto-localized by Discord
// //         //                     }

// //         //                     const embedMessage = new EmbedBuilder()
// //         //                         .setColor(0x11FFE8)
// //         //                         .setTitle('Game Updated!')
// //         //                         .setURL(`https://www.roblox.com/games/98209635344835/The-Hatch`)
// //         //                         .setDescription(`The Game: [${displayName}](https://www.roblox.com/games/${place}) has been.  Click the title to go to the HATCH.`)
// //         //                         .setThumbnail(thumbnail)
// //         //                         .addFields(
// //         //                             {
// //         //                                 name: 'Subplace',
// //         //                                 value: `[${subCurrentName}](https://www.roblox.com/games/${subplace.id})`,
// //         //                                 inline: true
// //         //                             },
// //         //                             {
// //         //                                 name: 'Old Update Time',
// //         //                                 value: formatTime(subPreviousTime),
// //         //                                 inline: true
// //         //                             },
// //         //                             {
// //         //                                 name: 'New Update Time',
// //         //                                 value: formatTime(subCurrentTime),
// //         //                                 inline: true
// //         //                             }
// //         //                         )
// //         //                         .setTimestamp()
// //         //                         .setFooter({ text: 'The Hatch Bros' });    if(channel){
// //         //                     channel.send({embeds:[embedMessage]});
// //         //                     }else{
// //         //                         console.error("No channel found. RIP.");
// //         //                     }

// //         //                     subTimes[subplace.id] = subCurrentTime;

// //         //                 }
// //         //             }
// //         //         // }
// //         //     }
// //         // }, 20000);

// // //         setInterval(async () => {
// // //     for (const place of placesToCheck) {
// // //         const universe_id = await getUniverseId(place);
// // //         const currentTimeAndName = await getUniUpdateTime(universe_id);
// // //         const currentTime = currentTimeAndName.updateTime;
// // //         const displayName = currentTimeAndName.displayName;
// // //         universeTimes[universe_id] = currentTime;

// // //         const subplaces = await getAllSubPlaces(universe_id);
// // //         for (const subplace of subplaces) {
// // //             const subPreviousTime = subTimes.get(subplace.id);  
// // //             const subPlaceInfo = await getSubplaceInfo(subplace.id, universe_id);
// // //             const subCurrentTime = subPlaceInfo.updateTime;
// // //             const subCurrentName = subplace.name;
// // //             if () {
// // //     // first time seeing this subplace, just staore it
// // //     subTimes[subplace.id] = subCurrentTime;
// // //     continue; // skip sending Discord message
// // // }

// // //             if (subPreviousTime !== subCurrentTime) {
// // //                 console.log(`🔔 Subplace "${subCurrentName}" updated: https://www.roblox.com/games/${subplace.id}`);

// // //                 const thumbnail = await getGameThumbnail(universe_id);

// // //                 const formatTime = (iso) => {
// // //                     if (!iso) return "Unknown";
// // //                     const unix = Math.floor(new Date(iso).getTime() / 1000);
// // //                     return `<t:${unix}:F>`;
// // //                 };

// // //                 const embedMessage = new EmbedBuilder()
// // //                     .setColor(0x11FFE8)
// // //                     .setTitle('Game Updated!')
// // //                     .setURL(`https://www.roblox.com/games/${subplace.id}`)
// // //                     .setDescription(`The subplace [${subCurrentName}](https://www.roblox.com/games/${subplace.id}) has been updated.`)
// // //                     .setThumbnail(thumbnail)
// // //                     .addFields(
// // //                         { name: 'Subplace', value: `[${subCurrentName}](https://www.roblox.com/games/${subplace.id})`, inline: true },
// // //                         { name: 'Old Update Time', value: formatTime(subPreviousTime), inline: true },
// // //                         { name: 'New Update Time', value: formatTime(subCurrentTime), inline: true }
// // //                     )
// // //                     .setTimestamp()
// // //                     .setFooter({ text: 'The Hatch Bros' });

// // //                 const channel = await client.channels.fetch("1391247545153486858");
// // //                 if (channel) {
// // //                     channel.send({ embeds: [embedMessage] });
// // //                 } else {
// // //                     console.error("❌ Could not find Discord channel.");
// // //                 }

// // //                 subTimes[subplace.id] = subCurrentTime;
// // //             }
// // //         }
// // //     }
// // // }, 20000);



// // // setInterval(async () => {
// // //     for (const place of placesToCheck) {
// // //         const universe_id = await getUniverseId(place);
// // //         const currentTimeAndName = await getUniUpdateTime(universe_id);
// // //         const currentTime = currentTimeAndName.updateTime;
// // //         const displayName = currentTimeAndName.displayName;
// // //         universeTimes[universe_id] = currentTime;

// // //         const subplaces = await getAllSubPlaces(universe_id);
// // //         for (const subplace of subplaces) {
// // //             const subPreviousTime = subTimes.get(subplace.id);  
// // //             const subPlaceInfo = await getSubplaceInfo(subplace.id, universe_id);
// // //             const subCurrentTime = subPlaceInfo.updateTime;
// // //             const subCurrentName = subplace.name;

// // //             if (!subPreviousTime) {
// // //                 // First time seeing this subplace, store without alerting
// // //                 subTimes.set(subplace.id, subCurrentTime);
// // //                 continue;
// // //             }

// // //             if (subPreviousTime !== subCurrentTime) {
// // //                 console.log(`🔔 Subplace "${subCurrentName}" updated: https://www.roblox.com/games/${subplace.id}`);

// // //                 const thumbnail = await getGameThumbnail(universe_id);

// // //                 const formatTime = (iso) => {
// // //                     if (!iso) return "Unknown";
// // //                     const unix = Math.floor(new Date(iso).getTime() / 1000);
// // //                     return `<t:${unix}:F>`;
// // //                 };

// // //                 const embedMessage = new EmbedBuilder()
// // //                     .setColor(0x11FFE8)
// // //                     .setTitle('Game Updated!')
// // //                     .setURL(`https://www.roblox.com/games/${subplace.id}`)
// // //                     .setDescription(`The subplace [${subCurrentName}](https://www.roblox.com/games/${subplace.id}) has been updated.`)
// // //                     .setThumbnail(thumbnail)
// // //                     .addFields(
// // //                         { name: 'Subplace', value: `[${subCurrentName}](https://www.roblox.com/games/${subplace.id})`, inline: true },
// // //                         { name: 'Old Update Time', value: formatTime(subPreviousTime), inline: true },
// // //                         { name: 'New Update Time', value: formatTime(subCurrentTime), inline: true }
// // //                     )
// // //                     .setTimestamp()
// // //                     .setFooter({ text: 'The Hatch Bros' });

// // //                 const channel = await client.channels.fetch("1391054966252110019");
// // //                 if (channel) {
// // //                     channel.send({ embeds: [embedMessage] });
// // //                 } else {
// // //                     console.error("❌ Could not find Discord channel.");
// // //                 }

// // //                 subTimes.set(subplace.id, subCurrentTime); // ✅ using Map.set
// // //             }
// // //         }
// // //     }
// // // }, 20000);s

// //     }

// async function main(client) {
//     const channel = await client.channels.fetch("1391247545153486858");

//     setInterval(async () => {
//         for (const place of placesToCheck) {
//             const universeId = await getUniverseId(place);
//             const { updateTime, displayName } = await getUniUpdateTime(universeId);
//             universeTimes.set(universeId, updateTime);

//             const subplaces = await getAllSubPlaces(universeId);
//             for (const subplace of subplaces) {
//                 const prevTime = subTimes.get(subplace.id);
//                 const { updateTime: newTime } = await getSubplaceInfo(subplace.id, universeId);

//                 if (!prevTime) {
//                     subTimes.set(subplace.id, newTime);
//                     continue;
//                 }

//                 if (prevTime !== newTime) {
//                     const embed = new EmbedBuilder()
//                         .setColor(0x11FFE8)
//                         .setTitle('Game Updated!')
//                         .setURL(`https://www.roblox.com/games/${place}`)
//                         .setDescription(`The Game: [${displayName}](https://www.roblox.com/games/${place}) has been updated.`)
//                         .addFields(
//                             { name: 'Subplace', value: `[${subplace.name}](https://www.roblox.com/games/${subplace.id})`, inline: true },
//                             { name: 'Old Update Time', value: formatTime(prevTime), inline: true },
//                             { name: 'New Update Time', value: formatTime(newTime), inline: true }
//                         )
//                         .setTimestamp()
//                         .setFooter({ text: 'The Hatch Bros' });

//                     if (channel) channel.send({ embeds: [embed] });
//                     subTimes.set(subplace.id, newTime);
//                 }
//             }
//         }
//     }, 20000);
// }

    
//     module.exports = { init, main };
//     // init();
//     // main();
//     //input placeid
//     //get universe id
//     //if universe updated— check subplaces. if not. dont do anything. One check every 30 seconds.
//     //use that universe id to get all the subplaces
//     //GO through all the subplaces
//     //for each subplace, check if updated. if yes return true and the updated subplaces in an json.
//     //if not dont return anything




// const { EmbedBuilder } = require('discord.js');
// const fs = require("node:fs");
// const Delete = require('./db/delete');
// const Update = require('./db/update');
// const getFirstUpdateTime = require(`./db/getFirst`);
// const InsertPlace = require(`./db/insert `);
// const {getEverythingig} = require('./db/getAll')
// const badgeCheck = require(`./badgechecker`)
// let placesToCheck = [
//     "98209635344835",
//     "8260276694",
//     "17262338236",
//     "103410145208388",
//     "90251107895288",
//     "16859146415",
//     "920587237"
// ];

// let api_keys = [
//   "dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
  
//    ,"FNNcr3JFM0GHfFRcAsmf89aF8VGwIdp8yQUM2Q1q2qViZi2sZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2lSazVPWTNJelNrWk5NRWRJWmtaU1kwRnpiV1k0T1dGR09GWkhkMGxrY0RoNVVWVk5NbEV4Y1RKeFZtbGFhVEp6SWl3aWIzZHVaWEpKWkNJNklqZ3pORFUzTlRVeU56TWlMQ0poZFdRaU9pSlNiMkpzYjNoSmJuUmxjbTVoYkNJc0ltbHpjeUk2SWtOc2IzVmtRWFYwYUdWdWRHbGpZWFJwYjI1VFpYSjJhV05sSWl3aVpYaHdJam94TnpVeE9USXhPRGs1TENKcFlYUWlPakUzTlRFNU1UZ3lPVGtzSW01aVppSTZNVGMxTVRreE9ESTVPWDAuaFloTy11QzliT0IyWVZXcUNfZFY1VzRwRWNTVzhUbWh6SzJtRU5DdmM0aGlEdjVaMFpuRldzU3FRcDN0ZnFZTTFJNlpBVUloYmZld1J4ZW13M1lBTjZseHBocW1MbFBranNsNC1vdlZpUXpVWm9obG54b1VIOXh6WGJ4TWJtN2tOSk0yN3VYMXR1bVZBUWIwUjZmeEZwRzFjOS1JNVFuMWxkakZhSjYzbVFUVlhxUndZbDZDNVdoTFAtc1R6eHNvU0Y0RnN6RzN2bFZELUE0cjB4aGVBZUlaZmltVWdzbmpCT0hMUzhZMzRNbXI0TV8yNWtIWUxrODlkNFlhWlhJUU1hUTV1OS1FV3l2c01RY3FPTTVuVUx3QWlXZDRid0lpM0lfb2xxampaMXBJSHBzWFFRR2UtanFEYW56b1V5ZmJzS25RYzZBUy1WSzFUbTRtcFQ4aEdR"
// ];

// let currentApiKey=api_keys[0];
// const subTimes = new Map();
// const universeTimes = new Map();

// async function getUniverseId(placeId) {
//     const res = await fetch(`https://apis.roblox.com/universes/v1/places/${placeId}/universe`, {
//         headers: { "x-api-key": currentApiKey}
//     });
//     const data = await res.json();
//     return data.universeId;
// }

// async function getUniUpdateTime(universeId) {
//     const res = await fetch(`https://apis.roblox.com/cloud/v2/universes/${universeId}`, {
//         headers: { "x-api-key": currentApiKey }
//     });
//     const data = await res.json();
//     return { updateTime: data.updateTime, displayName: data.displayName };
// }

// async function getAllSubPlaces(universeId) {
//     const res = await fetch(`https://develop.roblox.com/v1/universes/${universeId}/places`, {
//         headers: { "x-api-key": currentApiKey}
//     });
//     const data = await res.json();
//     return data.data;
// }

// async function getSubplaceInfo(subplaceId, universeId) {
//     const res = await fetch(`https://apis.roblox.com/cloud/v2/universes/${universeId}/places/${subplaceId}`, {
//         headers: { "x-api-key": currentApiKey}
//     });
//     const data = await res.json();
//    // console.log(data);
//     // return data.updateTime;
//     return data.updateTime;
// }

// function formatTime(isoString) {
//     if (!isoString) return "Unknown";
//     const unix = Math.floor(new Date(isoString).getTime() / 1000);
//     return `<t:${unix}:F>`;
// }

// async function getGameThumbnail(placeId) {
//     const res = await fetch(`https://thumbnails.roblox.com/v1/places/gameicons?placeIds=${placeId}&size=150x150&format=Png&IsCircular=false&returnPolicy=PlaceHolder`, {
//         headers: { "x-api-key": currentApiKey }
//     });
//     const data = await res.json();
//     return data.data?.[0]?.imageUrl || null;
// }

// async function init() {
//     const allGames = await getEverythingig();
//     placesToCheck = allGames.map(game => game.id);
// }



// // async function main(client) {
// //     const channel = await client.channels.fetch("1391247545153486858");

// //     setInterval(async () => {
// //         await init();
// //         console.log(placesToCheck);
// //         for (const place of placesToCheck) {
// //             const universeId = await getUniverseId(place);
// //             const { displayName } = await getUniUpdateTime(universeId);

// //             const subplaces = await getAllSubPlaces(universeId);
// //             for (const subplace of subplaces) {
// //                 const prevTime = await getFirstUpdateTime(subplace.id);
// //                 const { updateTime: newTime } = await getSubplaceInfo(subplace.id, universeId);

// //                 // if (!prevTime) {
// //                 //     subTimes.set(subplace.id, newTime);
// //                 //     continue;
// //                 // }
// // console.log(displayName + " "+ prevTime + " "+newTime )
// //                 if (prevTime !== newTime) {
// //                     const embed = new EmbedBuilder()
// //                         .setColor(0x11FFE8)
// //                         .setTitle('Game Updated!')
// //                         .setURL(`https://www.roblox.com/games/${place}`)
// //                         .setDescription(`The Game: [${displayName}](https://www.roblox.com/games/${place}) has been updated.`)
// //                         .addFields(
// //                             { name: 'Subplace', value: `[${subplace.name}](https://www.roblox.com/games/${subplace.id})`, inline: true },
// //                             { name: 'Old Update Time', value: formatTime(prevTime), inline: true },
// //                             { name: 'New Update Time', value: formatTime(newTime), inline: true }
// //                         )
// //                         .setTimestamp()
// //                         .setFooter({ text: 'The Hatch Bros' });

// //                     if (channel) channel.send({ embeds: [embed] });
// //                     subTimes.set(subplace.id, newTime);
// //                 }
// //             }
// //         }
// //     }, 30000);
// // }

// // must be declared async
// async function main(client) {
//     const channel = await client.channels.fetch("1391222187318579260");

//     setInterval(async () => {


//    await badgeCheck(client);


//         await init(); // probably loads the DB or environment
//         console.log(placesToCheck);
//    for (const place of placesToCheck) {
//             const universeId = await getUniverseId(place);

//             const universeName  = (await getUniUpdateTime(universeId)).displayName;
// //check if universe updated.. see if its playable, etc.. make an embed if updated.
//             // const subplaces = await getAllSubPlaces(universeId);
            


//   const prevTimeandName = await getFirstUpdateTime(place); // use subplace.id only if DB stores place_id
//                 const prevTime = prevTimeandName.updatedTime;
//                 const displayName = prevTimeandName.name; 
//                 const newTime = await getSubplaceInfo(place, universeId);
//                 console.log(`${universeName}${displayName}${prevTime} ${newTime}`);
//                 if (prevTime !== newTime && newTime) {
//                     const embed = new EmbedBuilder()
//                         .setColor(0x11FFE8)
//                         .setTitle('Game Updated!')
//                         .setURL(`https://www.roblox.com/games/${place}`)
//                         .setDescription(`The Game: [${universeName}](https://www.roblox.com/games/${place}) has been updated. Click [here](roblox://placeID=98209635344835)) to go to the HATCH now !`)
//                         .addFields(
//                             {
//                                 name: 'Subplace',
//                                 value: `[${displayName ?? "Unnamed"}](https://www.roblox.com/games/${place})`,
//                                 inline: true
//                             },
//                             {
//                                 name: 'Old Update Time',
//                                 value: formatTime(prevTime) ?? "N/A",
//                                 inline: true
//                             },
//                             {
//                                 name: 'New Update Time',
//                                 value: formatTime(newTime),
//                                 inline: true
//                             }
//                         )
//                         .setTimestamp()
//                         .setFooter({ text: 'The Hatch Bros' });

//                     if (channel) channel.send({ embeds: [embed] });
//                         await Update(place, newTime);
//                 }
                
//         }
//         // for (const place of placesToCheck) {
//         //     const universeId = await getUniverseId(place);

//         //     // const { displayName } = await getUniUpdateTime(universeId);

//         //     const subplaces = await getAllSubPlaces(universeId);
            
//         //     for (const subplace of subplaces) {
//         //         const prevTimeandName = await getFirstUpdateTime(subplace.id); // use subplace.id only if DB stores place_id
//         //         const prevTime = prevTimeandName.updatedTime;
//         //         const displayName = prevTimeandName.name; 
//         //         const newTime = await getSubplaceInfo(subplace.id, universeId);
//         //         const subName = subplace.name;
//         //         console.log(`${displayName} ${subName }${prevTime} ${newTime}`);

//         //         if (prevTime !== newTime && newTime) {
//         //             const embed = new EmbedBuilder()
//         //                 .setColor(0x11FFE8)
//         //                 .setTitle('Game Updated!')
//         //                 .setURL(`https://www.roblox.com/games/${place}`)
//         //                 .setDescription(`The Game: [${displayName}](https://www.roblox.com/games/${place}) has been updated. Click [here](roblox://placeID=98209635344835)) to go to the HATCH now !`)
//         //                 .addFields(
//         //                     {
//         //                         name: 'Subplace',
//         //                         value: `[${subplace.name ?? "Unnamed"}](https://www.roblox.com/games/${subplace.id})`,
//         //                         inline: true
//         //                     },
//         //                     {
//         //                         name: 'Old Update Time',
//         //                         value: formatTime(prevTime) ?? "N/A",
//         //                         inline: true
//         //                     },
//         //                     {
//         //                         name: 'New Update Time',
//         //                         value: formatTime(newTime),
//         //                         inline: true
//         //                     }
//         //                 )
//         //                 .setTimestamp()
//         //                 .setFooter({ text: 'The Hatch Bros' });

//         //             if (channel) channel.send({ embeds: [embed] });
//         //                 await Update(subplace.id, newTime);
//         //         }
//         //     }
//         // }
//         console.log(currentApiKey);
//         if(currentApiKey === api_keys[0]){
//             currentApiKey = api_keys[1];
//         } else {
//             currentApiKey = api_keys[0];
//         }

//         console.log("Done Checking Games ! Now checking Badges :D")
        
//     }, 45000); // every 30 seconds
// }
// module.exports = { init, main, getUniverseId, getUniUpdateTime,getAllSubPlaces, getSubplaceInfo };

const { EmbedBuilder } = require('discord.js');
const fs = require("node:fs");
const Delete = require('./db/delete');
const Update = require('./db/update');
const getFirstUpdateTime = require(`./db/getFirst`);
const InsertPlace = require(`./db/insert`);
const { getEverythingig } = require('./db/getAll');
const badgeCheck = require(`./badgechecker`);

let placesToCheck = [
    "98209635344835",
    "8260276694",
    "17262338236",
    "103410145208388",
    "90251107895288",
    "16859146415",
    "920587237"
];

// let api_keys = [
//   "dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
  
//    ,"FNNcr3JFM0GHfFRcAsmf8w6lr8gh1SCto556bm1dPg8cNxHqZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2lSazVPWTNJelNrWk5NRWRJWmtaU1kwRnpiV1k0ZHpac2NqaG5hREZUUTNSdk5UVTJZbTB4WkZCbk9HTk9lRWh4SWl3aWIzZHVaWEpKWkNJNklqZ3pORFUzTlRVeU56TWlMQ0poZFdRaU9pSlNiMkpzYjNoSmJuUmxjbTVoYkNJc0ltbHpjeUk2SWtOc2IzVmtRWFYwYUdWdWRHbGpZWFJwYjI1VFpYSjJhV05sSWl3aVpYaHdJam94TnpVeE9UTTRPVFV5TENKcFlYUWlPakUzTlRFNU16VXpOVElzSW01aVppSTZNVGMxTVRrek5UTTFNbjAuaEt4ck1KY3Y1S3lNeVVqSEN3U3I3d1VYU3JsZmhnWVhIRzJacHdnLWd3R3BlcTFwdWhSRXUxNUEzcjBIMG8xR2xtMUg3LTZ5d0dGcVo0SUI0c1JVSWYwVU1Lam1qYUpDVk5nS3VBNURBVVFBSDR6ZVU2U1h4UVgyM0hLczNDNTdGLVcyZ21aS3VUS2djalJTZnp5RjhPTURIUDhpWnktaTBaT09WYVlXRlRDT19kVzBpc21MZm5kbnhqNy0xa3JLNkxIQWRPLTV5N2pSSzZLZmVFcjdIWmotTDBkb0NMSjI5SUI3UkxwbzdLcTBNR3RTTVQ1c1AwbG45aW0xcHVLNmJBalZUZGhFUkR3ZzlyZk1EcmtXbWVVX0tCS0dnZm9BTWNUSVFBUEtWYTVHUGJYeG55cVJZSEI1bnRSZFAzMlFNOHZiNDZPdkR4eTYwSkJhSDVxRXNR"
//    ,"DgQsLw0DqkeLcpDV6/nsDAax/LLa8vW5GmCD1kv1+ZuuZx4yZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2lSR2RSYzB4M01FUnhhMlZNWTNCRVZqWXZibk5FUVdGNEwweE1ZVGgyVnpWSGJVTkVNV3QyTVN0YWRYVmFlRFI1SWl3aWIzZHVaWEpKWkNJNklqZzROak0yT0RjNE16QWlMQ0poZFdRaU9pSlNiMkpzYjNoSmJuUmxjbTVoYkNJc0ltbHpjeUk2SWtOc2IzVmtRWFYwYUdWdWRHbGpZWFJwYjI1VFpYSjJhV05sSWl3aVpYaHdJam94TnpVeE9UTTROekk0TENKcFlYUWlPakUzTlRFNU16VXhNamdzSW01aVppSTZNVGMxTVRrek5URXlPSDAuSHBDSnhQWkEwYzZCcnFQYU5PYlFlUXBvX0tlMjRhZC0wT3lQTlNla2I5ZDZTLUNmYmZ6MXhIM0JpVEcxOElRajlaaWxsbmg5WlQyMWJZR1RFek9BLUppdGxxYlEyVFE4Y0lYenFzYmd4UEYwOVBBUXpMZ0piVElydUN0djhwdHpUZ09DcXFXUEdwekRtVXJXVUhlVE5NdFAxUHJWMFFVaElYM05aLXZGeWtBVkhaVTlxTzlla0tMYlFwTUlnQ1VfN1d0dU5TclNycEt6VHJNNkVoUEVFSnlmSUUxaVRQN0lYUlE1d0xZOXd1OFFiLWxRVk95MUQ1S3pkWXAyWmdOUmY5Z3NIQXdfdW9hdWQ5XzlaYk5YemJHMTNxQnJ3ZjhuanNFSmJIV0ljUXhZNlhoWWx4UFI2M0RBeE5zTE5BZ0RQYkRJa2JSRkNjcmtZX2QzSUNrcnZn",
//    ,"Lg9IIgu2OEaLpLlDymOAeXfXFnAg2L95O3dVhnvAZJJEws4cZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2lUR2M1U1VsbmRUSlBSV0ZNY0V4c1JIbHRUMEZsV0daWVJtNUJaekpNT1RWUE0yUldhRzUyUVZwS1NrVjNjelJqSWl3aWIzZHVaWEpKWkNJNklqZzROak0wTnpRME9USWlMQ0poZFdRaU9pSlNiMkpzYjNoSmJuUmxjbTVoYkNJc0ltbHpjeUk2SWtOc2IzVmtRWFYwYUdWdWRHbGpZWFJwYjI1VFpYSjJhV05sSWl3aVpYaHdJam94TnpVeE9UTTRPRFF6TENKcFlYUWlPakUzTlRFNU16VXlORE1zSW01aVppSTZNVGMxTVRrek5USTBNMzAuSkYyOE5fY1VybzZmV1E3clV1VjhFLU4tbzhQNjlqSXZmNzZGd2NxUjdmVFRkd01QbjUzbkhFMXhSSWJrODd1V2tOV2FLSGpXb2R4akUwbjFLRS1qemYybDMtYlhqZEdZR292eUZrWmFOTWdsMmVNRVZyYnVnZUpGdTdvU2xZVWdyVFpfeXpETjJWempMMHd6c3lIS3dZMERFT19MRDlrOXpvQVBFc1RVNEJGdldlXzFMSndHZGtTQnR3WnZkU2FVQUhybUtUZkFvREdYNV9IdE4xdHBRTUZlZ28xN3hCTzU1T19qNXFNUjR2S3RPTGdQd29mT0g3eFlDV3VCY05YcTVkejVPT3QxVzk5OGRNdDVOT0JPZEc4QlZkM3pCeFBTemlSTnpVeTJFa3VJd2JyMkdBTDl5T044b0dYNUt5SVd0cHVFNnpiMnF5OTZEdjdBUzlOd1J3"
// ];

let api_keys =[
    "dXoK5mal8EC6u77zyqG8ClvG4xg4vdBg57OM2R2l6NE2AeDTZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaVlYTmxRWEJwUzJWNUlqb2laRmh2U3pWdFlXdzRSVU0yZFRjM2VubHhSemhEYkhaSE5IaG5OSFprUW1jMU4wOU5NbEl5YkRaT1JUSkJaVVJVSWl3aWIzZHVaWEpKWkNJNklqSTFOemszTlRjMU5DSXNJbUYxWkNJNklsSnZZbXh2ZUVsdWRHVnlibUZzSWl3aWFYTnpJam9pUTJ4dmRXUkJkWFJvWlc1MGFXTmhkR2x2YmxObGNuWnBZMlVpTENKbGVIQWlPakUzTlRFM016UTJOemdzSW1saGRDSTZNVGMxTVRjek1UQTNPQ3dpYm1KbUlqb3hOelV4TnpNeE1EYzRmUS5oX2tZbUJGanE1WDFDSzlVQVk1OVdsTUxsbUNiY0Y1TUR2REFWc0JETnoybkhCTVh3NFc0bnJCOGZOX21FZDR0WWFscU9nWVY4QUxIekdMdm8wTWlpeXFGQUE2ai1OMURpb1JVYThNRnJKbHNIeVZoeE5XZG0yLU5DQWVxSUQwc01hWWFmVzdnR3huNDhBZDBYUDRHM3Vsbk5aOTJRUVhOUHBYVWRxWnBzaVZvcjhXSjNGM3FKNzZyX2RvX0REWUxIZ1VxdEdZeTRTZXRDSkozLVRjNUk5aHJVd3Y4OGhnUzh2c2ExcEJZLVkwSGZrSDRLUEl0dVhoQ2g5VFN0S2hmZTRuZHVDM1dJNTUyYTVVSUdhQjh1SnhBc00tenNfTTlhM3NIM0RuMklrN3RpdnU4d2tpejNpWXI0VVpualM0aDgtMXAyNkFTMGlaQkFOVFlVQjVsY0E="
]
let keyIndex = 0;
function getNextApiKey() {
    // keyIndex = (keyIndex + 1) % api_keys.length;
 
       keyIndex = (keyIndex + 1) % api_keys.length;
        return api_keys[keyIndex];
}

const subTimes = new Map();
const universeTimes = new Map();

async function getUniverseId(placeId) {
    const res = await fetch(`https://apis.roblox.com/universes/v1/places/${placeId}/universe`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    const data = await res.json();
    return data.universeId;
}

async function getUniUpdateTime(universeId) {
    const res = await fetch(`https://apis.roblox.com/cloud/v2/universes/${universeId}`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    const data = await res.json();
    return { updateTime: data.updateTime, displayName: data.displayName };
}

async function getAllSubPlaces(universeId) {
    const res = await fetch(`https://develop.roblox.com/v1/universes/${universeId}/places`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    const data = await res.json();
    return data.data;
}

async function getSubplaceInfo(subplaceId, universeId) {
    const res = await fetch(`https://apis.roblox.com/cloud/v2/universes/${universeId}/places/${subplaceId}`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    const data = await res.json();
    return data.updateTime;
}

async function getGameThumbnail(placeId) {
    const res = await fetch(`https://thumbnails.roblox.com/v1/places/gameicons?placeIds=${placeId}&size=150x150&format=Png&IsCircular=false&returnPolicy=PlaceHolder`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    const data = await res.json();
    return data.data?.[0]?.imageUrl || null;
}

function formatTime(isoString) {
    if (!isoString) return "Unknown";
    const unix = Math.floor(new Date(isoString).getTime() / 1000);
    return `<t:${unix}:F>`;
}

async function init() {
    const allGames = await getEverythingig();
    placesToCheck = allGames.map(game => game.id);
}

async function main(client) {
    const channel = await client.channels.fetch("1391222187318579260");

    setInterval(async () => {
        await badgeCheck(client);
        await init();
        console.log(placesToCheck);

        for (const place of placesToCheck) {
            const universeId = await getUniverseId(place);
            const { displayName: universeName } = await getUniUpdateTime(universeId);

            const prevTimeAndName = await getFirstUpdateTime(place);
            const prevTime = prevTimeAndName.updatedTime;
            const displayName = prevTimeAndName.name;

            const newTime = await getSubplaceInfo(place, universeId);

            console.log(`${universeName}${displayName}${prevTime} ${newTime}`);

            if (prevTime !== newTime && newTime) {
                const embed = new EmbedBuilder()
                    .setColor(0x11FFE8)
                    .setTitle('Game Updated!')
                    .setURL(`https://www.roblox.com/games/${place}`)
                    .setDescription(`The Game: [${universeName}](https://www.roblox.com/games/${place}) has been updated. Click [here](https://www.roblox.com/games/98209635344835) to go to the HATCH now!`)
                    .addFields(
                        {
                            name: 'Subplace',
                            value: `[${displayName ?? "Unnamed"}](https://www.roblox.com/games/${place})`,
                            inline: true
                        },
                        {
                            name: 'Old Update Time',
                            value: formatTime(prevTime) ?? "N/A",
                            inline: true
                        },
                        {
                            name: 'New Update Time',
                            value: formatTime(newTime),
                            inline: true
                        }
                    )
                    .setTimestamp()
                    .setFooter({ text: 'The Hatch Bros' });

                if (channel) await channel.send({ embeds: [embed] });
                await Update(place, newTime);
            }
        }

        console.log("Done Checking Games! Now checking Badges :D");
    },62000);
}

module.exports = { init, main, getUniverseId, getUniUpdateTime, getAllSubPlaces, getSubplaceInfo };
