// MARK: Library Imports
import React, { 
    useState, 
    useLayoutEffect
} from 'react';
import { 
    Alert,
    Button,
    Image,
    Text, 
    TextInput,
    TouchableOpacity,
    ScrollView, 
    StyleSheet,
    View 
} from "react-native";
import { 
    useNavigation 
} from '@react-navigation/native';

import BackToHomeFunction from '@components/BackToHomeFunction'
import LoadingScreen from '@components/LoadingFunction'
import { checkEmailValidationStatus, checkLengthValidationStatus } from '@misc/Utilities'
import { InterfaceValidationStatus } from '@enum/InterfaceValidationStatus'
import { User } from '@model/User'
import { checkUserExists, registerUser } from '@processor/UserProcessor'
import { useAuth } from '@context/AuthContext';
import { UIViewStyles } from '@styles/Theme'

// MARK: Public Exported Function
export default function SignUpView() {

    // MARK: Variable Constants
    const navigation = useNavigation();
    const { login } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);

    const [usernameValidator, setUsernameValidator] = useState<InterfaceValidationStatus>(InterfaceValidationStatus.Initial);
    const [emailValidator, setEmailValidator] = useState<InterfaceValidationStatus>(InterfaceValidationStatus.Initial);
    const [passwordValidator, setPasswordValidator] = useState<InterfaceValidationStatus>(InterfaceValidationStatus.Initial);

    // MARK: Business Logic
    const processSignUp = () => {
        if (usernameValidator === InterfaceValidationStatus.Fail || emailValidator === InterfaceValidationStatus.Fail || passwordValidator === InterfaceValidationStatus.Fail) {
            Alert.alert('Please input username, email & password');
            return;
        }

        setIsLoading(true);

        const user = new User();
        user.username = username;
        user.email = email;
        user.password = password;

        checkUserExists(user).then((isExists) => {
            if (isExists) {
                setIsLoading(false);
                Alert.alert('User and/or Email already existed. Please use another one.');
                return;
            }

            registerUser(user).then((newUser) => {
                setIsLoading(false);
                if (newUser) {
                    login(newUser);
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'Home' }],
                    })

                    return;
                }

                Alert.alert('Unable to register User.');
            });
        });
    }

    // MARK: UI/UX Design Logic
    useLayoutEffect(() => {
        BackToHomeFunction(navigation);
    }, [navigation]);

    return (
        <LoadingScreen isLoading={isLoading}>
            <ScrollView 
                contentInsetAdjustmentBehavior="automatic"
                style={{ flex: 1, padding: 10 }}
            >
                <Text 
                    style={UIViewStyles.textTitle}
                >
                    Sign Up Page
                </Text>

                <View style={UIViewStyles.inputRow}>
                    <TextInput
                        placeholder="Username"
                        inputMode="text"
                        autoCapitalize="none"
                        style={[UIViewStyles.input]}
                        value={username}
                        onChangeText={setUsername}
                        onBlur={() => {
                            setUsername(username.trim());
                            checkLengthValidationStatus(username, 0, setUsernameValidator);
                        }}
                    />
                </View>

                {usernameValidator === InterfaceValidationStatus.Fail && 
                    <Text style={UIViewStyles.inputValidationFail}>
                        Username must not be empty.
                    </Text>
                }

                <View style={UIViewStyles.inputRow}>
                    <TextInput
                        placeholder="Email Address"
                        inputMode="email"
                        autoCapitalize="none"
                        style={[UIViewStyles.input]}
                        value={email}
                        onChangeText={setEmail}
                        onBlur={() => {
                            setEmail(email.trim());
                            checkEmailValidationStatus(email, setEmailValidator);
                        }}
                    />
                </View>

                {emailValidator === InterfaceValidationStatus.Fail && 
                    <Text style={UIViewStyles.inputValidationFail}>
                        Email must not empty & correct format.
                    </Text>
                }

                <View style={UIViewStyles.inputRow}>
                    <TextInput
                        placeholder="Password"
                        secureTextEntry={!passwordVisible}
                        style={UIViewStyles.input}
                        value={password}
                        onChangeText={setPassword}
                        onBlur={() => {
                            setPassword(password.trim());
                            checkLengthValidationStatus(password, 6, setPasswordValidator);
                        }}
                    />
                    <TouchableOpacity 
                        onPressIn={() => {
                            setPasswordVisible(true);
                        }}
                        onPressOut={() => {
                            setPasswordVisible(false);
                        }}
                    >
                        <Image
                            source={{ 
                                uri: passwordVisible
                                    ? 'https://img.icons8.com/ios-filled/50/000000/visible.png'
                                    : 'https://img.icons8.com/ios-filled/50/000000/closed-eye.png',
                            }}
                            style={UIViewStyles.buttonIcon}
                        />
                    </TouchableOpacity>
                </View>

                {passwordValidator === InterfaceValidationStatus.Fail && 
                    <Text style={UIViewStyles.inputValidationFail}>
                        Password must be at least 6 characters.
                    </Text>
                }

            </ScrollView>

            <View style={[UIViewStyles.button, { marginTop: 16, marginBottom: 16 }]}>
                <Button 
                    title="Sign-Up"
                    disabled={ 
                        usernameValidator != InterfaceValidationStatus.Success && 
                        emailValidator != InterfaceValidationStatus.Success && 
                        passwordValidator != InterfaceValidationStatus.Success 
                    }
                    onPress={processSignUp}
                />
            </View>

            <View style={[UIViewStyles.button, { marginBottom: 16 }]}>
                <Button 
                    title="Login"
                    onPress={() => navigation.navigate('Login') }
                />
            </View>
        </LoadingScreen>
    );
}
