import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, Link } from "expo-router";
import { BASE_URL } from "../../config"; 


export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter(); // ✅ use router for navigation

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        router.push("/start"); // ✅ navigate only after success
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Network error");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <View style={styles.topSection}>
            <Image
              source={require("../../assets/signin.png")}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bottomCard}>
            <Text style={styles.formTitle}>Sign In</Text>

            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#666"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#666"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={{ alignSelf: "flex-end", marginBottom: 15 }}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* ✅ Correct button */}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>Or sign in with</Text>
              <View style={styles.line} />
            </View>

            <View style={styles.socialRow}>
              <Image
                source={require("../../assets/facebook.png")}
                style={styles.socialIcon}
              />
              <Image
                source={require("../../assets/google.png")}
                style={styles.socialIcon}
              />
              <Image
                source={require("../../assets/apple.png")}
                style={styles.socialIcon}
              />
            </View>

            <Text style={styles.footer}>
              Don’t Have Account?{" "}
              <Link href="/signup" style={styles.signUpLink}>
                Sign Up
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff8e7",
  },
  topSection: {
    alignItems: "center",
    marginTop: 50,
    paddingHorizontal: 20,
  },
  image: {
    width: 180,
    height: 180,
    marginBottom: 10,
  },
  bottomCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputBox: {
    width: "100%",
    backgroundColor: "#e6e6e6",
    borderRadius: 10,
    marginVertical: 8,
    paddingHorizontal: 12,
  },
  input: {
    height: 45,
    fontSize: 16,
    color: "#000",
    ...(Platform.OS === "web" && {
      outlineStyle: "none",
    } as any),
  },
  forgotText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#ffb380",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    color: "#000",
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    width: "100%",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#aaa",
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: "#000",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  socialIcon: {
    width: 40,
    height: 40,
    marginHorizontal: 10,
  },
  footer: {
    fontSize: 14,
    color: "#000",
  },
  signUpLink: {
    color: "blue",
    fontWeight: "500",
  },
});
