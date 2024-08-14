// utils/cronJobs.js

const cron = require('node-cron');
const { randomInt } = require('crypto');
const { Mutex } = require('async-mutex');
import { connectToDatabase } from "src/database/db";

 


const names = [
  'barjraj', 'amit', 'kushal', 'kasid', 'sanjay', 'abhi', 'chanderpal', 
  'aman', 'khursid', 'rajeev', 'durgesh', 'nahar singh', 'ram kumar', 
  'sunder paal', 'rohit', 'sparsh', 'santosh', 'dinesh', 'gulshan', 
  'nausad', 'md. afsar', 'moti lal', 'raj kumar', 'chotelal', 'rupesh', 
  'midda', 'ram singh', 'sarain', 'riyasat ali', 'sumit', 'arindra', 
  'kali charan', 'vikash', 'mohan singh', 'hemant', 'shivam', 'yash mittal', 'im Khiladi', 
  'aakash', 'chandesh', 'sumit mitra', 'irfan', 'azaruddin', 'mukul yadav', 'Tera Baap',
  'manoj', 'raja babu', 'pawan', 'sandeep', 'parvesh', 'jamil khan', 'jethaLal',
  'yogi ji', 'mohd shakib', 'rahul kumar', 'rajender', 'suraj', 'rizwan', 'Gurjar don',
  'md mustafa', 'har parsad', 'deepak', 'rahul', 'abhishekh', 'ankit', 
  'mohd aakib', 'arjun', 'lalit rana', 'tammanne', 'ajay', 'silencer', 'A Duggal',
  'akhilesh', 'nitin', 'aslam allam', 'adnan', 'vijay', 'yogesh', 'kabir', 
  'sarvesh', 'akash gupta', 'vivek', 'vansu dev', 'shyam kumar', 'shafibul', 
  'shiv kumar', 'som dutt', 'bablu regar', 'rajkumar', 'mubarik', 'niraj', 'hero no. 1',
  'axat', 'akkash', 'himanshu', 'harsh dagar', 'anil kumar', 'sachin', 'Baklol',
  'bhupender', 'ajay kumar', 'yognder', 'subhash', 'vikas', 'vinod', 
  'salman007', 'mohan kumar', 'imamudeen', 'tarjan', 'murari', 'ramvilash', 
  'jagdish', 'mohd shahid', 'kuldeep', 'talim', 'balraj', 'rohit kumar', 
  'babalu sen', 'rustam shah', 'sukhdev', 'beeru', 'vipin', 'manish garg', 
  'guddu', 'amit kumar', 'shadab', 'rakesh', 'abhishek', 'gulfam', 'Tommy',
  'mohit maan', 'amarjeet', 'satyadev', 'rishi', 'esrail khan', 'saddam', 'Tera Jija',
  'jai singh', 'sunil kumar', 'ram kishan', 'arun', 'virender', 'bishun', 'Sasur ji',
  'kishan', 'mohd kausar', 'rajbir', 'vinod lal', 'krishan', 'ram ji', 'Ch0ta Don', 
  'jony', 'amardeep', 'bharat', 'azaz', 'raja kumar', 'parveen', 'madan', 
  'rashid', 'jitender', 'pawan kumar', 'pintu kumar', 'deep', 'dharmbir', 'Gullu', 
  'avinsh', 'karan', 'sagar', 'nikhil', 'raman', 'abhijeet', 'anshu', 'Fighterr',
  'sahil', 'aditya som', 'gaurav', 'sunil', 'ravi kumar', 'vishvash', 'Guddu bhaiya', 
  'gurjar boy', 'kayamuddin', 'lala bhai', 'kishan rai', 'mohd afzal', 'satender', 
  'mobin', 'vipul', 'rajmani', 'mohan', 'farid', 'gappu', 'nazeem', 'Boti masala',
  'aamir', 'gautam', 'prakul', 'birjesh', 'sahil tigga', 'ikramuddin', 
  'sajan', 'molu', 'dilawar', 'ajahar', 'sanjeev', 'prem chand', 'sant atma', 
  'ashish', 'kamre alam', 'md. raju', 'satpal', 'ram pyare', 'suraj singh', 
  'ashfaq', 'shaid','विकास गुप्ता', 'विजय सिंह', 'हरी राम', 'मनोज कुमार', 'पराश दास', 
    'मेहराज', 'चेतन', 'भंवर लाल', 'सनव्वर', 'मुश्ताक', 'वकील', 
    'बिलाल मलिक', 'मुकेश', 'सनी', 'राजू सिंह', 'सोबित सैनी', 
    'इंदर दत्त', 'शाकिर', 'किरण', 'राजन', 'आयुष', 'सेहबूब', 'मनीष', 
    'दिवराज', 'कमलेश', 'अजरुद्दीन', 'इंदरजीत', 'गोलू', 'लोकेश', 
    'मुकुल वर्मा', 'रिजकपाल', 'जय किशन', 'शिशराम', 'अजीत', 'दिलीप', 
    'मोनू', 'रमेश', 'सावन गुप्ता', 'मुन्ना लाल', 'सौरभ', 'अवधेश', 
    'नानक चंद', 'विकास कुमार', 'आशु', 'मनजीत', 'जैपाल', 'कासिम', 
    'मोनू कुमार', 'उधम', 'सौरभ', 'रविंदर', 'शाहिद', 'इश्तकर', 
    'पुनीत जैन', 'रशब', 'प्रफुल नाग', 'दीपक राणा', 'नरेंद्र', 
    'अंकुश', 'लाल चंद', 'पंकज', 'किरण पाल', 'अनवर', 'गौरव', 'अब्बास', 
    'अविनाश', 'रविश', 'हुकुम चंद', 'आकाश तोमर', 'रेखाई', 'वसुदेव', 
    'गोल्डी', 'देवेंद्र', 'वीर', 'मो. आमिर', 'बब्लू', 'गौरव', 'गुड्डू राय', 
    'अमरपाल', 'मोमिन', 'परमिंदर', 'मुस्तफा', 'अजय हलदर', 'धर्मेंद्र', 
    'सुरेश', 'पार्थ मदन', 'अभिमन्यु', 'रोहन', 'राजू गर्ग', 'राम दयाल', 
    'कन्हैया', 'मुशर्रफ', 'प्रेम', 'गोपाल', 'महावीर', 'इंद्र सैण', 'सोनी', 
    'अरुण कुमार', 'वीर सिंह', 'अमन दहिया', 'रam Ji', 'रामजान खान', 'सुंदर', 
    'ओमप्रकाश', 'अलोक तिवारी', 'बहादुर', 'शारदानंद', 'शशि कांत', 
    'मो. तवरेज', 'अम्रुदिन', 'शहनवाज', 'बृज राज', 'अमन कुमार', 
    'विजय कुमार', 'सुरेंद्र', 'नवीन', 'राम निवास', 'अमर', 
    'नन्हू खान', 'राजा राम', 'ऋषभ', 'जियाबुल', 'जग मोहन', 'राज कपूर', 
    'मो. फैजान', 'श्याम', 'मो. फिरोज', 'भग चंद', 'प्रभात', 
    'ननग्राम', 'गौतम', 'गोविंद', 'सुरेंदर', 'छोटेलाल', 
    'अब्दुल कादिर', 'शंभू', 'बब्लू', 'राम लदाइके', 'राजू', 'यसीब', 
    'सुषांत', 'ओम प्रकाश', 'अडर्सन', 'फित्रत', 'सोमदत्त', 'शिवा', 
    'राजीव झा', 'विशाल', 'मुकेश सोनी', 'सोनू', 'अमृत पटेल', 'तौसिन', 
    'राजवीर', 'अन्नू', 'ओमबीर सिंह', 'आनंद', 'यामीन', 'रवि सिंह', 'वासिम', 
    'बिरजू', 'प्रदीप', 'अयूब खान', 'राम जतन', 'अजहर अली', 'तुफैल', 
    'अफरीदी', 'ताहिर', 'रवि', 'अभय', 'अनुज तिवारी', 'इंदरपाल', 'आस्तो', 
    'छोटू शाह', 'निर्मल', 'निरंजन', 'मंटू कुमार', 'फिराकत अली', 'आकाश', 
    'अंधव', 'अखिल कुमार', 'रणबीर', 'सिकंदर', 'अर्जुन सिंह', 'दलीप शाह', 
    'रामलाल', 'सोहन लाल', 'विनोद कुमार', 'लक्ष्मण', 'मिलन', 'श्री कांत', 
    'मोहित', 'समीर', 'समाध', 'शंकर', 'टिक्कू', 'जाट साहब 💪', 'Ms Dhoni👊',
    'जनेश', 'अनूप सिंह','shazad', 'sanju', 'ram niwas', 'pappu', 'nand kishor', 'deepak', 'nandi', 'aryan', 'jasvir', 'vikram singh',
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
    'राजू', 'पंकज', 'दीपक', 'पंकज','दीपक ताक', 'जिशांत', 'रीहान', 'दलपत', 'दीपा राम', 'दीराज', 'बुधू', 
    'मौशीद', 'नंद लाल', 'लव', 'दीपक', 'अनिल', 'विशाल', 'विनय', 
    'आशू', 'आसिफ', 'अंसार', 'जुबेर', 'दीपक', 'विष्णु', 'बीराम', 'कपिल', 
    'बीर सिंह', 'मीरा देवी', 'मोहित', 'विनोद', 'दाना राम', 'आहिम', 'इमरान', 
    'मोहसिन', 'रामू', 'लाला', 'राजा', 'संजय', 'कमल', 'सौरभ', 'अर्शद', 
    'राजा', 'मनीष', 'राहुल', 'सुरेश', 'सलीम', 'सुभाष', 'जीत पाल', 
    'मृत्युञ्जय', 'सत्ताराम', 'योगेश', 'राहुल', 'साबिर','सुरज', 'राजन', 'अयूब अली', 'विकाश', 'कैलाश', 'शबीर', 'बनजू', 
    'अरविंद', 'सोनू', 'रोहित', 'राज', 'दया नंद', 'संतोष', 'मनोज', 
    'पप्पू', 'रणबीर', 'माजिद', 'बाबूलाल', 'बरकत', 'सोहेल', 'आनंद', 
    'गुलशन', 'आशोक', 'आशीष', 'संजय', 'सुमित', 'राणा', 'वंश गोयल', 
    'जगबीर', 'मोहित', 'प्रकाश', 'दिनेश', 'वकील', 'दीपक', 'राजू', 
    'राजीव', 'योगेश', 'विकास', 'बंसी लाल', 'रामा नंद', 'ललित कुमार' , 'सतीश', 'जावेद', 'मोहित', 'बब्लू', 'मदन', 'दुलाल', 'आमिर', 
    'दीपक', 'इमरान', 'आशीष', 'साजिद', 'तोफीक', 
    'आदान', 'राजा', 'वशु', 'मनोज', 'सुंदर', 'फरमान', 'परवेज', 'राजू', 
    'महेश', 'अलीम', 'हेमराज', 'नरेश','अविनाश', 'सगीर', 'वसीम', 'मुकेश', 'शाहिद', 'गौतम', 'राजू', 'सुरेश', 
    'संजीव', 'दिलशाद', 'आकाश', 'रिंकू', 'राहुल', 'छोटू', 'अमित', 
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
  '/assets/avatars/avatar-siegbert-gottfried.png',
  '/assets/avatars/avatar-harni-cretas.png',
  '/assets/avatars/avatar-vegas-antolo.png',
  '/assets/avatars/avatar-oska-turky.png',
  '/assets/avatars/avatar-crinte-pelize.png',
  '/assets/avatars/avatar-vigkos-fonmel.png',
  '/assets/avatars/avatar-wetern-recesa.png',
  '/assets/avatars/avatar-yernio-essera.png',
  '/assets/avatars/avatar-mutto-decsan.png',
  '/assets/avatars/avatar-klyto-prioza.png',
  '/assets/avatars/avatar-leklos-olohen.png'
];

