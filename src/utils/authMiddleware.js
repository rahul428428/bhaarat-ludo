 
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
    
    if(!userId){
       const user = await getUserByPhoneNumber(phoneNumber);
       userId = user.user_id;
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
    
   console.log(" debbuging in authMiddleware",userId,decodedUserId , decodedRole ,  decodedPhoneNumber );

    if (decodedUserId !== userId && decodedRole === 'user' && decodedPhoneNumber !== phoneNumber ) {
      return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }

    // Pass authenticated user data to the route handler
    req.userData = userData;

    // Proceed to the route-specific logic
    return handler(req, res);
  };
}
