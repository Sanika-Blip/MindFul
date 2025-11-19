import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function QuizIntro() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#fff8e7", "#f7dc9dff"]}
        style={StyleSheet.absoluteFill}
      />


      <LinearGradient
        colors={["#dfb04aff", "transparent"]}
        style={[styles.patch, { top: -100, left: -80, width: 250, height: 250, borderRadius: 200 }]}
      />


      <LinearGradient
        colors={["#fbac5dff", "transparent"]}
        style={[styles.patch, { bottom: -120, right: -100, width: 300, height: 300, borderRadius: 200 }]}
      />


      <Image
        source={require("../../assets/rocket.png")}
        style={styles.image}
        resizeMode="contain"
      />


      <Text style={styles.title}>Ready to peek into your daily magic?</Text>
      <Text style={styles.subtitle}>Let’s play a little quiz!</Text>


      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/quiz1")}
      >
        <Text style={styles.buttonText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff8e7",
    padding: 20,
  },
  patch: {
    position: "absolute",
    opacity: 0.7,
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    color: "#000",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#000",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#ffb380",
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
});
