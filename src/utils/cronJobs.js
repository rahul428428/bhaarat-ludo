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
    'जनेश', 'अनूप सिंह','shazad', 'sanju', 'ram niwas', 'pappu', 'nand kishor', 'deepak', 'nandi', 'aryan', 'jasvir', 'vikarm singh',
    'sudhir singh', 'ram chander', 'abhishek', 'sahil', 'jagmohan', 'bharat', 'sachin', 'raeeyan', 'bijender', 'vinod',
    'rajesh', 'umesh', 'pintu', 'rahul', 'piyus', 'anshum', 'nadeem', 'aslam', 'aman', 'rohit', 'hemant', 'shivam',
    'balraj', 'soyab', 'salman', 'sonu', 'ajay', 'dinesh', 'ashish', 'gourav', 'suraj', 'mukul', 'ajay kumar', 'raju',
    'puran', 'manav', 'shambhu', 'tauseek', 'sokin', 'kunal kumar', 'ramesh lal', 'amar singh', 'puneet', 'bablu',
    'pinki', 'jai', 'avid', 'buddha', 'monu', 'vinay kumar', 'ayush', 'anil kumar', 'vijay kumar', 'monupal', 'jarnail singh',
    'harsh', 'amrjeet', 'vishal', 'joginder', 'chhotu', 'dara singh', 'आशीष', 'sandeep', 'basibul',
    'dharmender', 'rameh chand', 'ravi', 'dhulin', 'banwari lal', 'parem varma', 'narender', 'ilyas', 'rafeddin',
    'manjeet', 'dharampal', 'narayan lal', 'shital', 'umesh', 'jafar ali', 'vikas', 'bittu', 'deni', 'gopal lal',
    'naveen lal', 'lalu', 'maan singh', 'tarun', 'shiv prasad', 'dilvar', 'abhishek', 'parkash', 'pritam', 'mukesh kumar',
    'mannu', 'nadeem', 'said ahmed', 'jeetu', 'rinku', 'mo. vahid', 'ashok agrrwal', 'prinsh', 'jai kishan', 'vinod kumar',
    'sivam', 'lalchand', 'suraj pal', 'rahul', 'suresh','rinku', 'kalu lal', 'bunda ram', 'shjad ali', 'kauva', 'sethi', 'manoj', 'deepak', 'sukhbir', 'prem', 'babu lal',
    'madan', 'kamal', 'abhisek', 'rajdev', 'rohtash', 'nitin', 'malkeet', 'poma ram', 'yasin', 'suresh', 'julfikar',
    'kundan', 'jaibir', 'tilakraj', 'rahul', 'vipin', 'vicky', 'sahnaj', 'suwa lal', 'pintu', 'shahid', 'satish', 'tarun',
    'vivek', 'prince', 'amit', 'devesh', 'manoj', 'arun','chunaram', 'arjun', 'vikrant', 'rinku', 'rohit', 'suraj', 'umar', 'suresh', 'rajiv shah', 'rahul', 'javed',
    'karishan', 'rajkumar', 'adil', 'aman', 'yadvir', 'ganga ram', 'ramniwas', 'gulshan singh', 'unknown', 'sunil',
    'nadeem', 'salman', 'tariq', 'gopal', 'banti', 'satish', 'atif', 'shivam', 'महेश', 'sauhal', 'lokesh', 'sajid',
    'arun', 'adarsh', 'sanny', 'mukesh', 'virender','ghantoli', 'nitin', 'adil', 'subhash', 'sushil', 'muzmil', 'abhinav', 'shivraj',
    'riyajul', 'anoop roy', 'chandpreet', 'ved pal', 'leelu', 'sahnabaj', 'rahul singh',
    'nabi hussain', 'ajay', 'ram kuamr', 'nanak chand', 'santram', 'karan',
    'vijaypal', 'titu', 'kishan singh', 'aman bhatt', 'mayank' ,'pandey ji', 'sachin tomar',
    'ashwani', 'dev', 'satpal kaura', 'jaspreet', 'satendra', 'pintu', 'sabir', 'rajesh',
    'vivek', 'laxman', 'subhan', 'manoj', 'kamal', 'rahul', 'rohit', 'jatin',
    'raju', 'monu', 'raj kumar', 'nehda ka', 'sohal pal', 'ajay sadana', 'tulcharam',
    'jitendra', 'santosh ji', 'punkaj', 'dashrath', 'adalat', 'ranjeet', 'sumnesh',
    'ashok kumar','ram niwas', 'sonu', 'suraj', 'raju', 'rajesh', 'sumesh', 'sajan', 'fahim', 
    'danish', 'menpal', 'vikash', 'hitlar', 'kala', 'faiyaaz', 'salim kha', 
    'aaftab', 'vinayak', 'dilshad', 'mohd. kaish', 'braj mohan', 'neeraj', 
    'netram', 'akram ali', 'hansraj', 'afjal', 'amir khan', 'pankaj', 'maisan', 
    'nadem', 'ajit', 'sorab', 'amar nath', 'jitesh', 'manjeet', 'kouchu', 
    'rma kant', 'mujeeb', 'amit pal', 'chunni lal', 'krish', 'saud', 'ankit', 
    'chandan','राम रतन', 'आकाश', 'आमिर', 'परवीन', 'संदीप', 'सलमान', 'राजा राम', 
    'रोहित', 'अनूप', 'रफी', 'दीपु', 'गौरव', 'जोनी', 'जय कुमार', 'फिरोज', 
    'दीपक', 'राजबीर', 'अरुण', 'भूरा राम', 'अर्जुन', 'छोटू', 'अल्ताब', 'राजू', 
    'मोहम्मद अफजल', 'राजू', 'सतपाल', 'सुमित', 'याकूब', 'अर्शद', 'प्रिंस', 'रवि', 
    'सलीम', 'मुज़ामिल', 'अमर', 'शिशपाल', 'आदर्श', 'लेखराम', 'कृष्ण', 'मोहसिन', 
    'हरदेव', 'विरेंद्र', 'रामनाथ', 'अनिल' , 'राकेश', 'सचिन', 'आदिल', 'शाहबाज', 'राहुल', 'उपेंद्र', 'बाबर', 
    'रवि', 'ओमकार', 'विकास', 'लतेश', 'आशीष', 'कृष्ण', 'राजू', 
    'सोनू', 'हंसराज', 'नासिर', 'कपिल', 'आदित्य',, 'परवीन', 
    'राजू', 'पंकज', 'दीपक', 'उर्मिला', 'पंकज','दीपक ताक', 'जिशांत', 'रीहान', 'दलपत', 'दीपा राम', 'दीराज', 'बुधू', 
    'मौशीद', 'नंद लाल', 'लव', 'दीपक', 'अनिल', 'विशाल', 'विनय', 
    'आशू', 'आसिफ', 'अंसार', 'जुबेर', 'दीपक', 'विष्णु', 'बीराम', 'कपिल', 
    'बीर सिंह', 'मीरा देवी', 'मोहित', 'विनोद', 'दाना राम', 'आहिम', 'इमरान', 
    'मोहसिन', 'रामू', 'लाला', 'राजा', 'संजय', 'कमल', 'सौरभ', 'अर्शद', 
    'राजा', 'मनीष', 'राहुल', 'सुरेश', 'सलीम', 'सुभाष', 'जीत पाल', 
    'मृत्युञ्जय', 'सत्ताराम', 'योगेश', 'सुमन', 'राहुल', 'साबिर','सुरज', 'राजन', 'अयूब अली', 'विकाश', 'कैलाश', 'शबीर', 'बनजू', 
    'अरविंद', 'सोनू', 'रोहित', 'राज', 'दया नंद', 'संतोष', 'मनोज', 
    'पप्पू', 'रणबीर', 'माजिद', 'बाबूलाल', 'बरकत', 'सोहेल', 'आनंद', 
    'गुलशन', 'आशोक', 'आशीष', 'संजय', 'सुमित', 'राणा', 'वंश गोयल', 
    'जगबीर', 'मोहित', 'प्रकाश', 'दिनेश', 'वकील', 'दीपक', 'राजू', 
    'राजीव', 'योगेश', 'विकास', 'बंसी लाल', 'रामा नंद', 'ललित कुमार' , 'सतीश', 'जावेद', 'मोहित', 'बब्लू', 'मदन', 'दुलाल', 'आमिर', 
    'तनुजा', 'दीपक', 'इमरान', 'हसीना', 'नीतू', 'आशीष', 'साजिद', 'तोफीक', 
    'आदान', 'राजा', 'वशु', 'मनोज', 'सुंदर', 'फरमान', 'परवेज', 'राजू', 
    'महेश', 'अलीम', 'हेमराज', 'नरेश','अविनाश', 'सगीर', 'वसीम', 'मुकेश', 'शाहिद', 'गौतम', 'राजू', 'सुरेश', 
    'संजीव', 'दिलशाद', 'आशा', 'आकाश', 'रिंकू', 'राहुल', 'छोटू', 'अमित', 
    'बंटी', 'मोनू', 'अजय', 'एलियास', 'कासिम', 'बिपिन', 'राजू', 'सुरज'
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

