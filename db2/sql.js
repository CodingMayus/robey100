const sqlite3 = require('sqlite3');


const db = new sqlite3.Database('trackedBadges');

const execute = async(db, sql, params= [])=>{
    if(params&& params.length>0){
        //run( change callback to returning promises, so lets do that)
        return new Promise((resolve, reject)=>{
      db.run(sql, params, (err)=>{
            if(err){
                reject(err)}
        
            else 
            {resolve()};

      })
        });
    }else{

        return new Promise((resolve, reject)=>{
        db.exec(sql,(err)=>{
            if(err){
                reject(err);
            }else{
            resolve();
            }
        })
        })
        //execute
    }
};
const fetchAll = async(db,sql,params=[])=>{
    return new Promise((resolve,reject)=>{
        db.all(sql,params,(err,rows)=>{
            if(err){
                reject(err);
            }else{
                resolve(rows);
            }
        })
    })
}
const fetchFirst = async(db, sql, params=[])=>{
    return new Promise ((resolve, reject)=>{
        db.get(sql, params, (err, rows)=>{
            if(err){
                reject(err);
            }else{
                resolve(rows);
            }
        })
    })
}
module.exports={execute, fetchAll, fetchFirst};



db.close();
