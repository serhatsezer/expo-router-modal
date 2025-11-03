import { View } from "@/components/Themed";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function IndexPage() {
	const router = useRouter();

	return (
		<SafeAreaView>
			<View style={{ padding: 10 }}>
				<Text>Welcome! Please login to continue</Text>
				<Button title="Login" onPress={() => router.push("/(modals)/auth")} />
			</View>
		</SafeAreaView>
	);
}
