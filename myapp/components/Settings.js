// //Setting.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Platform, Image } from 'react-native';
import Header from './Header';
import Footer from './Footer';
import AboutMe from './SettingsComponents/AboutMe';
import Profile from './SettingsComponents/Profile';
import Membership from './SettingsComponents/Membership';
import SignOut from './SettingsComponents/SignOut';
import NameEdit from './SettingsComponents/NameEdit';
import ChangePassword from './SettingsComponents/ChangePassword';
import ChangeEmail from './SettingsComponents/ChangeEmail';
import { auth, db } from '../config/firebaseConfig';
import { getDoc, doc } from "firebase/firestore";
import AsyncStorage from '@react-native-async-storage/async-storage';


const Settings = () => {
  const [profileImage, setProfileImage] = useState(require('../assets/profile.png'));
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [isNameEditVisible, setIsNameEditVisible] = useState(false);
  const [isChangePasswordVisible, setIsChangePasswordVisible] = useState(false);
  const [isChangeEmailVisible, setIsChangeEmailVisible] = useState(false);
  const [userPackage, setUserPackage] = useState('Service package : Standard'); // ค่าเริ่มต้น

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const userDocRef = doc(db, "users", user.uid);
          const userDoc = await getDoc(userDocRef);

          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUserName(userData.name || "Unknown User");
            setUserEmail(userData.email || "No Email");
            setUserPassword(userData.userPassword || "No Password");

            console.log('Fetched user data:', userData);

          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }

      // ดึงค่า package จาก AsyncStorage
      const storedPackage = await AsyncStorage.getItem('selectedPackage');
      const storedPeriod = await AsyncStorage.getItem('selectedPeriod');
      if (storedPackage) {
        const packageLabel =
          storedPackage === 'plus'
            ? ` Plus / ${storedPeriod === '12month' ? 'Year' : 'Month'}`
            : ' Standard';
          setUserPackage(packageLabel); // ตั้งค่า package
            }
    };

    fetchUserData();
  }, []);

  const updateProfileImage = async (newImageUrl) => {
    setProfileImage(newImageUrl); // อัปเดต state ใน Settings.js
    const user = auth.currentUser;
    // if (user) {
    //   try {
    //     await updateDoc(doc(db, "users", user.uid), { image: newImageUrl });
    //   } catch (error) {
    //     console.error("Error updating profile image:", error);
    //   }
    // }
  };

  const updateUserName = (newName) => {
    setUserName(newName);
  };

  const updateUserEmail = (newEmail) => {
    setUserEmail(newEmail);
  };

  const updateUserPassword = (newPassword) => {
    setUserPassword(newPassword);
  };

  const user = {
    name: userName,
    profileImage: profileImage,
    email: userEmail,
    password: userPassword,
    package: userPackage,
  };

  return (
    <View style={styles.container}>
      <Header title="Settings"styles = {styles.settingtext}/>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.profileContainer}>
          <Image source={user.profileImage} style={styles.profileImage} />
          <Text style={styles.userName} onPress={() => setIsNameEditVisible(true)}>
            {user.name}
          </Text>
        </View>

        <AboutMe user={user} />
        <Profile
          updateProfileImage={updateProfileImage}
          updateUserName={updateUserName}
          updateUserEmail={updateUserEmail}
          onPressChangePassword={() => setIsChangePasswordVisible(true)}
          onPressChangeEmail={() => setIsChangeEmailVisible(true)}
          userEmail={userEmail}
          userPassword={userPassword}
        />
        <Membership />
        <SignOut />
      </ScrollView>
      <Footer />
      
      {/* โมดัล NameEdit */}
      <NameEdit visible={isNameEditVisible} onClose={() => setIsNameEditVisible(false)} onConfirm={updateUserName} />

      {/* โมดัล ChangePassword */}
      <ChangePassword
        visible={isChangePasswordVisible}
        onClose={() => setIsChangePasswordVisible(false)}
        onConfirm={updateUserPassword}
        currentPassword={userPassword} 
      />
      
      {/* โมดัล ChangeEmail */}
      <ChangeEmail
        visible={isChangeEmailVisible}
        onClose={() => setIsChangeEmailVisible(false)}
        // onConfirm={updateUserEmail}
        onConfirm={(newEmail) => updateUserEmail(newEmail)} // 👈 ส่งเมลใหม่กลับมาอัปเดต
        currentEmail={userEmail} 
        currentPassword={userPassword} 
      />


      
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  settingtext :{
    fontSize: 20,

  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    position: 'relative',
    marginTop: Platform.OS === 'android' ? 25 : 0,
  },
  content: {
    flexGrow: 1,
    padding: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'Black',
  },
});


















































































































