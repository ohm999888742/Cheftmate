import React, {useState} from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { auth, db } from "../config/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";

const SignIn = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignIn = async () => {
    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMessage("Loading...");

      setTimeout(() => {
        navigation.replace("Recipes");
      }, 1500);

    } catch (error) {
      if (error.code === "auth/user-not-found" || "auth/wrong-password") {
        setMessage("Email or password is incorrect.");
      } else {
        setMessage(`${error.message}`);
      }
    }
  };

  return (
    <LinearGradient colors={['#F65353', '#DE722E']} style={styles.container}>
      
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to ChefMate!</Text>
      <View style={styles.card}>
        
        <Text style={styles.subtitle}>Sign in to your kitchen.</Text>

        {message ? <Text style={{ color: message.startsWith("L") ? "#808080" : "#FF0022",
        fontFamily: "Inter-MediumItalic", fontSize: 20, marginTop: -10,}}>
        {message}</Text> : null}

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Icon name="email-outline" size={30} color="#DF722D" style={styles.icon} />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#C6C6C6"
            style={styles.input}
            keyboardType="email-address"
            value={email}
            onChangeText={(text) => setEmail(text.toLowerCase())}
            multiline={false}
            numberOfLines={1}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Icon name="lock-outline" size={30} color="#DF722D" style={styles.icon} />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#C6C6C6"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={(text) => setPassword(text)}
            multiline={false}
            numberOfLines={1}
          />
        </View>

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
          <Text style={styles.signInText}>SIGN IN</Text>
        </TouchableOpacity>

        {/* Forgot Password */}
        <TouchableOpacity onPress={() => navigation.navigate("ForgotPW")}>
          <Text style={styles.forgotPassword}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <View style={styles.signUpRow}>
          <Text style={styles.signUpText}>New chef? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
            <Text style={styles.boldText}>Sign up now.</Text>
          </TouchableOpacity>
        </View>
        {/* Version */}
        <Text style={styles.version}>V. 0.0.1</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  logo: {
    width: 200, 
    height: 200,
    resizeMode: "cover",
    borderRadius: 100,
    marginTop: 100,
    marginBottom: 10, 
  },
  card: {
    position: "absolute", 
    bottom: 0, 
    width: "100%",
    height: "58%",
    backgroundColor: "#FFF",
    padding: 30,
    borderTopLeftRadius: 62,
    borderTopRightRadius: 62,
    alignItems: "center",
  },
  title: {
    fontSize: 33,
    fontFamily: "Inter-Bold",
    color: "#fff",
    marginBottom: 10,
    elevation: 5,
  },
  subtitle: {
    marginBottom: 20,
    fontSize: 24,
    fontFamily: "Inter-SemiBold",
    color: "#DF722D",
    marginBottom: 20,
    left: -30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderBottomWidth: 3,
    borderBottomColor: "#E66A33",
    marginBottom: 15,
    width: "90%",
    paddingBottom: 5,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 22,
    color: "#333",
    fontFamily: "Inter-Regular",
    height: 50,
  },
  signInButton: {
    backgroundColor: "#DE5703",
    paddingVertical: 12,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
    marginVertical: 15,
    elevation: 5,
  },
  signInText: {
    color: "#FFF",
    fontSize: 22,
    fontFamily: "Inter-SemiBold",
  },
  forgotPassword: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    textDecorationLine: "underline",
    marginBottom: 10,
    marginTop: 10,
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    marginTop: 20,
    left: -40,
  },
  boldText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    marginTop: 20,
    left: -40,
    textDecorationLine: "underline",
  },
  version: {
    fontSize: 15,
    color: "#DE722E",
    fontFamily: "Inter-SemiBold",
    position: "absolute",
    bottom: 15,
  },
  AlertError: {
    fontFamily: "Inter-MediumItalic",
    fontSize: 20,
    color: "#FF0022",
    left: -60,
    marginTop: -10,
  },
});

export default SignIn;
