// pages/api/cron/stopCron.js
 
import {stopCronJobs} from "src/utils/cronJobs"
import authAdminMiddleware from "src/utils/authAdminMiddleware";

export default authAdminMiddleware( function handler(req, res) {
  if (req.method === 'POST') {
    stopCronJobs();
    res.status(200).json({ message: 'Cron jobs stopped' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
})
