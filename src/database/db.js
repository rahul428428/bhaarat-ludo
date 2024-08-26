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
           host: 'db-mysql-blr1-72434-do-user-17596364-0.g.db.ondigitalocean.com',
           user: 'doadmin',
           password: 'AVNS_3qZI8rTLt-b2np9lfPc',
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