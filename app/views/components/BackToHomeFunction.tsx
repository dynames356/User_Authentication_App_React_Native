import { 
	TouchableOpacity
} from "react-native";
import { 
	useNavigation
} from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function BackToHomeFunction(navigation: Navigation) {
    navigation.setOptions({
		headerBackVisible: false,
		headerLeft: () => (
			<TouchableOpacity 
				style={{ 
					flexDirection: 'row',
				    alignItems: 'center',
				    padding: 8, 
				}} 
				onPress={() =>
					navigation.reset({
						index: 0,
						routes: [{ name: 'Home' }],
					})
				}
			>
				<Ionicons name="arrow-back" size={24} color="black" />
			</TouchableOpacity>
		),
	});
}