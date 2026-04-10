const sqlite3 = require('sqlite3');
const {fetchFirst} =require('./sql');

const main = async(badge_id)=>{
    const db = new sqlite3.Database(`trackedBadges.db`);
    const sql = `SELECT awarded, name, image_link FROM trackedBadges WHERE id = ?`
    try{
  const response =  await  fetchFirst(db,sql,[badge_id]);
        return response ? {awarded: response.awarded, name: response.name, image_link: response.image_link}:null;
}
    catch(err){
        console.error(err);
    }
}
module.exports= main;