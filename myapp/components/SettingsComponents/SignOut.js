// import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
// import React from 'react';

// const SignOut = ({ onPress }) => {
//   return (
//     <TouchableOpacity style={styles.container} onPress={onPress}>
//       {/* ไอคอนด้านซ้าย */}
//       <Image source={require('./SettingPic/log-out.png')} style={styles.leftIcon} />
//       <Text style={styles.text}>Sign Out</Text>
//       {/* ไอคอนด้านขวา */}
//       <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
//     </TouchableOpacity>
//   );
// };

// export default SignOut;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     backgroundColor: '#f9f9f9',
//     borderTopLeftRadius: 20, 
//     borderTopRightRadius: 20, 
//     borderBottomLeftRadius: 20, 
//     borderBottomRightRadius: 20, 
//     borderWidth: 2,
//     borderColor: '#ccc',
//     marginVertical: 10,
//   },
//   leftIcon: {
//     width: 30,
//     height: 30,
//     marginRight: 20, // ระยะห่างระหว่างไอคอนด้านซ้ายและข้อความ
//   },
//   text: {
//     fontSize: 16,
//     color: '#333',
//     flex: 1, // ให้ข้อความอยู่ตรงกลาง
//     marginLeft: 10, // เพิ่มระยะห่างระหว่างไอคอนด้านซ้ายและข้อความ
//   },
//   rightIcon: {
//     width: 24,
//     height: 24,
//   },
// });



// import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
// import React from 'react';
// import { useNavigation } from '@react-navigation/native';

// const SignOut = () => {
//   const navigation = useNavigation();

//   const handleSignOut = () => {
//     navigation.replace('Welcome'); 
//   };

//   return (
//     <TouchableOpacity style={styles.container} onPress={handleSignOut}>
//       <Image source={require('./SettingPic/log-out.png')} style={styles.leftIcon} />
//       <Text style={styles.text}>Sign Out</Text>
//       <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
//     </TouchableOpacity>
//   );
// };

// export default SignOut;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     backgroundColor: '#f9f9f9',
//     borderRadius: 20,
//     borderWidth: 2,
//     borderColor: '#ccc',
//     marginVertical: 10,
//   },
//   leftIcon: {
//     width: 30,
//     height: 30,
//     marginRight: 20,
//   },
//   text: {
//     fontSize: 16,
//     color: '#333',
//     flex: 1,
//     marginLeft: 10,
//   },
//   rightIcon: {
//     width: 24,
//     height: 24,
//   },
// });



import { StyleSheet, Text, View, TouchableOpacity, Image, Modal, Pressable } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const SignOut = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  const handleSignOut = () => {
    setModalVisible(true);
  };

  const confirmSignOut = () => {
    setModalVisible(false);
    navigation.replace('Welcome');
  };

  const cancelSignOut = () => {
    setModalVisible(false);
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={handleSignOut}>
        <Image source={require('./SettingPic/log-out.png')} style={styles.leftIcon} />
        <Text style={styles.text}>Sign Out</Text>
        <Image source={require('./SettingPic/rightarrow.png')} style={styles.rightIcon} />
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Image style={styles.modalImage} source={require('./SettingPic/exclamation.png')} />
            <Text style={styles.modalText}>Are you sure you want to log out?</Text>
            <View style={styles.buttonContainer}>
              <Pressable 
                style={[styles.button, styles.cancelButton]} 
                onPress={cancelSignOut}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              
              <Pressable 
                style={[styles.button, styles.confirmButton]} 
                onPress={confirmSignOut}
              >
                <Text style={styles.buttonText}>Sign Out</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};
export default SignOut;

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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',   
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    borderWidth: 3,         
    borderColor: '#FE8A41',
    shadowColor: '#000',
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
},
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#555',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    borderRadius: 15,
    padding: 12,
    elevation: 2,
    minWidth: '45%',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#ccc',
  },
  confirmButton: {
    backgroundColor: '#ff4444',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalImage: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },

});