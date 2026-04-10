const sqlite3 = require('sqlite3');
const {fetchAll} = require(`./sql`);

const main= async(badge_id)=>{
const db = new sqlite3.Database(`trackedBadges.db`);
const sql=`SELECT * FROM trackedBadges`;    
try{
   return (await fetchAll(db,sql,[badge_id]));
    
    }catch(err){
        console.error(err);
    }
}
module.exports=main ;