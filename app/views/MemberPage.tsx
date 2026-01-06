// MARK: Library Imports
import React, { useLayoutEffect } from 'react';
import { 
	Alert,
    Button,
    Text,
    StyleSheet, 
    View
} from "react-native";
import { useNavigation } from '@react-navigation/native';

import BackToHomeFunction from '@components/BackToHomeFunction'
import { User } from '@model/User'
import { UserRole } from '@enum/UserRole'
import { useAuth } from '@context/AuthContext';
import { UIViewStyles } from '@styles/Theme'

// MARK: Public Exported Function
export default function MemberPageView() {

	// MARK: Variable Constants
    const navigation = useNavigation();
    const { user, logout } = useAuth();

    // MARK: Business Logic
    const processFunctionPage = (isLogout: boolean) => {
        if (isLogout)
            logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'Home' }],
        });
    };

    if (user?.role != UserRole.Member) {
    	Alert.alert(
    		'Wrong User Role', 
    		'Sorry, you\'re not allowed in this page.',
    		[{
    			text: 'OK',
    			onPress: () => { processFunctionPage(false); }
    		}]
		);
    	return;
    }

    // MARK: UI/UX Design Logic
    useLayoutEffect(() => {
	    BackToHomeFunction(navigation);
	}, [navigation]);

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                padding: 16
            }}
        >
            {user.role === UserRole.Member && (
                <>
                    <Text style={UIViewStyles.homeTextDesc}>
                        Welcome to Member Page, {user.username} ({user.role})
                    </Text>
                    <Button 
                        title="Logout" 
                        onPress={() => { processFunctionPage(true); }}
                    />
                </>
            )}
        </View>
    );
}