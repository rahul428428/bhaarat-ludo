 
import { getUserByPhoneNumber, verifyToken } from "./securityutils";
import { getPhoneNumberByUserId } from "./securityutils";

export default function authAdminMiddleware(handler) {
  return async (req, res) => {
    
    // Verify authentication token
    const token = req.headers.authorization?.replace('Bearer ', '');
    var {userId} = req.query;
    var phoneNumber ;
    if(userId != null){
      phoneNumber = await getPhoneNumberByUserId(userId);
    }
    
    if(phoneNumber==null){
      phoneNumber = req.body.phone_number;
    }

    const user = await getUserByPhoneNumber(phoneNumber);
    const tokenVersion = user.tokenVersion;

    if(user.role !== "admin"){
        return res.status(401).json({message : 'You dont have admin access'});
    }

    // console.log('print token ',token);
    
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: Missing token' });
    }

    const userData =  await verifyToken(token,phoneNumber);

    // Accessing the payload
   const decodedUserId = userData.userId;
   const decodedRole = userData.role;
   const decodedPhoneNumber = userData.phoneNumber;
   const decodedTokenVersion = userData.tokenVersion;

   console.log("debug authadminware",decodedTokenVersion,tokenVersion)
    

    if (decodedUserId !== userId && decodedRole === 'admin' && decodedPhoneNumber !== phoneNumber  && decodedTokenVersion !== tokenVersion) {
      return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }

    // Pass authenticated user data to the route handler
    req.userData = userData;

    // Proceed to the route-specific logic
    return handler(req, res);
  };
}
