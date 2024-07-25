 
import { getUserByPhoneNumber, verifyToken } from "./securityutils";
import { getPhoneNumberByUserId } from "./securityutils";

export default function authMiddleware(handler) {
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
    
    if(!userId){
       userId = user.user_id;
    }

    const tokenVersion = user.tokenVersion;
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
   const userROle = user.role;
   
   if (decodedUserId !== userId && decodedRole === userROle && decodedPhoneNumber === phoneNumber  && decodedTokenVersion !== tokenVersion) {
     
      return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }

    // Pass authenticated user data to the route handler
    req.userData = userData;

    // Proceed to the route-specific logic
    return handler(req, res);
  };
}
