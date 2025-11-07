import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack
    screenOptions={{
      headerStyle: {
        backgroundColor: '#333',
      },
      headerTintColor: "#fff",
      headerTitleAlign: "center"
    }}
  >
    <Stack.Screen name={'index'} options={{title: 'Calculator'}}/>
  </Stack>;
}
