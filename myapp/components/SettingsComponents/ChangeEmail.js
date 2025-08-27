
//ChangeEmail.js
import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import {
  getAuth,
  verifyBeforeUpdateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
  signOut,
} from 'firebase/auth';
import { getFirestore, doc, updateDoc } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

const ChangeEmail = ({ visible, onClose, onConfirm, currentEmail }) => {
  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const [showFinalModal, setShowFinalModal] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    if (visible) {
      setNewEmail('');
      setPassword('');
      setErrorMessage('');
      setSuccessMessage('');
      setIsVerificationSent(false);
      setShowFinalModal(false);
    }
  }, [visible]);

  const handleConfirm = async () => {
    if (!newEmail) {
      setErrorMessage('กรุณากรอกอีเมลใหม่');
      return;
    }

    if (!password) {
      setErrorMessage('กรุณากรอกรหัสผ่านปัจจุบันของคุณ');
      return;
    }

    try {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        setErrorMessage('ไม่พบผู้ใช้');
        return;
      }

      const credential = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, credential);

      await verifyBeforeUpdateEmail(user, newEmail);

      // 🔁 อัปเดตอีเมลใน Firestore
      const db = getFirestore();
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, { email: newEmail });

      setIsVerificationSent(true);
      setSuccessMessage('ส่งอีเมลยืนยันแล้ว กรุณาตรวจสอบอีเมลใหม่ของคุณ');
      setErrorMessage('');

      onConfirm(newEmail);
      setShowFinalModal(true); // แสดง Modal ให้ผู้ใช้ logout

    } catch (error) {
      console.error('Error:', error);
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
        setErrorMessage('รหัสผ่านไม่ถูกต้อง');
      } else if (error.code === 'auth/email-already-in-use') {
        setErrorMessage('อีเมลนี้ถูกใช้งานแล้ว');
      } else if (error.code === 'auth/requires-recent-login') {
        setErrorMessage('กรุณาเข้าสู่ระบบใหม่และลองอีกครั้ง');
      } else {
        setErrorMessage(error.message || 'ไม่สามารถเปลี่ยนอีเมลได้');
      }
    }
  };

  const handleFinalModalClose = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      setShowFinalModal(false);
      onClose(); // ปิด Modal แรกด้วย
      navigation.replace('Welcome'); // 👉 เปลี่ยนเป็นหน้า Welcome
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <>
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={onClose}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.returnButton} onPress={onClose}>
                <Image source={require("./SettingPic/leftarrowwhite.png")} style={styles.returnIcon} />
              </TouchableOpacity>

              <View style={styles.headerTextContainer}>
                <Text style={styles.headerText}>Change Email</Text>
              </View>
            </View>

            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

            <TextInput
              style={styles.input}
              placeholder="New Email"
              value={newEmail}
              onChangeText={setNewEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.button2} onPress={handleConfirm}>
              <Text style={styles.buttonText}>
                {isVerificationSent ? 'Send again' : 'Confirm'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showFinalModal} transparent={true} animationType="fade">
        <View style={styles.centeredViewFinal}>
          <View style={styles.modalViewFinal}>
            <Image style={styles.modalImage} source={require('./SettingPic/exclamation.png')} />
            <Text style={{ fontSize: 16, marginBottom: 10,marginTop:10, textAlign: 'center' }}>
              Please check your new email
              {'\n'}
              and log in again.
            </Text>
            <TouchableOpacity style={styles.button3} onPress={handleFinalModalClose}>
              <Text style={styles.buttonSignOut}>SignOut</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button3: {
    backgroundColor: '#FF6174',
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: '80%',
    marginBottom: 10,
  },
  
  buttonSignOut: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalImage: {
    marginTop: 25,
    width: 80,
    height: 80,
  },
  modalViewFinal: {
    backgroundColor: 'white',
    borderRadius: 20,
    borderColor: '#DF722D',
    borderWidth: 3,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%',
    height: '30%',
    overflow: 'hidden',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  centeredViewFinal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DF722D',
    paddingHorizontal: 15,
    height: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: 15,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  returnIcon: {
    width: 24,
    height: 24,
  },
  returnButton: {
    position: 'absolute',
    left: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '100%',
    height: '60%',
    overflow: 'hidden',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  input: {
    height: 40,
    width: '80%',
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 10,
    marginBottom: 10,
    paddingLeft: 10,
    borderRadius: 5,
  },
  button2: {
    backgroundColor: '#5FCA56',
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: '80%',
    marginBottom: 10,
  },
  cancelButton: {
    backgroundColor: '#FF3131',
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: '80%',
  },
  cancelButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  successText: {
    color: 'green',
    marginBottom: 10,
  },
});

export default ChangeEmail;
