const sqlite3 = require('sqlite3');
const {execute}= require('./sql');

const main = async(badge_id, awardCount)=>{
const db = new sqlite3.Database('trackedBadges.db');
const sql = `UPDATE trackedBadges SET awarded = ? WHERE id = ?`
    try{
   await execute(db, sql,[awardCount, badge_id]);
}catch(err){
    console.error(err);
}
}

module.exports=main;