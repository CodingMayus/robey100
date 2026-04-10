const {execute} = require('./sql');
const sqlite3= require('sqlite3');

const main = async(badge_id)=>{
    const db = new sqlite3.Database('trackedBadges.db');
const sql = 'DELETE FROM trackedBadges WHERE id = ?'
 try{
    await execute(db,sql,[badge_id]);
 } catch(err){
    console.error(err);
 }
}
module.exports=main;
