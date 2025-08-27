import React, {useState} from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { sendPasswordResetEmail } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../config/firebaseConfig";

const ForgotPW = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSendPasswordResetEmail = async () => {
    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }
    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setMessage("No user found with this email.");
        return;
      }
      // ส่งอีเมลเพื่อรีเซ็ตรหัสผ่าน
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Success",
        "A password reset link has been sent to your email. Please check your inbox."
      );
      setTimeout(() => {
        navigation.navigate("SignIn");
      }, 1000);
    } catch (error) {
      // จัดการข้อผิดพลาด
        setMessage("Something went wrong. Please try again.");
      if (error.code === "auth/user-not-found") {
        setMessage("No user found with this email.");
      } else if (error.code === "auth/invalid-email") {
        setMessage("The email address is not valid.");
      }
    }
  };

  return (
    <LinearGradient colors={['#F65353', '#DE722E']} style={styles.container}>

      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Reset password</Text>
      <View style={styles.card}>
        
        <Text style={styles.subtitle}>Enter your e-mail</Text>

        {message ? <Text style={{ color: message.startsWith("S") ? "#808080" : "#FF0022",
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

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmBtn} onPress={handleSendPasswordResetEmail}>
          <Text style={styles.confirmText}>Confirm</Text>
        </TouchableOpacity>

        {/* Cancel Row */}
        <View style={styles. cancelRow}>
          <Text style={styles.cancelText}>Cancel? </Text>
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

export default ForgotPW;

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
    left: -60,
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
  confirmBtn: {
    backgroundColor: "#DE5703",
    paddingVertical: 12,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
    marginVertical: 15,
    elevation: 5,
  },
  confirmText: {
    color: "#FFF",
    fontSize: 22,
    fontFamily: "Inter-SemiBold",
  },
  cancelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    marginTop: 20,
    left: -80,
  },
  boldText: {
    color: "#DE722E",
    fontSize: 20,
    fontFamily: "Inter-Bold",
    marginTop: 20,
    left: -80,
    textDecorationLine: "underline",
  },
  version: {
    fontSize: 15,
    color: "#DE722E",
    fontFamily: "Inter-SemiBold",
    position: "absolute",
    bottom: 15,
  },
});


// import React, { useState } from "react";
// import { View, Text, TextInput, Button, Alert } from "react-native";
// import { getAuth, sendPasswordResetEmail } from "firebase/auth";

// const auth = getAuth();

// export default function ForgotPasswordScreen({ navigation }) {
//   const [email, setEmail] = useState("");  // สเตตัสสำหรับเก็บอีเมลที่ผู้ใช้กรอก

  // const handleSendPasswordResetEmail = async () => {
  //   if (!email) {
  //     Alert.alert("Error", "Please enter your email address.");
  //     return;
  //   }

  //   try {
  //     // ส่งอีเมลเพื่อรีเซ็ตรหัสผ่าน
  //     await sendPasswordResetEmail(auth, email);
  //     Alert.alert(
  //       "Success",
  //       "A password reset link has been sent to your email. Please check your inbox."
  //     );
  //     navigation.goBack(); // กลับไปหน้าล็อกอิน
  //   } catch (error) {
  //     // จัดการข้อผิดพลาด
  //     let errorMessage = "Something went wrong. Please try again.";
  //     if (error.code === "auth/user-not-found") {
  //       errorMessage = "No user found with this email.";
  //     } else if (error.code === "auth/invalid-email") {
  //       errorMessage = "The email address is not valid.";
  //     }
  //     Alert.alert("Error", errorMessage);
  //   }
  // };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
//         Forgot Password
//       </Text>
//       <TextInput
//         placeholder="Enter your email"
//         value={email}
//         onChangeText={setEmail}
//         keyboardType="email-address"
//         autoCapitalize="none"
//         style={{
//           borderBottomWidth: 1,
//           marginBottom: 20,
//           paddingLeft: 8,
//         }}
//       />
//       <Button title="Send Reset Link" onPress={handleSendPasswordResetEmail} />
//       <Button
//         title="Back to Sign In"
//         onPress={() => navigation.goBack()}
//         style={{ marginTop: 20 }}
//       />
//     </View>
//   );
// }
