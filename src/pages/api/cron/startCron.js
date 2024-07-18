// pages/api/cron/startCron.js

import {startCronJobs}  from "src/utils/cronJobs"
import authAdminMiddleware from "src/utils/authAdminMiddleware";

export default authAdminMiddleware(function handler(req, res) {
  if (req.method === 'POST') {
    const io = res.socket.server.io;
    startCronJobs(io);
    res.status(200).json({ message: 'Cron jobs started' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
})
