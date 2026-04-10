const sqlite3 = require("sqlite3");

 
// const db = new sqlite3.Database("temporary.db");
// const db = new sqlite3.Database("temp.db");
//when connecting like this, u can go into three modes..
//readonly
//readwrite
//open and create—opens the datbase and opens a new one if the database does not exist.
//the database constructor returns an db object representing the db connection to the sqldatabase.
//the mode is the second argument:
// const db = new sqlite3.Database("chinook.db", sqlite3.OPEN_READWRITE);

console.log("HALLO ^-^");
//Remember Promises are whats happening behind the hood of awaits and asyncs.
//Promises are used for asyncorious processes by returning immediately and coming back to the awaited code later.

const db = new sqlite3.Database('trackedGames.db');
//since callbacks are messy( function calls in another functions ( why is that messy?)), its put in as a promise for cleaner code.
//db.exec is akin to the CREATE-TABLE in sql.
//  const execute = async (db, sql, params = []) => {
//   if (params && params.length > 0) {
//     return new Promise((resolve, reject) => {
//       db.run(sql, params, (err) => {
//         if (err) reject(err);
//         resolve();
//       });
//     });
//   }
//   return new Promise((resolve, reject) => {
//     db.exec(sql, (err) => {
//       if (err) reject(err);
//       resolve();
//     });
//   });
// };

const execute = async (db, sql, params = []) => {
  if (params && params.length > 0) {
    return new Promise((resolve, reject) => {
      db.run(sql, params, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
  //if no parameters, create the sql, u have to use exec, unlike run, exec can accept no parameters.
  return new Promise((resolve, reject) => {
    db.exec(sql, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};


const fetchAll = async(db,sql, params)=>{
    return new Promise((resolve, reject)=>{

        db.all(sql,params,(err,rows)=>{
            if(err) reject(err);
            resolve(rows);
        });
    });
}
const fetchFirst = async(db, sql, params)=>{
    return new Promise((resolve, reject)=>
    db.get(sql,params, (err,rows)=>{
        if(err)reject(err);
        resolve(rows);
    }))
}

module.exports = {execute,fetchFirst,fetchAll};

db.close();

//now create a new table:
// db.exec(sql,(err)=>{
//     console.error(err);
// })




// module.exports = execute;