// const entryFees = [ 450,450,400,400,890,700,650,650,950,640,840,650,600,700,750,950, 1000, 590, 850, 1000, 500, 800, 1000,  1000, 800, 1000, 1500, 570, 4000, 2000, 640, 500,  480,2000,890];

const entryFees = [350,350,350,400,290,280,500,550,600,400,450,480,630, 990,950,640,840,1650,1000,700,1050,950, 1320,1350,770,760, 1590,750,670,680,880,950, 1020, 1500, 800, 1100,  1150, 800, 1250, 1500, 1570, 960, 1000, 1420, 1500,  1480,2000,1250,990];

// 50,80,100,120,140,150,20
// const entryFees = [150,180,200,500,550,750,850,250,480, 290,720,540,190,200,250,350,350,350,400,580, 880,700,650,900,970,420,840,840,650,600,700,520,950, 1000, 800, 300, 500, 800, 1200, 800, 800, 300, 550, 350, 400, 480, 300, 670, 450, 250];

// Increase intervals to fast  down the creation and deletion process
// const createIntervals = [10, 15, 20, 25, 30, 35, 40, 45, 50];
// const deleteIntervals = [20, 25, 30, 35, 40, 45, 50, 60, 70];

// Increase intervals to medium slow  down the creation and deletion process
// const createIntervals = [240000,480000,370000,339000,220000,180000,350000,310000,240000,480000,370000,339000,220000,180000,350000,310000,,240000,480000,370000,339000,220000,180000,350000,310000];
// const deleteIntervals =  [240000,480000,370000, 339000,220000,180000,350000,310000,240000,480000,370000,339000,220000,180000,350000,310000,240000,480000,370000,339000,220000,180000,350000,310000];

