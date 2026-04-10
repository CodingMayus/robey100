const sqlite3 = require('sqlite3');
const {execute} = require('./sql.js');

//basic format.
// const db = new sqlite3.Database('savedGames.db')

// db.run(sql,params,callback);


// db.close();

const main = async (place_id)=>{
    const db = new sqlite3.Database('trackedGames.db');
    const sql = `DELETE FROM trackedGames WHERE id = ?`;
    try{
        await execute(db,sql,[place_id]);

    }catch(err){
        console.error(err);
    }finally{
        db.close();
    }
}
module.exports=main;