const entryFees = [500, 800,700,650,650,900,1200,840,840,650,600,700,550,950, 1000, 500, 800, 1000, 500, 800, 1000, 500, 800, 1000, 500, 800, 1000, 1500, 3500, 4000, 15000, 10000, 2000, 3000, 5000, 4500, 2500, 6000];
// Increase intervals to fast  down the creation and deletion process
// const createIntervals = [10, 15, 20, 25, 30, 35, 40, 45, 50];
// const deleteIntervals = [20, 25, 30, 35, 40, 45, 50, 60, 70];

// Increase intervals to medium slow  down the creation and deletion process
// const createIntervals = [51, 137, 80, 95, 80, 110, 120, 30, 60,80,70,5,4,10];
// const deleteIntervals = [51, 137, 80, 95, 80 ,45, 50, 60, 70,30,40,50,44,60];

// Increase intervals to super slow  down the creation and deletion process
const createIntervals = [100, 150, 200, 250, 30, 35, 40, 450, 500];
const deleteIntervals = [200, 250, 300, 350, 40, 450, 50, 600, 700];

// const createIntervals = [500, 800, 400, 1000, 1500, 2000, 3000, 1800, 1200, 2200, 2500];
// const deleteIntervals = [100, 300, 400, 200, 700, 900, 1500, 2200, 3000, 1800, 1300, ];