// // perfect intervals
const createIntervals = [200, 250, 300, 350, 40, 450, 30, 450, 500];
const deleteIntervals = [100, 150, 200, 250, 30, 35, 50, 600, 700];

// //  intervals in seconds
// const createIntervals = [1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000,1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000,1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
// const deleteIntervals = [2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000];
// // // // // // 
// const delayIntervals = [100, 1500, 2000, 2500, 3000, 350, 400, 450, 500,1000, 1500, 2000, 250, 3000, 300, 400, 450, 500,1000, 1500, 2000, 2500, 3000, 3500, 4000, 450, 500];

// const delayIntervals =  [240000,220000,180000,350000,310000,240000,480000,370000,339000,220000,180000,350000,310000];


const creatorsID = [19, 20, 21, 22,23, 24, 25,26, 27, 28, 29];
let currentCreatorIndex = 0;
const createdChallengesQueue = [];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
    return new Promise(async (resolve, reject) => {
      const randomDelay = getRandomElement(delayIntervals);
      await delay(randomDelay);

      const connection = await connectToDatabase();
      try {
        const [results] = await connection.execute(`SELECT * FROM Challenges WHERE status = ?`, ['active']);
        const count = results.length;

        console.log("debug create challenge in cronJOb", results, count);

        if (count < 4) {
          const creator_id = getNextCreatorID();
          const creator_username = getRandomElement(names);
          const avatar = getRandomElement(avatars);
          const entry_fee = getRandomElement(entryFees);
          const prize_money = 2 * 0.95 * entry_fee;

          const [result] = await connection.execute(
            `INSERT INTO Challenges (creator_id, creator_username, avatar, entry_fee, prize_money) VALUES (?, ?, ?, ?, ?)`,
            [creator_id, creator_username, avatar, entry_fee, prize_money]
          );

          const challenge_id = result.insertId;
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
        } else {
          resolve();
        }
      } catch (error) {
        console.error('Error creating challenge:', error);
        reject(error);
      } finally {
        await connection.end();
      }
    });
  }).catch(err => console.error(err));
}

