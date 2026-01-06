import EncryptedStorage from 'react-native-encrypted-storage';

import { User } from '@model/User'
import { UserRole } from '@enum/UserRole'
import { encryptAES256, decryptAES256 } from '@cryptography/AESCryptoService'

const USER_SESSION = 'user_session';
const USER_STORAGE = 'user_storage';

export const getCurrentUserSession = async (): Promise<User | null> => {
	try {
		const userString = await EncryptedStorage.getItem(USER_SESSION);
		if (userString)
			return JSON.parse(userString) as User;
	} catch (error) {
		console.error('Error in getting User Session', error);
		return null;
	}

	return null;
}

export const clearCurrentUserSession = async () => {
	try {
		await EncryptedStorage.removeItem(USER_SESSION);
	} catch (error) {
		console.error('Error in clearing user session', error);
	}
}

export const processUserLogin = async (user: User): Promise<User | null> => {
	try {
		// NOTE: This is for Demonstration Purpose. 
		// Actual Real-Life App, User is stored and retrieve into and from Backend Database.
		const usersString = await EncryptedStorage.getItem(USER_STORAGE);
		if (usersString) {
			const users = JSON.parse(usersString);
			console.log(users);

			const userFound = users.find((item) => {
				const isEmailSame = item.email.toLowerCase() === user.email.toLowerCase();
				const isPasswordSame = decryptAES256(item.password) === user.password;
				return isEmailSame && isPasswordSame;
			});

			if (userFound) {
				console.log(userFound);
				await EncryptedStorage.setItem(USER_SESSION, JSON.stringify(userFound));
				return userFound;
			}
		}
	} catch (error) {
		console.error('Error in Process User Login', error);
		return null;
	}

	return null;
}

export const checkUserExists = async (user: User): Promise<boolean> => {
	try {
		// NOTE: This is for Demonstration Purpose. 
		// Actual Real-Life App, User is stored and retrieve into and from Backend Database.
		const usersString = await EncryptedStorage.getItem(USER_STORAGE);
		if (usersString) {
			const users = JSON.parse(usersString);
			console.log(users);

			const userFound = users.find((item) => {
				const isUsernameSame = item.username.toLowerCase() === user.username.toLowerCase();
				const isEmailSame = item.email.toLowerCase() === user.email.toLowerCase()
				return isUsernameSame || isEmailSame;
			});

			if (userFound)
				return true;
		}
	} catch (error) {
		console.error('Error in Checking Username', error);
		return true;
	}

	return false;
}

export const registerUser = async (newUser: User): Promise<User | null> => {
	newUser.password = encryptAES256(newUser.password);
	newUser.role = UserRole.Member;

	// NOTE: This is for Demonstration Purpose. 
	// Actual Real-Life App, Admin User Role is provided in the Backend Portal for Security Purpose.
	if (newUser.username.toLowerCase() === 'Administrator'.toLowerCase())
		newUser.role = UserRole.Admin;

	try {
		await EncryptedStorage.setItem(USER_SESSION, JSON.stringify(newUser));
		console.log('User is in Session');

		// NOTE: This is for Demonstration Purpose. 
		// Actual Real-Life App, User is stored and retrieve into and from Backend Database.
		const usersString = await EncryptedStorage.getItem(USER_STORAGE);
		let users: User[] = [];
		if (usersString) {
			users = JSON.parse(usersString);
		}

		const updatedUsers = [...users, newUser];
		await EncryptedStorage.setItem(USER_STORAGE, JSON.stringify(updatedUsers));
		console.log('User Updated into Storage');

		console.log('User Registered');
	} catch (error) {
		console.error('Error Registering User', error);
		return null;
	}

	return newUser;
}