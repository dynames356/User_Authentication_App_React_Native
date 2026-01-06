import { UserRole } from '@enum/UserRole'

export class User {
	username: String;
	email: String;
	password: String;
	role: UserRole;

	constructor() {
		this.username = "";
		this.email = "";
		this.password = "";
		this.role = UserRole.Guest;
	}

	constructor(email: String, password: String) {
		this.username = "";
		this.email = email;
		this.password = password;
		this.role = UserRole.Guest;
	}
}