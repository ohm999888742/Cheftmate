// import { StyleSheet, Text, View, Image } from 'react-native'
// import React from 'react'

// const Header = ({title}) => {
//   return (
//     <View style={styles.container}>
//         <Image source={require("../assets/logo.png")} style={styles.logo} />
//         <Text style={styles.fonts}>{title}</Text>
//     </View>
//   )
// }

// export default Header

// const styles = StyleSheet.create({
//     container: {
//         // flex:1,
//         alignItems: "center",
//         backgroundColor: "#DF722D",
//         padding: 10,
//         justifyContent: "center",
//         paddingVertical: 40,
//         height: 80,
//       },
//       fonts: {
//         fontSize: 22,
//         fontFamily: "Inter-Regular",
//         // fontWeight: "bold",
//         color: "white",
//         textAlign: "center",
//         position: "absolute",
//       },
//       logo: {
//         width: 50,
//         height: 50,
//         resizeMode: "contain",
//         position: "absolute",
//         left: 15,
//         resizeMode: "cover",
//         borderRadius: 30,
//       },
// })

import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';  // นำเข้า LinearGradient

const Header = ({ title }) => {
  return (
    <LinearGradient
      colors={['#DE722E', '#F65353']} // สีที่ใช้ไล่เฉด
      start={{ x: 0.15, y: 0.35 }}    // เริ่มที่ตำแหน่ง (x, y)
      end={{ x: 1, y: 1 }}            // สิ้นสุดที่มุมขวาล่าง
      style={styles.container}        // ใช้ style เดียวกับ container
    >
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <Text style={styles.fonts}>{title}</Text>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    height: 80,
    width: '100%',  
  },
  fonts: {
    fontSize: 22,
    fontFamily: "Inter-Regular",
    color: "white",
    textAlign: "center",
    position: "absolute",
  },
  logo: {
    width: 50,   
    height: 50,  
    borderRadius: 50,
    // resizeMode: "contain",
    position: "absolute",
    left: 15,
  },
});