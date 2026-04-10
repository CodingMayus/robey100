const sqlite3 = require("sqlite3");
const{execute} = require('./sql');

const main = async(badge_id, name, awardCount, image_link,gameName, gameId)=>{
const db = new sqlite3.Database('trackedBadges.db')
const sql = "INSERT INTO trackedBadges(id, name, awarded, image_link, gameName, gameId) VALUES(?, ?, ?, ?, ?, ?)"
try{   
await execute(db, sql, [badge_id, name, awardCount, image_link,gameName, gameId])
}catch(err){    
    console.error(err);
}
}
module.exports=main;