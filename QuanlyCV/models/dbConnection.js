
const { MongoClient } = require('mongodb');

let client = null;
let db = null;

async function connectDB() {
    if (db) return db;

    const uri = process.env.MONGODB_URI
        || 'mongodb://127.0.0.1:27017';

    const dbName = process.env.DB_NAME
        || 'quanlycv';

    client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 10000
    });

    await client.connect();

    const database = client.db(dbName);

    await database.command({ ping: 1 });

    db = database;

    console.log('================================');
    console.log('MongoDB connected successfully');
    console.log('Database:', dbName);
    console.log('================================');

    return db;
}

function getDB() {
    if (!db) {
        throw new Error('Database chưa được kết nối');
    }

    return db;
}

async function closeDB() {
    if (client) {
        await client.close();
        client = null;
        db = null;
    }
}

module.exports = {
    connectDB,
    getDB,
    closeDB
};