async function deleteChallenge(io) {

  await deleteMutex.runExclusive(() => {
    return new Promise(async (resolve, reject) => {
      if (createdChallengesQueue.length > 0) {
        const challenge_id = createdChallengesQueue.shift();
        const randomDelay =  getRandomElement(delayIntervals);
        
        await delay(randomDelay);

        // Create a new game session for the deleted challenge

        if (Math.random() > 0.5) {
          createGameSession(challenge_id, io);
        }


        const connection = await connectToDatabase();

        try {
            await connection.execute(`DELETE FROM Challenges WHERE challenge_id =${challenge_id}`);
            // console.log('Challenge deleted with ID:', challenge_id);
            const creator_id = creatorsID[(createdChallengesQueue.length - 1 + creatorsID.length) % creatorsID.length];
            if (io) {
              // console.log(`Emitting deleteChallenge event for creator_id: ${creator_id}`);
              io.emit('deleteChallenge', { creator_id, challenge_id }); // Emit delete event with challenge_id
            }
  
            resolve();
        } catch (error) {
            console.error('Error deleting challenge:', error);
            reject(error);
        } finally {
            await connection.end();
        }
      } else {
        resolve();
      }
    });
  }).catch(err => console.error(err));
}

async function createGameSession(challenge_id, io) {
 
  const connection = await connectToDatabase();
    try {
         
     const [results] = await connection.execute(`SELECT * FROM Challenges WHERE challenge_id = ${challenge_id}`);

      if (results.length > 0) {

        console.log('debug createGameSession in CRON:', results.length);


        const challenge = results[0];

        console.log('debug createGameSession in CRON:', challenge);
        const creator_username = challenge.creator_username;
        const creator_avatar = challenge.avatar;
        const fee = challenge.entry_fee;
        const prize = challenge.prize_money;
        const opponent_username = getRandomElement(names);
        const opponent_avatar = getRandomElement(avatars);
        

        await connection.execute(`INSERT INTO GameSessions (creator_username, opponent_username, creator_avatar, opponent_avatar, fee, prize) VALUES ('${creator_username}', '${opponent_username}','${creator_avatar}' , '${opponent_avatar}', ${fee}, ${prize})`);
  
          // console.log('GameSession created for challenge ID:', challenge_id);
  
          const newRunningChallenge = {
            challenge_id, 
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
      
      }

    } catch (error) {
        console.error('Error deleting challenge:', error);
    } finally {
        await connection.end();
    }

}

function startCronJobs(io) {

  console.log('Cron Job Started Successfully' );

  function scheduleCreateJob() {
    const interval = getRandomElement(createIntervals);
    // const interval = 7000;
    console.log('challenge create Cron  created for interval:', interval);
    createTask = cron.schedule(`*/${interval} * * * * *`, () => {
      createChallenge(io);
      createTask.stop();
      scheduleCreateJob();
    });
  }

  function scheduleDeleteJob() {
    const interval = getRandomElement(deleteIntervals);
    // const interval = 2500;
    console.log('delete create Cron  created for interval:', interval);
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

  console.log('Cron Job Stopped Successfully' );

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