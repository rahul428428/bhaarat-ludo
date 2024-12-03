// db.js

import mysql from 'mysql2/promise';
import fs from 'fs';

// local
// export async function connectToDatabase() {
//     const connection = await mysql.createConnection({
//         host: 'localhost',
//         user: 'root',
//         password: 'rahul123',
//         database: 'mydatabase'
//     });
//     return connection;
// }

export async function connectToDatabase() {
    var  connection = null;
    try{
         connection = await mysql.createConnection({
           host: 'db-mysql-nyc3-73268-do-user-18482348-0.d.db.ondigitalocean.com',
           user: 'doadmin',
           password: 'AVNS_0s2YTaenqw9zmw7KiK7',
           database: 'defaultdb',
           port : 25060,
           ssl: {
            ca: fs.readFileSync('ca-certificate.crt'), // Path to your CA certificate
          }
       });
    } catch (err){
        console.log("could not connect to database ",err);
    }
    return connection;
}

// module.exports = connectToDatabase;