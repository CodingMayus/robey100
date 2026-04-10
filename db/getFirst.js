const sqlite3 = require('sqlite3');
const {execute,fetchFirst} = require('./sql.js');

const db = new sqlite3.Database('trackedGames.db');


const getFirstUpdateTime = async (place_id) => {
    const db = new sqlite3.Database(`trackedGames.db`);
    let sql = `SELECT updatedTime, name FROM trackedGames WHERE id = ?`;
    try {
        const product = await fetchFirst(db, sql, [place_id]);
        return product ? { updatedTime: product.updatedTime, name: product.name } : null;
    } catch (err) {
        throw err;
    } finally {
        db.close();
    }
};


module.exports = getFirstUpdateTime;




