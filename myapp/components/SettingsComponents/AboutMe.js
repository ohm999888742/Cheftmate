import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const AboutMe = ({ user }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.buttonContainer}
      onPress={() => navigation.navigate('AboutMeScreen', { user })} // นำทางไปยัง AboutMeScreen พร้อมส่งข้อมูลผู้ใช้
    >
      {/* ไอคอนด้านซ้าย */}
      <Image source={require('./SettingPic/user.png')} style={styles.leftIcon} />
      <Text style={styles.text}>About Me</Text>
      {/* ไอคอนด้านขวา */}
      <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
    </TouchableOpacity>
  );
};

export default AboutMe;

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ccc',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  leftIcon: {
    width: 30,
    height: 30,
    marginRight: 20,
  },
  text: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    marginLeft: 10,
  },
  rightIcon: {
    width: 24,
    height: 24,
  },
});