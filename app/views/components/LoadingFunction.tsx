import React from 'react';
import { 
	StyleSheet, 
	Text, 
	View 
} from 'react-native';

type LoadingScreenProps = {
	isLoading: boolean;
	children: React.ReactNode;
};

export default function LoadingScreen(props: LoadingScreenProps) {
	return (
		<View style={{ flex: 1 }}>
			{props.children}
			{props.isLoading && (
				<View style={styles.overlay}>
					<View style={styles.loading}>
						<Text>Processing Request.</Text>
						<Text>Please Wait...</Text>
					</View>
				</View>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	overlay: {
		...StyleSheet.absoluteFillObject, 
		backgroundColor: 'rgba(0,0,0,0.6)',
		justifyContent: 'center',
		alignItems: 'center',
		zIndex: 999,
	},
	loading: {
		alignItems: 'center',
		padding: 16,
		backgroundColor: 'white',
		borderWidth: 1,
		borderRadius: 16,
	}
});