const creatorsID = [19, 20, 21, 22, 24, 25, 28];
let currentCreatorIndex = 0;
let createdChallenges = [];
let currentDeleteIndex = 0;

let createTask;
let deleteTask;

function getRandomElement(array) {
  return array[randomInt(0, array.length)];
}

function getNextCreatorID() {
  const creatorID = creatorsID[currentCreatorIndex];
  currentCreatorIndex = (currentCreatorIndex + 1) % creatorsID.length;
  return creatorID;
}

function createChallenge(io) {
  return new Promise((resolve, reject) => {
    connection.query(`SELECT COUNT(*) AS count FROM Challenges WHERE status = 'active'`, (err, results) => {
      if (err) return reject(err);
      const count = results[0].count;

      if (count < 5) {
        const creator_id = getNextCreatorID();
        const creator_username = getRandomElement(names);
        const avatar = getRandomElement(avatars);
        const entry_fee = getRandomElement(entryFees);
        const prize_money = 0.95 * entry_fee;

        const sql = `INSERT INTO Challenges (creator_id, creator_username, avatar, entry_fee, prize_money, status)
                     VALUES (?, ?, ?, ?, ?, 'active')`;

        connection.query(sql, [creator_id, creator_username, avatar, entry_fee, prize_money], (err, results) => {
          if (err) return reject(err);
          const challenge_id = results.insertId;
          const createdTime = Date.now();
          createdChallenges.push({ challenge_id, createdTime });
          console.log('Challenge created with ID:', challenge_id);

          const newChallenge = {
            challenge_id,
            creator_id,
            creator_username,
            entry_fee,
            prize_money,
            avatar
          };

          if (io) {
            io.emit('newChallenge', newChallenge); // Emit event
          }
          resolve();
        });
      } else {
        resolve(); // No need to create more challenges
      }
    });
  });
}

