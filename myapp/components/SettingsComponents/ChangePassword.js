import React, { useState, useEffect } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Dimensions } from "react-native";
import { getAuth, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";

const { height } = Dimensions.get("window");

const ChangePassword = ({ visible, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (visible) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setErrorMessage("");
      setShowConfirmModal(false);
      setShowSuccessModal(false);
    }
  }, [visible]);

  const validateAndShowConfirm = () => {
    if (newPassword !== confirmNewPassword) {
      setErrorMessage("New passwords do not match");
      return;
    }

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    setErrorMessage("");
    setShowConfirmModal(true);
  };

  const handleConfirmPasswordChange = async () => {
    const auth = getAuth();
    const user = auth.currentUser;

    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      setShowConfirmModal(false);
      setShowSuccessModal(true);
    } catch (error) {
      setErrorMessage(error.message);
      setShowConfirmModal(false);
    }
  };

  return (
    <>
      <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
        <View style={styles.modalContainer}>
          <View style={styles.modalPopup}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.returnButton} onPress={onClose}>
                <Image source={require("./SettingPic/leftarrowwhite.png")} style={styles.returnIcon} />
              </TouchableOpacity>
              <Text style={styles.headerText}>Change Password</Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Current Password"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry
            />

            <TextInput
              style={styles.input}
              placeholder="New Password"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm New Password"
              value={confirmNewPassword}
              onChangeText={setConfirmNewPassword}
              secureTextEntry
            />

            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

            <TouchableOpacity style={styles.confirmButton} onPress={validateAndShowConfirm}>
              <Text style={styles.buttonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    {/* ยืนยันก่อนเปลี่ยนรหัสผ่าน */}
    <Modal animationType="fade" transparent={true} visible={showConfirmModal}>
     <View style={styles.modalContainer}>
       <View style={styles.modalPopup}>
          <View style={styles.header}>
              <Text style={styles.headerText}>Save New Password</Text>
          </View>
         <View style={styles.modalContent}>
           <Text style={styles.modalText}>
             Are you sure you want to change your password?
           </Text>
           <View style={styles.buttonRow}>
           <TouchableOpacity style={[styles.confirmButton2 , { backgroundColor: '#5FCA56' } ]}  
              onPress={handleConfirmPasswordChange}>
               <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>


             <TouchableOpacity style={[styles.confirmButton2, { backgroundColor: '#FF3131' }]}
               onPress={() => setShowConfirmModal(false)}>
                <Text style={styles.buttonText}>Decline</Text>
             </TouchableOpacity>

            </View>
          </View>
        </View>
      </View>
    </Modal>



    <Modal animationType="fade" transparent={true} visible={showSuccessModal}>
  <View style={styles.modalContainerSuc}>
    <View style={styles.modalPopupSuc}>
      <Image
        source={require('./SettingPic/check.png')}
        style={styles.successImage}
      />
      <Text style={styles.modalTextSuc}>
        Password has been changed
      </Text>
      <TouchableOpacity
        style={styles.confirmButtonSuc}
        onPress={() => {
          setShowSuccessModal(false);
          onClose();
        }}
      >
        <Text style={styles.buttonTextSuc}>Confirm</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>


    </>
  );
};

const styles = StyleSheet.create({
  modalContainerSuc: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalPopupSuc: {
    backgroundColor: '#fff',
    paddingVertical: 30,
    paddingHorizontal: 25,
    borderRadius: 12,
    borderWidth: 4,
    borderColor: '#FE8A41', // สีส้ม
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  successImage: {
    width : 100,
    height : 100,
    marginBottom: 10,
  },
  successIcon: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  modalTextSuc: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#4BAE4F',
  },
  confirmButtonSuc: {
    backgroundColor: '#DE5703', // ปุ่มสีส้ม
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonTextSuc: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },





  modalSuccessContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderColor: '#FE8A41',
  },
  modalSuccessContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FE8A41',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalSuccessImage: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  modalSuccessText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    marginBottom: 25,
    lineHeight: 24,
  },
  modalSuccessButton: {
    backgroundColor:  '#5fca56',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  modalSuccessButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },



  confirmButton2: { 
    backgroundColor: '#DE5703',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: 350,
    height: '25%',
    marginTop: 20,
  },
  modalContent: {
    margintop : 0,
    justifyContent: 'center',
    // width: '100%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 0,
    marginTop: 0,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalPopup: {
    backgroundColor: '#fff',
    width: '100%',
    height: '55%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'flex-start', 
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#DF722D',
    width: '100%',
    height: '15%',
    paddingVertical: 20,
    paddingTop: 20, 
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  returnButton: {
    position: 'absolute',
    left: 20,
  },
  returnIcon: {
    width: 24,
    height: 24,
  },
  input: {
    width: '80%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginVertical: 5,
    marginTop: 20,
  },
  confirmButton: {
    backgroundColor: '#DE5703',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    // flexDirection : 'row',
    fontSize: 14,
  },
  errorText: {
    color: '#D32F2F',
    marginBottom: 10,
  },
});

export default ChangePassword;
