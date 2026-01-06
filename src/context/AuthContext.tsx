import React, { 
	createContext, 
	useContext, 
	useState, 
	useEffect, 
	ReactNode 
} from 'react';

import { getCurrentUserSession, clearCurrentUserSession } from '@processor/UserProcessor'
import { UserRole } from '@enum/UserRole'
import { User } from '@model/User'

type AuthContextType = {
	user: User | null;
	login: (userData: User) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) throw new Error('useAuth must be used within AuthProvider');
	return context;
};

type AuthProviderProps = { children: ReactNode };

export const AuthProvider = (props: AuthProviderProps) => {
	const [user, setUser] = useState<User | null>(null);
	useEffect(() => {
		(async () => {
			const registeredUser = await getCurrentUserSession();
			if (registeredUser)
				setUser(registeredUser);
		})();
	}, []);

	const login = (userData: User) => {
		setUser(userData);
	};

	const logout = () => {
		clearCurrentUserSession();
		setUser(null);
	};

	return (
		<AuthContext.Provider value={{ user, login, logout }}>
			{props.children}
		</AuthContext.Provider>
	);
};