function createGameSession(challenge_id, io) {
  return new Promise((resolve, reject) => {
    // Get challenge details
    const sql = `SELECT * FROM Challenges WHERE challenge_id = ?`;

    connection.query(sql, [challenge_id], (err, results) => {
      if (err) return reject(err);
      if (results.length > 0) {
        const challenge = results[0];
        const opponent_username = getRandomElement(names);
        const opponent_avatar = getRandomElement(avatars);

        const gameSessionSql = `INSERT INTO GameSessions (challenge_id, creator_username, opponent_username, creator_avatar, opponent_avatar, fee, prize)
                                VALUES (?, ?, ?, ?, ?, ?, ?)`;

        connection.query(gameSessionSql, [
          challenge.challenge_id,
          challenge.creator_username,
          opponent_username,
          challenge.avatar,
          opponent_avatar,
          challenge.entry_fee,
          challenge.prize_money
        ], (err, results) => {
          if (err) return reject(err);
          console.log('GameSession created for challenge ID:', challenge_id);

          const newRunningChallenge = {
            challenge_id,
            creator_username: challenge.creator_username,
            opponent_username,
            fee: challenge.entry_fee,
            prize: challenge.prize_money
          };

          if (io) {
            io.emit('newRunningGameSesions', newRunningChallenge); // Emit event
          }
          resolve();
        });
      } else {
        resolve(); // No challenge found
      }
    });
  });
}

function deleteChallenge(io) {
  return new Promise((resolve, reject) => {
    if (createdChallenges.length > 0) {
      const { challenge_id, createdTime } = createdChallenges[currentDeleteIndex];
      const currentTime = Date.now();
      const minDelay = 60000; // 60 seconds delay before a challenge can be deleted

      if (currentTime - createdTime >= minDelay) {
        // Randomly decide whether to create a game session for this deleted challenge
        if (Math.random() > 0.5) {
          createGameSession(challenge_id, io).then(() => {
            const sql = `DELETE FROM Challenges WHERE challenge_id = ?`;

            connection.query(sql, [challenge_id], (err, results) => {
              if (err) return reject(err);
              console.log('Challenge deleted with ID:', challenge_id);

              const creator_id = creatorsID[currentDeleteIndex % creatorsID.length];
              currentDeleteIndex = (currentDeleteIndex + 1) % createdChallenges.length;
              createdChallenges.splice(currentDeleteIndex, 1);

              // Emit delete event
              if (io) {
                console.log(`Emitting deleteChallenge event for creator_id: ${creator_id}`);
                io.emit('deleteChallenge', { creator_id });
              }
              resolve();
            });
          }).catch(err => reject(err));
        } else {
          // Skip creating game session and delete challenge directly
          const sql = `DELETE FROM Challenges WHERE challenge_id = ?`;

          connection.query(sql, [challenge_id], (err, results) => {
            if (err) return reject(err);
            console.log('Challenge deleted with ID:', challenge_id);

            const creator_id = creatorsID[currentDeleteIndex % creatorsID.length];
            currentDeleteIndex = (currentDeleteIndex + 1) % createdChallenges.length;
            createdChallenges.splice(currentDeleteIndex, 1);

            // Emit delete event
            if (io) {
              console.log(`Emitting deleteChallenge event for creator_id: ${creator_id}`);
              io.emit('deleteChallenge', { creator_id });
            }
            resolve();
          });
        }
      } else {
        // Skip deleting this challenge and try the next one
        currentDeleteIndex = (currentDeleteIndex + 1) % createdChallenges.length;
        resolve();
      }
    } else {
      resolve(); // No challenges to delete
    }
  });
}

function startCronJobs(io) {
  if (!createTask) {
    createTask = cron.schedule('*/10 * * * * *', async () => {
      const n = randomInt(3, 7); // Random number between 3 and 6
      for (let i = 0; i < n; i++) {
        const interval = getRandomElement(createIntervals);
        await new Promise(resolve => setTimeout(resolve, interval));
        await createChallenge(io);
      }
    }, {
      scheduled: true
    });
    console.log('Create cron job started');
  }

  if (!deleteTask) {
    deleteTask = cron.schedule('*/10 * * * * *', async () => {
      const n = randomInt(3, 7); // Random number between 3 and 6
      for (let i = 0; i < n; i++) {
        const interval = getRandomElement(deleteIntervals);
        await new Promise(resolve => setTimeout(resolve, interval));
        await deleteChallenge(io);
      }
    }, {
      scheduled: true
    });
    console.log('Delete cron job started');
  }
}

function stopCronJobs() {
  if (createTask) {
    createTask.stop();
    createTask = null;
    console.log('Create cron job stopped');
  }

  if (deleteTask) {
    deleteTask.stop();
    deleteTask = null;
    console.log('Delete cron job stopped');
  }

  // Close the database connection when stopping the cron jobs
  connection.end(err => {
    if (err) throw err;
    console.log('Database connection closed');
  });
}

module.exports = {
  startCronJobs,
  stopCronJobs
};