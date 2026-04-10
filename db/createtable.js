const sqlite3 = require("sqlite3");
const {execute}  = require('./sql.js');
const main = async()=>{
    const db = new sqlite3.Database("trackedGames.db");
    try{
        await execute(
            db,
            `CREATE TABLE IF NOT EXISTS trackedGames(
            id INTEGER PRIMARY KEY,
            name TEXT,
            updatedTime TEXT,
            )`
        )
                    // created_at TEXT NOT NULL

    }catch(err){
    console.log(err);
    }finally{
        db.close();
    }
};
main();

module.exports = main;