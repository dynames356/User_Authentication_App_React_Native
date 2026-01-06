import { InterfaceValidationStatus } from '@enum/InterfaceValidationStatus'

export function checkEmailValidationStatus(input: String, validator: React.Dispatch<React.SetStateAction<InterfaceValidationStatus>>) {
    if (input.length === 0) {
        validator(InterfaceValidationStatus.Fail);
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validationStatus = emailRegex.test(input) ? InterfaceValidationStatus.Success : InterfaceValidationStatus.Fail;
    validator(validationStatus);
}

export function checkLengthValidationStatus(input: String, minLength: number, validator: React.Dispatch<React.SetStateAction<InterfaceValidationStatus>>) {
    const validationStatus = input.length <= minLength ? InterfaceValidationStatus.Fail : InterfaceValidationStatus.Success;
    validator(validationStatus);
}