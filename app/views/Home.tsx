// MARK: Library Imports
import { 
    Button,
    Text,
    StyleSheet, 
    View
} from "react-native";
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '@context/AuthContext';
import { UIViewStyles } from '@styles/Theme'

// MARK: Public Exported Function
export default function Index() {

    // MARK: Variable Constants
    const navigation = useNavigation();
    const { user, logout } = useAuth();

    // MARK: UI/UX Design Logic
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                padding: 16
            }}
        >
            {user ? (
                <>
                    <Text style={UIViewStyles.homeTextDesc}>
                        Welcome, {user.username} ({user.role})
                    </Text>
                    <View style={{ marginBottom: 10 }}>
                        <Button
                            title="Admin's Page"
                            onPress={ () =>
                                navigation.navigate('AdminPage')
                            }
                        />
                    </View>
                    <View style={{ marginBottom: 10 }}>
                        <Button
                            title="Member's Page"
                            onPress={ () =>
                                navigation.navigate('MemberPage')
                            }
                        />
                    </View>
                    <View>
                        <Button 
                            title="Logout" 
                            onPress={logout} 
                        />
                    </View>
                </>
            ) : (
                <>
                    <Text style={UIViewStyles.homeTextDesc}>
                        Please Log In or Sign Up
                    </Text>
                    <View style={{ marginBottom: 10 }}>
                        <Button
                            title="Login"
                            onPress={ () =>
                                navigation.navigate('Login')
                            }
                        />
                    </View>
                    <View style={{ marginBottom: 10 }}>
                        <Button
                            title="Sign Up"
                            onPress={ () =>
                                navigation.navigate('SignUp')
                            }
                        />
                    </View>
                    <View style={{ marginBottom: 10 }}>
                        <Button
                            title="Admin's Page"
                            onPress={ () =>
                                navigation.navigate('AdminPage')
                            }
                        />
                    </View>
                    <View>
                        <Button
                            title="Member's Page"
                            onPress={ () =>
                                navigation.navigate('MemberPage')
                            }
                        />
                    </View>
                </>
            )}
        </View>
    );
}
