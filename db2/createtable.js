const {execute} = require('./sql');
const sqlite3  = require('sqlite3');


(async()=>{
const db = new sqlite3.Database('trackedBadges.db');
try{
await execute(db,'CREATE TABLE IF NOT EXISTS trackedBadges(id INTEGER PRIMARY KEY, name TEXT, awarded INTEGER, image_link TEXT, gameName TEXT, gameId TEXT)')
}catch(err){
    console.error(err);
}finally{
    ///finally is built to run no matter what happens above. its purpose is to close connections and stuff to clean up code !
    db.close();
}

})();




