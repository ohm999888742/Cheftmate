import React, {useState} from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { auth, db } from "../config/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

const SignUp = ({navigation}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    if (!email || !name || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords don't match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        uid: user.uid,
      });
        setMessage("Sign up successfully.");
        setTimeout(() => {
          navigation.navigate("SignIn");
        }, 1000);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setMessage("This email has already been used.");
      }
      else if (error.code === "auth/invalid-email") {
        setMessage("Invalid email format.");
      }
      else if (error.code === "auth/weak-password") {
        setMessage("Password at least 6 characters.");
      }
      else {
        setMessage(`${error.message}`);
      }
    }
  };

  return (
    <LinearGradient colors={['#F65353', '#DE722E']} style={styles.container}>
      
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to ChefMate!</Text>
      <View style={styles.card}>
        
        <Text style={styles.subtitle}>Sign up to your new kitchen.</Text>

         {message ? <Text style={{ color: message.startsWith("S") ? "#33AA2D" : "#FF0022",
          fontFamily: "Inter-MediumItalic", fontSize: 20, marginTop: -10, }}>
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

        {/* Name Input */}
        <View style={styles.inputContainer}>
          <Icon name="account-outline" size={30} color="#DF722D" style={styles.icon} />
          <TextInput
            placeholder="Name"
            placeholderTextColor="#C6C6C6"
            style={styles.input}
            keyboardType="text"
            value={name}
            onChangeText={(text) => setName(text)}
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

        {/* Confirm Password Input */}
        <View style={styles.inputContainer}>
          <Icon name="shield-check-outline" size={30} color="#DF722D" style={styles.icon} />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#C6C6C6"
            style={styles.input}
            secureTextEntry
            value={confirmPassword}
            onChangeText={(text) => setConfirmPassword(text)}
            multiline={false}
            numberOfLines={1}
          />
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity style={styles.signInButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>SIGN UP</Text>
        </TouchableOpacity>

        {/* Sign In */}
        <View style={styles.signInRow}> 
          <Text style={styles.signInText}>Expert chef? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
            <Text style={styles.boldText}>Sign in.</Text>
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
  },
  subtitle: {
    marginBottom: 20,
    fontSize: 24,
    fontFamily: "Inter-SemiBold",
    color: "#DF722D",
    marginBottom: 20,
    left: -3,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderBottomWidth: 3,
    borderBottomColor: "#E66A33",
    marginBottom: 5,
    width: "90%",
    paddingBottom: 2,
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
  signUpText: {
    color: "#FFF",
    fontSize: 22,
    fontFamily: "Inter-SemiBold",
  },
  signInRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signInText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    left: -60,
  },
  boldText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    left: -60,
    textDecorationLine: "underline",
  },
  version: {
    fontSize: 15,
    color: "#DE722E",
    fontFamily: "Inter-SemiBold",
    position: "absolute",
    bottom: 15,
  },
  AlertSuccessfully: {
    fontFamily: "Inter-MediumItalic",
    fontSize: 20,
    color: "#33AA2D",
    left: -60,
    marginTop: -10,
  },
  AlertError: {
    fontFamily: "Inter-MediumItalic",
    fontSize: 20,
    color: "#FF0022",
    left: -60,
    marginTop: -10,
  }
});

export default SignUp;

