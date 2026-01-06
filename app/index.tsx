import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
    SafeAreaView, 
    SafeAreaProvider
} from 'react-native-safe-area-context';

import { AuthProvider } from '@context/AuthContext';

import Home from '@views/Home';
import Login from '@views/Login';
import SignUp from '@views/SignUp';
import AdminPage from '@views/AdminPage';
import MemberPage from '@views/MemberPage';

export default function Index() {
    const Stack = createNativeStackNavigator();
    return (
        <AuthProvider>
            <SafeAreaProvider>
                <SafeAreaView style={{ flex: 1 }}>
                    <Stack.Navigator
                        initialRouteName="Home"
                        screenOptions={{
                            headerTitleAlign: 'center',
                        }}
                    >
                        <Stack.Screen 
                            name="Home" 
                            component={Home} 
                            options={{ title: 'Home' }}
                        />
                        <Stack.Screen 
                            name="Login" 
                            component={Login} 
                            options={{ title: 'Login' }}
                        />
                        <Stack.Screen 
                            name="SignUp" 
                            component={SignUp} 
                            options={{ title: 'Sign Up' }}
                        />
                        <Stack.Screen 
                            name="AdminPage" 
                            component={AdminPage} 
                            options={{ title: 'Admin' }}
                        />
                        <Stack.Screen 
                            name="MemberPage" 
                            component={MemberPage} 
                            options={{ title: 'Member' }}
                        />
                    </Stack.Navigator>
                </SafeAreaView>
            </SafeAreaProvider>
        </AuthProvider>
    );
}
