// Profile.js
import { StyleSheet, Text, View, TouchableOpacity, Image, Modal, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import SelectImage from './SelectImage';
import NameEdit from './NameEdit';
import ChangeEmail from './ChangeEmail';
import { LinearGradient } from 'expo-linear-gradient';

const { height, width } = Dimensions.get('window');

const Profile = ({ 
  updateProfileImage, 
  updateUserName, 
  updateUserEmail, 
  onPressChangePassword, 
  userEmail,
  userPassword 
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectImageVisible, setSelectImageVisible] = useState(false);
  const [nameEditVisible, setNameEditVisible] = useState(false);
  const [changeEmailVisible, setChangeEmailVisible] = useState(false);
  const navigation = useNavigation();

  // เพิ่ม console.log เพื่อตรวจสอบค่าที่ได้รับ
  React.useEffect(() => {
    console.log('Profile received - Email:', userEmail);
    console.log('Profile received - Password:', userPassword);
  }, 
  [userEmail, userPassword]
);

  const handleSelectImage = (image) => {
    updateProfileImage(image);
    setSelectImageVisible(false);
  };

  const handleOpenSelectImage = () => {
    setSelectImageVisible(true);
  };

  const handleNameChange = (newName) => {
    updateUserName(newName);
    setNameEditVisible(false);
  };

  const handleEmailChange = (newEmail) => {
    updateUserEmail(newEmail);
    setChangeEmailVisible(false);
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={() => setModalVisible(true)}>
        <Image source={require('./SettingPic/edit.png')} style={styles.leftIcon} />
        <Text style={styles.text}>Profile</Text>
        <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
      </TouchableOpacity>

      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={['#DE722E', '#F65353']} // สีที่ใช้ไล่เฉด
              start={{ x: 0.15, y: 0.35 }}    // เริ่มที่ตำแหน่ง (x, y)
              end={{ x: 1, y: 1 }}            // สิ้นสุดที่มุมขวาล่าง
              style={styles.modalHeader}      // ใช้ style เดียวกับ header
            >
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Image source={require('./SettingPic/leftarrowwhite.png')} style={styles.backIcon} />
              </TouchableOpacity>
              <Text style={styles.modalHeaderText}>Edit Profile</Text>
            </LinearGradient>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.button} onPress={handleOpenSelectImage}>
                <Image source={require('./SettingPic/cameraP.png')} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Change Picture</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={() => setNameEditVisible(true)}>
                <Image source={require('./SettingPic/editP.png')} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Change Profile Name</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={() => setChangeEmailVisible(true)}>
                <Image source={require('./SettingPic/emailP.png')} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Change Email</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={onPressChangePassword}>
                <Image source={require('./SettingPic/lockP.png')} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Change Password</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <SelectImage visible={selectImageVisible} onClose={() => setSelectImageVisible(false)} onSelectImage={handleSelectImage} />

      <NameEdit visible={nameEditVisible} onClose={() => setNameEditVisible(false)} onConfirm={handleNameChange} />

      <ChangeEmail 
        visible={changeEmailVisible} 
        onClose={() => setChangeEmailVisible(false)} 
        onConfirm={handleEmailChange}
        currentEmail={userEmail} 
        currentPassword={userPassword} 
      />
    </>
  );
};

// สไตล์เดิมไม่เปลี่ยนแปลง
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
    fontWeight: '500',
  },
  rightIcon: {
    width: 24,
    height: 24,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(201, 201, 201, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    height: height * 0.5,
    width: width,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#DF722D',
    padding: 15,
    width: '100%',
    height: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});

export default Profile;











