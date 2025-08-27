//membership.js
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Membership = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity style={styles.container} onPress={() => navigation.navigate('MembershipScreen')}>
      <Image source={require('./SettingPic/review.png')} style={styles.leftIcon} />
      <Text style={styles.text}>Membership</Text>
      <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
    </TouchableOpacity>


    
  );
};

export default Membership;

const styles = StyleSheet.create({
  container: {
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