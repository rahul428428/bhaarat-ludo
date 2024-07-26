import { connectToDatabase } from "src/database/db";
import speakeasy from 'speakeasy';
import jwt from 'jsonwebtoken';

// Function to generate a random secret key
export function generateSecret() {
    return speakeasy.generateSecret({ length: 20 }).base32;
}

// Function to get a user by phone number
export async function getUserByPhoneNumber(phoneNumber) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT * FROM Users WHERE phone_number = ?', [phoneNumber]);
        return rows.length ? rows[0] : null;
    } catch (error) {
        console.error('Error retrieving user by phone number:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to get a user by user ID
export async function getUserByUserId(userId) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT * FROM Users WHERE user_id = ?', [userId]);
        return rows.length ? rows[0] : null;
    } catch (error) {
        console.error('Error retrieving user by user ID:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to create a new user
export async function createUser(phoneNumber, secretKey, status) {
    const connection = await connectToDatabase();
    try {
        const randomUsername = generateRandomUsername();
        const [result] = await connection.execute('INSERT INTO Users (phone_number, secret_key, status, username) VALUES (?, ?, ?, ?)', [phoneNumber, secretKey, status, randomUsername]);
        return { id: result.insertId, phoneNumber, secretKey, status };
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to get a user's username by phone number
export async function getUsernameByPhoneNumber(phoneNumber) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT username FROM Users WHERE phone_number = ?', [phoneNumber]);
        return rows.length ? rows[0].username : null;
    } catch (error) {
        console.error('Error retrieving username by phone number:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to get a user's phone number by user ID
export async function getPhoneNumberByUserId(userId) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT phone_number FROM Users WHERE user_id = ?', [userId]);
        return rows.length ? rows[0].phone_number : null;
    } catch (error) {
        console.error('Error retrieving phone number by user ID:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to get creator ID by challenge ID
export async function getCreatorIdByChallengeId(challengeId) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT creator_id FROM Challenges WHERE challenge_id = ?', [challengeId]);
        return rows.length ? rows[0].creator_id : null;
    } catch (error) {
        console.error('Error retrieving creator ID by challenge ID:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to update the secret key of an existing user
export async function updateUserSecretKey(phoneNumber, newSecretKey) {
    const connection = await connectToDatabase();
    try {
        await connection.execute('UPDATE Users SET secret_key = ? WHERE phone_number = ?', [newSecretKey, phoneNumber]);
    } catch (error) {
        console.error('Error updating user secret key:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to update user status and token version by phone number
export async function updateUserStatusAndTokenVersionByPhoneNumber(phoneNumber, newStatus) {
    const connection = await connectToDatabase();
    try {
        await connection.execute('UPDATE Users SET status = ?, tokenVersion = tokenVersion + 1 WHERE phone_number = ?', [newStatus, phoneNumber]);
        return { success: true, message: 'User status updated successfully' };
    } catch (error) {
        console.error('Error updating user status:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to generate a random username
function generateRandomUsername() {
    const alphabets = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';

    let username = '';

    // Generate 5 alphabets with 2 random capital letters
    for (let i = 0; i < 5; i++) {
        if (i < 2) {
            username += alphabets[alphabets.length - 1 - Math.floor(Math.random() * 2)].toUpperCase();
        } else {
            username += alphabets[Math.floor(Math.random() * (alphabets.length - 2))];
        }
    }

    // Generate 3 random numbers
    for (let i = 0; i < 3; i++) {
        username += numbers[Math.floor(Math.random() * numbers.length)];
    }

    return username;
}

// Function to get secret key by phone number
export async function getSecret(phoneNumber) {
    const connection = await connectToDatabase();
    try {
        const [rows] = await connection.execute('SELECT secret_key FROM Users WHERE phone_number = ?', [phoneNumber]);
        if (rows.length === 0 || !rows[0].secret_key) {
            throw new Error('Secret key not found in database or empty');
        }
        return rows[0].secret_key;
    } catch (error) {
        console.error('Error fetching secret key:', error);
        throw error;
    } finally {
        connection.end();
    }
}

// Function to verify and decode JWT token
export async function verifyToken(token, phoneNumber) {
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        return decodedToken;
    } catch (error) {
        console.error('Token verification error:', error);
        return null;
    }
}
