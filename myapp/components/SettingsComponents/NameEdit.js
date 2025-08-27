import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import { getAuth, updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebaseConfig'; // Adjust the path to your firebase config

const { height, width } = Dimensions.get('window');

const NameEdit = ({ visible, onClose, onConfirm }) => {
  const [newName, setNewName] = useState('');
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = () => {
    if (!newName.trim()) {
      setError('Please enter a valid name');
      return;
    }
    setError('');
    setConfirmVisible(true);
  };

  const handleFinalConfirm = async () => {
    setLoading(true);
    try {
      const auth = getAuth();
      const user = auth.currentUser;
      
      if (user) {
        // Update Firebase Auth profile
        await updateProfile(user, {
          displayName: newName
        });
        
        // Update Firestore user document if you store user data there
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
          name: newName
        });
        
        setConfirmVisible(false);
        setSuccessVisible(true);
        onConfirm(newName); // Update local state if needed
      }
    } catch (err) {
      setError('Failed to update name. Please try again.');
      console.error('Error updating name:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessVisible(false);
    setNewName('');
    onClose();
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
              <Text style={styles.headerText}>Change Profile Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter your new name"
              value={newName}
              onChangeText={setNewName}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <TouchableOpacity 
              style={[styles.NameConfirmButton, loading && styles.disabledButton]} 
              onPress={handleConfirm}
              disabled={loading}
            >
              <Text style={styles.buttonText}>{loading ? 'Processing...' : 'Confirm'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal animationType="slide" transparent={true} visible={confirmVisible} onRequestClose={() => setConfirmVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalPopup}>
            <View style={styles.header}>
              <Text style={styles.headerText}>Are you sure?</Text>
            </View>
            
            <Text style={styles.confirmationText}>Change your name to "{newName}"?</Text>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            
            <View style={styles.spacedButtonContainer}>
              <TouchableOpacity 
                style={styles.declineButton} 
                onPress={() => setConfirmVisible(false)}
                disabled={loading}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.finalConfirmButton, loading && styles.disabledButton]} 
                onPress={handleFinalConfirm}
                disabled={loading}
              >
                <Text style={styles.buttonText}>{loading ? 'Updating...' : 'Confirm'}</Text>


              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      
      <Modal animationType="slide" transparent={true} visible={successVisible} onRequestClose={handleSuccessClose}>
  <View style={styles.modalSuccessContainer}>
    <View style={styles.modalSuccessContent}>
      <Image 
        source={require('./SettingPic/check.png')} 
        style={styles.modalSuccessImage} 
      />
      <Text style={styles.modalSuccessText}>Your name has been changed</Text>
      <TouchableOpacity 
        style={styles.modalSuccessButton} 
        onPress={handleSuccessClose}
      >
        <Text style={styles.modalSuccessButtonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
    </>
  );
};
const styles = StyleSheet.create({
  confirmationText: {
    fontSize: 16,
    alignContent: 'center', 
    marginTop: 20,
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
  modalSuccessTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#DF722D', 
    marginBottom: 15,
  },
  modalSuccessImage: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  modalSuccessText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    marginBottom: 10,
    lineHeight: 24,
  },
  modalSuccessButton: {
    backgroundColor:  '#DE5703',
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
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalPopup: {
    backgroundColor: '#fff',
    width: '100%',
    height: height * 0.5,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#DF722D',
    width: '100%',
    paddingVertical: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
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
  successText: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  input: {
    width: '80%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginVertical: 20,
    textAlign: 'center',
  },
  smallConfirmButton: {
    backgroundColor: '#DF722D',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '50%',
    marginVertical: 5,
  },

  NameConfirmButton: {
    backgroundColor: '#DE5703',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
    marginVertical: 5,
    
  },

  spacedButtonContainer: {
    flexDirection: 'column-reverse',
    alignItems: 'center',
    width: '90%',
    marginBottom: 40,
    marginTop: 20,
    gap: 10,
  },
  confirmButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '48%',
    
  },
  declineButton: {
    backgroundColor: '#FF3131',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
    
  },
  finalConfirmButton: {
    backgroundColor: '#5FCA56',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
    
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalImage: {
    width: 100,
    height: 100,
    marginVertical: 20,
  },

});

export default NameEdit;

