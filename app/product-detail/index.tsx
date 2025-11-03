import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ProductDetail() {
	const { isLoggedIn, email } = useAuth();
	const router = useRouter();

	const handleSignIn = () => {
		router.push({
			pathname: "/(modals)/auth",
		});
	};

	return (
		<View style={styles.container}>
			<Text style={styles.title}>ProductDetail</Text>
			{isLoggedIn ? (
				<Text>Logged in as: {email}</Text>
			) : (
				<>
					<Text style={styles.message}>Please sign in to continue</Text>
					<Button title="Sign In" onPress={handleSignIn} />
				</>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		alignItems: "center",
		justifyContent: "center",
		gap: 10,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 20,
	},
	message: {
		fontSize: 16,
		marginBottom: 10,
	},
});
