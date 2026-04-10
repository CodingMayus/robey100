const sqlite3 = require('sqlite3');
const {execute} = require('./sql.js');

// const db = new sqlite3.Database(savedGames);
// db.run(sql, params, callback);
//db.close();
const Update = async(place_id,time)=>{
    const db = new sqlite3.Database("trackedGames.db");
    const sql = 'UPDATE trackedGames SET updatedTime = ? WHERE id = ?';
    //i see, so dont write the actual data into SQL, lest theres an SQL injection :O ( what is it, u know it.)
    try{
        await(execute(db,sql,[time,place_id]))
    }catch(err){
        console.error(err);
    }finally{
        db.close();
    }
    };
    // main();

    module.exports = Update;
//ontop of inserting u can also UPDATE with the run method.  Wow thats a pretty solid method to just remember.
//run mmethod is for CRUD operations.
//exec method is for setting up and creating schemas.
// db.run(sql,params, callback);

// db.close(); 