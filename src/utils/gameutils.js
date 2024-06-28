import { connectToDatabase } from "src/database/db";


// Function to  update wallet balance if user won the match 
export async function winnerWalletUpdate(userId,gameSessionId) {
    const connection = await connectToDatabase();
    try {
      const [users] = await connection.execute('SELECT * FROM Users WHERE user_id = ?', [userId]);
      const [gameSessions] = await connection.execute('SELECT * FROM GameSessions WHERE session_id = ?',[gameSessionId]);

      

      return rows.length ? rows[0] : null;

    } catch (error) {
      console.error('Error retrieving user by phone number:', error);
      throw error;
    } finally {
      connection.end();
    }
}
