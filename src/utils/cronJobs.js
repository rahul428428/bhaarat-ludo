// utils/cronJobs.js

const cron = require('node-cron');
const mysql = require('mysql2');
import fs from 'fs';
const { randomInt } = require('crypto');
const { Mutex } = require('async-mutex');

// Database connection setup
const connection = mysql.createConnection({
    host: 'db-mysql-blr1-25361-do-user-17073524-0.c.db.ondigitalocean.com',
    user: 'doadmin',
    password: 'AVNS_WRH4xgFnnvF9JwMc3Rw',
    database: 'defaultdb',
    port : 25060,
    ssl: {
     ca: fs.readFileSync('ca-certificate.crt'), // Path to your CA certificate
   }
});

const names = [
  'barjraj', 'amit', 'kushal', 'kasid', 'sanjay', 'abhi', 'chanderpal', 
  'aman', 'khursid', 'rajeev', 'durgesh', 'nahar singh', 'ram kumar', 
  'sunder paal', 'rohit', 'sparsh', 'santosh', 'dinesh', 'gulshan', 
  'nausad', 'md. afsar', 'moti lal', 'raj kumar', 'chotelal', 'rupesh', 
  'midda', 'ram singh', 'sarain', 'riyasat ali', 'sumit', 'arindra', 
  'kali charan', 'vikash', 'mohan singh', 'hemant', 'shivam', 'yash mittal', 
  'aakash', 'chandesh', 'sumit mitra', 'irfan', 'azaruddin', 'mukul yadav', 
  'manoj', 'raja babu', 'pawan', 'sandeep', 'parvesh', 'jamil khan', 
  'yogita', 'mohd shakib', 'rahul kumar', 'rajender', 'suraj', 'rizwan', 
  'md mustafa', 'har parsad', 'deepak', 'rahul', 'abhishekh', 'ankit', 
  'mohd aakib', 'arjun', 'lalit rana', 'tammanne', 'ajay', 'silender', 
  'akhilesh', 'nitin', 'aslam allam', 'adnan', 'vijay', 'yogesh', 'kabir', 
  'sarvesh', 'akash gupta', 'vivek', 'vansu dev', 'shyam kumar', 'shafibul', 
  'shiv kumar', 'som dutt', 'bablu regar', 'rajkumar', 'mubarik', 'niraj', 
  'axat', 'akkash', 'himanshu', 'harsh dagar', 'anil kumar', 'sachin', 
  'bhupender', 'ajay kumar', 'yognder', 'subhash', 'vikas', 'vinod', 
  'salman', 'mohan kumar', 'imamudeen', 'tarjan', 'murari', 'ramvilash', 
  'jagdish', 'mohd shahid', 'kuldeep', 'talim', 'balraj', 'rohit kumar', 
  'babalu sen', 'rustam shah', 'sukhdev', 'beeru', 'vipin', 'manish garg', 
  'guddu', 'amit kumar', 'shadab', 'rakesh', 'abhishek', 'gulfam', 
  'mohit maan', 'amarjeet', 'satyadev', 'rishi', 'esrail khan', 'saddam', 
  'jai singh', 'sunil kumar', 'ram kishan', 'arun', 'virender', 'bishun', 
  'kishan', 'mohd kausar', 'rajbir', 'vinod lal', 'krishan', 'ram ji', 
  'jony', 'amardeep', 'bharat', 'azaz', 'raja kumar', 'parveen', 'madan', 
  'rashid', 'jitender', 'pawan kumar', 'pintu kumar', 'deep', 'dharmbir', 
  'avinsh', 'karan', 'sagar', 'nikhil', 'raman', 'abhijeet', 'anshu', 
  'sahil', 'aditya som', 'gaurav', 'sunil', 'ravi kumar', 'vishvash', 
  'sonia', 'kayamuddin', 'lala bhai', 'kishan rai', 'mohd afzal', 'satender', 
  'mobin', 'vipol', 'rajmani', 'mohan', 'farid', 'gappu', 'nazeem', 
  'aamir', 'gutam', 'prakul', 'birjesh', 'sahil tigga', 'ikramuddin', 
  'sajan', 'molu', 'dilawar', 'ajahar', 'sanjeev', 'prem chand', 'sandhaya', 
  'ashish', 'kamre alam', 'md. raju', 'satpal', 'ram pyare', 'suraj singh', 
  'ashfaq', 'shaid','विकास गुप्ता', 'विजय सिंह', 'हरी राम', 'मनोज कुमार', 'पराश दास', 
    'मेहराज', 'चेतन', 'भंवर लाल', 'सनव्वर', 'मुश्ताक', 'वकील', 
    'बिलाल मलिक', 'मुकेश', 'सनी', 'राजू सिंह', 'सोबित सैनी', 
    'इंदर दत्त', 'शाकिर', 'किरण', 'राजन', 'आयुष', 'सेहबूब', 'मनीष', 
    'दिवराज', 'कमलेश', 'अजरुद्दीन', 'इंदरजीत', 'गोलू', 'लोकेश', 
    'मुकुल वर्मा', 'रिजकपाल', 'जय किशन', 'शिशराम', 'अजीत', 'दिलीप', 
    'मोनू', 'रमेश', 'सावन गुप्ता', 'मुन्ना लाल', 'सौरभ', 'अवधेश', 
    'नानक चंद', 'विकास कुमार', 'आशु', 'मनजीत', 'जैपाल', 'कासिम', 
    'मोनू कुमार', 'उधम', 'सौरभ के पुत्र', 'रविंदर', 'शाहिद', 'इश्तकर', 
    'पुनीत जैन', 'रशब', 'प्रफुल नाग', 'दीपक राणा', 'नरेंद्र', 
    'अंकुश', 'लाल चंद', 'पंकज', 'किरण पाल', 'अनवर', 'गौरव', 'अब्बास', 
    'अविनाश', 'रविश', 'हुकुम चंद', 'आकाश तोमर', 'रेखाई', 'वसुदेव', 
    'गोल्डी', 'देवेंद्र', 'वीर', 'मो. आमिर', 'बब्लू', 'गौरव', 'गुड्डू राय', 
    'अमरपाल', 'मोमिन', 'परमिंदर', 'मुस्तफा', 'अजय हलदर', 'धर्मेंद्र', 
    'सुरेश', 'पार्थ मदन', 'अभिमन्यु', 'रोहन', 'राजू गर्ग', 'राम दयाल', 
    'कन्हैया', 'मुशर्रफ', 'प्रेम', 'गोपाल', 'महावीर', 'इंद्र सैण', 'सोनी', 
    'अरुण कुमार', 'वीर सिंह', 'अमन दहिया', 'रीमा', 'रामजान खान', 'सुंदर', 
    'ओमप्रकाश', 'अलोक तिवारी', 'वुड़े बहादुर', 'शारदानंद', 'शशि कांत', 
    'मो. तवरेज', 'अम्रुदिन', 'शहनवाज', 'बृज राज', 'अमन कुमार', 
    'विजय कुमार', 'सपना', 'सुरेंद्र', 'नवीन', 'राम निवास', 'अमर', 
    'नन्हू खान', 'राजा राम', 'ऋषभ', 'जियाबुल', 'जग मोहन', 'राज कपूर', 
    'मो. फैजान', 'श्यामा', 'मो. फिरोज', 'भग चंद', 'प्रभात', 
    'ननग्राम', 'गौतम', 'गोविंद', 'उषा', 'सुरेंदर', 'छोटेलाल', 
    'अब्दुल कादिर', 'शंभू', 'बब्लू', 'राम लदाइके', 'राजू', 'यसीब', 
    'सुषांत', 'ओम प्रकाश', 'अडर्सन', 'फित्रत', 'सोमदत्त', 'शिवा', 
    'राजीव झा', 'विशाल', 'मुकेश सोनी', 'सोनू', 'अमृत पटेल', 'तौसिन', 
    'राजवीर', 'अन्नू', 'ओमबीर सिंह', 'आनंद', 'यामीन', 'रवि सिंह', 'वासिम', 
    'बिरजू', 'प्रदीप', 'अयूब खान', 'राम जतन', 'अजहर अली', 'तुफैल', 
    'अफरीदी', 'ताहिर', 'रवि', 'अभय', 'अनुज तिवारी', 'इंदरपाल', 'आस्तो', 
    'छोटू शाह', 'निर्मल', 'निरंजन', 'मंटू कुमार', 'फिराकत अली', 'आकाश', 
    'अंधव', 'अखिल कुमार', 'रणबीर', 'सिकंदर', 'अर्जुन सिंह', 'दलीप शाह', 
    'सतनोष', 'सोहन लाल', 'विनोद कुमार', 'लक्ष्मण', 'मिलन', 'श्री कांत', 
    'मोहित', 'समीर', 'समाध', 'उमा शंकर', 'टिक्कू', 
    'जनेश', 'अनूप सिंह'
];

