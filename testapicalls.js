
async function getUniverseId(placeId) {
    const res = await fetch(`https://apis.roblox.com/universes/v1/places/${placeId}/universe`, {
        headers: { "x-api-key": getNextApiKey() }
    });
    consol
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

let api_keys = [

]
let keyIndex =0;
;function getNextApiKey() {
    // keyIndex = (keyIndex + 1) % api_keys.length;
 
        keyIndex = (keyIndex + 1) % api_keys.length;
        return api_keys[keyIndex];
}
// setInterval(() => {
    (async () => {
        for (let i = 0; i < 80; i++) {
            setInterval(async ()=>{
        console.log(await getUniverseId('99567941238278'));
            },500)
            
        }
    })();
// }, 30);


