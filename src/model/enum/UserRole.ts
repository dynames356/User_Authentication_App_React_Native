export const UserRole = {
	Guest: 'Guest',
	Admin: 'Admin',
	Member: 'Member'
} as const

export type UserRole = typeof UserRole[keyof typeof UserRole];