const avatars = [
  '/assets/avatars/avatar-alcides-antonio.png',
  '/assets/avatars/avatar-cao-yu.png',
  '/assets/avatars/avatar-carson-darrin.png',
  '/assets/avatars/avatar-fran-perez.png',
  '/assets/avatars/avatar-marcus-finn.png',
  '/assets/avatars/avatar-miron-vitold.png',
  '/assets/avatars/avatar-nasimiyu-danai.png',
  '/assets/avatars/avatar-omar-darboe.png',
  '/assets/avatars/avatar-penjani-inyene.png',
  '/assets/avatars/avatar-siegbert-gottfried.png'
];

const entryFees = [500, 800, 1000, 500, 800, 1000, 500, 800, 1000, 500, 800, 1000, 500, 800, 1000, 1500, 3500, 4000, 15000, 10000, 2000, 3000, 5000, 4500, 2500, 6000];
// Increase intervals to fast  down the creation and deletion process
// const createIntervals = [10, 15, 20, 25, 30, 35, 40, 45, 50];
// const deleteIntervals = [20, 25, 30, 35, 40, 45, 50, 60, 70];

// Increase intervals to medium slow  down the creation and deletion process
// const createIntervals = [51, 137, 80, 95, 80, 110, 120, 30, 60,80,70,5,4,10];
// const deleteIntervals = [51, 137, 80, 95, 80 ,45, 50, 60, 70];

