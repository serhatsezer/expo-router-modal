import { View } from "@/components/Themed";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EnterEmailPage() {
	const [email, setEmail] = useState("");
	const router = useRouter();

	const handleNext = () => {
		if (email.trim()) {
			router.push({
				pathname: "/(modals)/auth/enter-password",
				params: { email: email.trim() },
			});
		}
	};

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.title}>Enter Your Email</Text>
				<TextInput
					style={styles.input}
					placeholder="email@example.com"
					value={email}
					onChangeText={setEmail}
					keyboardType="email-address"
					autoCapitalize="none"
					autoCorrect={false}
				/>
				<Button title="Next" onPress={handleNext} disabled={!email.trim()} />
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	content: {
		flex: 1,
		padding: 20,
		justifyContent: "center",
		gap: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		textAlign: "center",
		marginBottom: 20,
	},
	input: {
		borderWidth: 1,
		borderColor: "#ccc",
		borderRadius: 8,
		padding: 12,
		fontSize: 16,
		backgroundColor: "#fff",
	},
});
