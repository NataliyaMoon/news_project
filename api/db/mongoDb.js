const MongoClient = require('mongodb').MongoClient;
const {db: dbConfig} = require('../config');
let db = null,
    client = null;

const connect = async () => {
    client = await MongoClient.connect(dbConfig.host);
    db = client.db(dbConfig.database);
};

const disconnect = async () => {
    await client.disconnect();
};

module.exports = {
    connect,
    disconnect,
    getDb: () => db
};