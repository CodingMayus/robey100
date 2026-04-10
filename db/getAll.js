const sqlite3 = require(`sqlite3`);
const {fetchAll} = require(`./sql.js`);

const getEverythingig = async () => {
    const db = new sqlite3.Database(`trackedGames.db`);
    let sql = `SELECT * FROM trackedGames`;
    try {
        const products = await fetchAll(db, sql);
      //  console.log(products);
                  return products;

    } catch (err) {
        console.error(err);
    } finally {
        db.close();

    }
};

module.exports = {getEverythingig};

//since its a quick script, its convention to do this ig.