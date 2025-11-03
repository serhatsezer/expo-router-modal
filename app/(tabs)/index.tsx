import { Button, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";

export default function TabOneScreen() {
	const { email } = useAuth();
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Tab One</Text>
			<View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
			{email && <Text>Logged in as: {email}</Text>}
      <Button title="Push to detail" onPress={() => router.push("/product-detail")} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontSize: 20,
		fontWeight: "bold",
	},
	separator: {
		marginVertical: 30,
		height: 1,
		width: "80%",
	},
});
