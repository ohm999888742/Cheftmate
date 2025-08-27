import React, { useEffect } from 'react';
import { Text, StyleSheet, Image, } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const Welcome = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('SignIn');
    }, 1000);

    return () => clearTimeout(timer); // ล้าง Timer เมื่อ Component ถูก Unmount
  }, [navigation]);

  return (
    <LinearGradient colors={['#DE722E', '#F65353']} style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.versionText}>V. 0.0.1</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: "cover",
    borderRadius: 100,
  },
  versionText: {
    position: 'absolute',
    bottom: 20,
    color: '#fff',
    fontSize: 15,
    fontFamily: "Inter-SemiBold"
  },
});

export default Welcome;
