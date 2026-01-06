export const InterfaceValidationStatus = {
	Initial: 'Initial',
	Success: 'Success',
	Fail: 'Fail'
} as const

export type InterfaceValidationStatus = typeof InterfaceValidationStatus[keyof typeof InterfaceValidationStatus];