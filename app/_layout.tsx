import FontAwesome from "@expo/vector-icons/FontAwesome";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/components/useColorScheme";
import { AuthProvider, useAuth } from "@/hooks/useAuth";

export {
	// Catch any errors thrown by the Layout component.
	ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
	// Ensure that reloading on `/modal` keeps a back button present.
	initialRouteName: "index",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [loaded, error] = useFonts({
		SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
		...FontAwesome.font,
	});

	// Expo Router uses Error Boundaries to catch errors in the navigation tree.
	useEffect(() => {
		if (error) throw error;
	}, [error]);

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded) {
		return null;
	}

	return (
		<AuthProvider>
			<RootLayoutNav />
		</AuthProvider>
	);
}

function RootLayoutNav() {
	const colorScheme = useColorScheme();
	const { isLoggedIn, isLoading } = useAuth();
	const segments = useSegments();
	const router = useRouter();

	useEffect(() => {
		if (isLoading) return;

		const inAuthFlow = segments[0] === "(modals)" && segments[1] === "auth";
		const inTabs = segments[0] === "(tabs)";
		const inProductDetail = segments[0] === "product-detail";

		if (isLoggedIn && !inTabs && !inAuthFlow && !inProductDetail) {
			// Redirect to tabs if logged in and not already in tabs/auth/product-detail
			router.replace("/(tabs)");
		} else if (!isLoggedIn && inTabs) {
			// Redirect to login if not logged in and trying to access tabs
			router.replace("/");
		}
	}, [isLoggedIn, segments, isLoading]);

	if (isLoading) {
		return null;
	}

	return (
		<ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
			<Stack>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen
					name="(modals)/auth"
					options={{ presentation: "fullScreenModal", headerShown: false }}
				/>
				<Stack.Screen name="modal" options={{ presentation: "modal" }} />
				<Stack.Screen name="product-detail/index" options={{ title: "Product Detail" }} />
				<Stack.Screen name="index" options={{ headerShown: false }} />
			</Stack>
		</ThemeProvider>
	);
}
