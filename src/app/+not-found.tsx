import { View, Text, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";

export default function NotFoundScreen() {
  return (
    <>
        <Stack.Screen options={{ title: "Ops! Not Found" }} />
        <View style={styles.container}>
            <Link href="/(tabs)" style={styles.button}>
                Go to Home
            </Link>
        </View>
    </>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25292e",
        alignItems: "center",
        justifyContent: "center",
    },
    button: {
        fontSize: 20,
        color: "#fff",
        textDecorationLine: "underline",
    },
})