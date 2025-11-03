import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Login',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="enter-password"
        options={{
          title: 'Enter Password',
          headerShown: true,
        }}
      />
    </Stack>
  );
}
