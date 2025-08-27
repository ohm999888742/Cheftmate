import { StyleSheet, Text, View, TouchableOpacity, Modal, TextInput, ScrollView } from 'react-native';
import React, { useState } from 'react';
import Footer from './Footer';

const Add = () => {
  const [modalVisible, setModalVisible] = useState(true);
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');

  const handleSave = () => {
    // คุณสามารถเพิ่ม logic การบันทึกสูตรลง storage/database ได้ที่นี่
    console.log('Title:', title);
    console.log('Ingredients:', ingredients);

    // ปิด modal หลังบันทึก
    setModalVisible(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <Modal animationType="slide" transparent={false} visible={modalVisible}>
        <ScrollView contentContainerStyle={styles.modalContainer}>
          <Text style={styles.title}>Add New Recipe</Text>

          <TextInput
            placeholder="Recipe Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <TextInput
            placeholder="Ingredients (e.g. egg, milk, cheese)"
            value={ingredients}
            onChangeText={setIngredients}
            style={styles.input}
            multiline
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Recipe</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
            <Text style={styles.closeButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>

      {/* คุณยังสามารถวางปุ่มหรือข้อความเพิ่มเติมในหน้าหลักตรงนี้ */}
    </View>
  );
};

export default Add;

const styles = StyleSheet.create({
  modalContainer: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#FF7F50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'gray',
  },
});