// Increase intervals to super slow  down the creation and deletion process
const createIntervals = [200, 320, 180, 250, 180, 110, 120, 310, 160,120,70,500,124,120];
const deleteIntervals = [251, 137, 180, 295, 280 ,145, 150, 260, 410,480];

const creatorsID = [19, 20, 21, 22, 24, 25, 28];
let currentCreatorIndex = 0;
const createdChallengesQueue = [];

let createTask;
let deleteTask;

const createMutex = new Mutex();
const deleteMutex = new Mutex();

function getRandomElement(array) {
  return array[randomInt(0, array.length)];
}

function getNextCreatorID() {
  const creatorID = creatorsID[currentCreatorIndex];
  currentCreatorIndex = (currentCreatorIndex + 1) % creatorsID.length;
  return creatorID;
}

async function createChallenge(io) {
  await createMutex.runExclusive(() => {
    return new Promise((resolve, reject) => {
      connection.query(`SELECT COUNT(*) AS count FROM Challenges WHERE status = 'active'`, (err, results) => {
        if (err) return reject(err);
        const count = results[0].count;

        if (count < 4) {
          const creator_id = getNextCreatorID();
          const creator_username = getRandomElement(names);
          const avatar = getRandomElement(avatars);
          const entry_fee = getRandomElement(entryFees);
          const prize_money = 2 * 0.95 * entry_fee;

          const sql = `INSERT INTO Challenges (creator_id, creator_username, avatar, entry_fee, prize_money)
                       VALUES (?, ?, ?, ?, ?)`;

          connection.query(sql, [creator_id, creator_username, avatar, entry_fee, prize_money], (err, results) => {
            if (err) return reject(err);
            const challenge_id = results.insertId;
            createdChallengesQueue.push(challenge_id);
            console.log('Challenge created with ID:', challenge_id);

            const newChallenge = {
              challenge_id,
              creator_id,
              creator_username,
              entry_fee,
              prize_money,
              avatar,
            };

            if (io) {
              io.emit('newChallenge', newChallenge); // Emit event
            }
            resolve();
          });
        } else {
          resolve();
        }
      });
    });
  }).catch(err => console.error(err));
}

