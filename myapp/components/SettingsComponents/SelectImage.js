import { StyleSheet, Text, View, TouchableOpacity, Image, Modal, Platform, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';

const SelectImage = ({ visible, onClose, onSelectImage }) => {
  const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions();
  const [cameraStatus, requestCameraPermission] = ImagePicker.useCameraPermissions();
  const [uploading, setUploading] = useState(false);

  const pickImage = async (type) => {
    try {
      // ตรวจสอบ permission
      if (type === 'gallery') {
        if (status?.status !== 'granted') {
          await requestPermission();
        }
      } else {
        if (cameraStatus?.status !== 'granted') {
          await requestCameraPermission();
        }
      }

      setUploading(true);
      
      const result = await (type === 'gallery' 
        ? ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })
        : ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          }));

      if (!result.canceled && result.assets && result.assets[0].uri) {
        // ส่ง URI ของรูปที่เลือกกลับไปยัง parent component
        onSelectImage({ uri: result.assets[0].uri });
      }
    } catch (error) {
      console.log('Image picker error:', error);
      alert('Error selecting image. Please try again.');
    } finally {
      setUploading(false);
      onClose();
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={onClose}>
              <MaterialIcons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.modalHeaderText}>Select Profile Picture</Text>
          </View>

          {uploading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#DF722D" />
              <Text style={styles.loadingText}>Processing image...</Text>
            </View>
          ) : (
            <View style={styles.optionsContainer}>
              <TouchableOpacity 
                style={styles.optionButton}
                onPress={() => pickImage('gallery')}
                disabled={uploading}
              >
                <View style={styles.optionIconContainer}>
                  <MaterialIcons name="photo-library" size={40} color="#DF722D" />
                </View>
                <Text style={styles.optionText}>Choose from Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.optionButton}
                onPress={() => pickImage('camera')}
                disabled={uploading}
              >
                <View style={styles.optionIconContainer}>
                  <MaterialIcons name="photo-camera" size={40} color="#DF722D" />
                </View>
                <Text style={styles.optionText}>Take a Photo</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    height: Platform.OS === 'ios' ? '35%' : '40%',
    width: '100%',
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
    height: 70,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
  },
  optionsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  optionButton: {
    alignItems: 'center',
    width: '45%',
  },
  optionIconContainer: {
    backgroundColor: '#FFF5EF',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#DF722D',
    fontSize: 16,
  },
});

export default SelectImage;