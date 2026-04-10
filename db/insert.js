const sqlite3 = require("sqlite3");
const {execute} = require("./sql.js");

//basic format.
//const db = new sqlite3.Database('savedGames.db');
//db.run(sql,params, callback);
//db.close();


const main = async (place_id, subName, updateTime) => {
  const db = new sqlite3.Database('trackedGames.db');
  const sql = `INSERT INTO trackedGames (id, name, updatedTime) VALUES(?, ?, ?)` ;
  try {
    await execute(db, sql, [place_id, subName, updateTime]);
  } catch (err) {
    console.error(err);
  } finally {
    db.close();
  }
};
// 13207471543
module.exports = main;