async function deleteChallenge(io) {
  await deleteMutex.runExclusive(() => {
    return new Promise((resolve, reject) => {
      if (createdChallengesQueue.length > 0) {
        const challenge_id = createdChallengesQueue.shift();

        // Create a new game session for the deleted challenge
        createGameSession(challenge_id, io);

        const sql = `DELETE FROM Challenges WHERE challenge_id = ?`;

        connection.query(sql, [challenge_id], (err, results) => {
          if (err) return reject(err);
          console.log('Challenge deleted with ID:', challenge_id);

          const creator_id = creatorsID[(createdChallengesQueue.length - 1 + creatorsID.length) % creatorsID.length];
          if (io) {
            console.log(`Emitting deleteChallenge event for creator_id: ${creator_id}`);
            io.emit('deleteChallenge', { creator_id, challenge_id }); // Emit delete event with challenge_id
          }

          resolve();
        });
      } else {
        resolve();
      }
    });
  }).catch(err => console.error(err));
}

function createGameSession(challenge_id, io) {
  const sql = `SELECT * FROM Challenges WHERE challenge_id = ?`;
  console.log(`Game session needs to be for : ${challenge_id}`);

  connection.query(sql, [challenge_id], (err, results) => {
    if (err) throw err;
    if (results.length > 0) {
      const challenge = results[0];
      const opponent_username = getRandomElement(names);
      const opponent_avatar = getRandomElement(avatars);

      const gameSessionSql = `INSERT INTO GameSessions (creator_username, opponent_username, creator_avatar, opponent_avatar, fee, prize)
                              VALUES (?, ?, ?, ?, ?, ?)`;

      connection.query(gameSessionSql, [
        challenge.creator_username,
        opponent_username,
        challenge.avatar,
        opponent_avatar,
        challenge.entry_fee,
        challenge.prize_money,
      ], (err, results) => {
        if (err) throw err;
        console.log('GameSession created for challenge ID:', challenge_id);

        const newRunningChallenge = {
          creator_username: challenge.creator_username,
          opponent_username,
          creator_avatar: challenge.avatar,
          opponent_avatar,
          fee: challenge.entry_fee,
          prize: challenge.prize_money,
        };

        if (io) {
          io.emit('newRunningGameSesions', newRunningChallenge); // Emit event
        }
      }); 
    }
  });
}

function startCronJobs(io) {
  function scheduleCreateJob() {
    const interval = getRandomElement(createIntervals);
    createTask = cron.schedule(`*/${interval} * * * * *`, () => {
      createChallenge(io);
      createTask.stop();
      scheduleCreateJob();
    });
  }

  function scheduleDeleteJob() {
    const interval = getRandomElement(deleteIntervals);
    deleteTask = cron.schedule(`*/${interval} * * * * *`, () => {
      deleteChallenge(io);
      deleteTask.stop();
      scheduleDeleteJob();
    });
  }

  if (!createTask) scheduleCreateJob();
  if (!deleteTask) scheduleDeleteJob();
}

function stopCronJobs() {
  if (createTask) {
    createTask.stop();
    createTask = null;
  }

  if (deleteTask) {
    deleteTask.stop();
    deleteTask = null;
  }
}

module.exports = {
  startCronJobs,
  stopCronJobs,
};