// import { StyleSheet, Text, View, ScrollView, Platform, TouchableOpacity, Modal, TextInput, Image } from 'react-native';
// import React, { useState } from 'react';
// import Header from './Header';
// import Footer from './Footer';

// const Cookbooks = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   const [cookbookName, setCookbookName] = useState('');
//   const [cookbooks, setCookbooks] = useState([]); // เก็บรายการ Cookbooks

//   // ฟังก์ชันเพิ่ม cookbook ใหม่
//   const handleCreateCookbook = () => {
//     if (cookbookName.trim() !== '') {
//       setCookbooks([...cookbooks, { id: Date.now(), name: cookbookName }]);
//       setCookbookName('');
//       setModalVisible(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Header title="My Books"/>     
//       <ScrollView contentContainerStyle={styles.content}>
      
//       {cookbooks.length === 0 ? (
//         <View style={styles.contentA}>
//             <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
//               <Text style={styles.addButtonText}>+ Create first Book</Text>
//             </TouchableOpacity>
//         </View>
//           )
//           : (<> 
     
//         <TouchableOpacity style={styles.create} onPress={() => setModalVisible(true)}>
//           <Text style={styles.createButtonText}>+ Create</Text>
//         </TouchableOpacity>
//         <View style={styles.bookList}>
//           {cookbooks.map((book) => (
//             <View key={book.id} style={styles.bookItem}>
//               <Image source={require("../assets/book_cover.png")} style={styles.bookImage} />
//               <Text style={styles.bookTitle}>{book.name}</Text>
//             </View>
//           ))}
//         </View>

//           </>
//           )}
//         {/* </View> */}
//       </ScrollView>

//       <Footer/>

//       {/* Modal สำหรับสร้าง Cookbook */}
//       <Modal visible={modalVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Create cookbook</Text>
//           </View>
//           <View style={styles.modalContent}>
//             <Text style={styles.label}>Cookbook name</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter name"
//               value={cookbookName}
//               onChangeText={setCookbookName}
//             />
//             <TouchableOpacity style={styles.createbookButton} onPress={handleCreateCookbook}>
//               <Text style={styles.createButtonText}>Create cookbook</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
//               <Text style={styles.createButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default Cookbooks;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start',
//     marginTop: Platform.OS === "android" ? 25 : 0,
//   },
//   content: {
//     flexGrow: 1,
//     justifyContent: 'flex-start',
//     alignItems: 'center',
//     padding: 20,
//   },
//   contentA: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   addButton: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 15,
//     paddingHorizontal: 30,
//     borderRadius: 10,
//     width: 200,
//     height: 50,
//     alignItems: 'center',
//     justifyContent: 'center',
//     alignSelf: 'center',
//   },
//   addButtonText: {
//     textAlign: 'center',
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   bookList: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     gap: 20,
//     paddingTop: 10, // เพิ่มช่องว่างด้านบนให้ Grid
//   },
//   bookItem: {
//     alignItems: 'center',
//     width: 150,
//   },
//   bookImage: {
//     width: 100,
//     height: 130,
//     resizeMode: 'contain',
//   },
//   bookTitle: {
//     marginTop: 5,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   createbookButton: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     width: '100%',
//     alignItems: 'center',
//   },
//   create: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     alignSelf: 'flex-end',
//     marginBottom: 20, // เว้นระยะห่างจาก Grid
//   },
//   createButton: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 20, // เว้นระยะห่างจาก Grid
//   },
//   createButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     backgroundColor: '#F5F5F5',
//     padding: 20,
//   },
//   modalHeader: {
//     backgroundColor: '#E1701A',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//   },
//   label: {
//     color: 'black',
//     fontSize: 16,
//     marginBottom: 5,
//     fontWeight: 'bold',
//   },
//   input: {
//     width: '100%',
//     height: 40,
//     borderColor: '#ddd',
//     borderWidth: 1,
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginBottom: 15,
//     marginTop: 10,
//   },
//   closeButton: {
//     marginTop: 10,
//     backgroundColor: '#E1701A',
//     padding: 10,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
// });




















import { StyleSheet, Text, View, ScrollView, Platform, TouchableOpacity, Modal, TextInput, Image } from 'react-native';
import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { db } from '../config/firebaseConfig';
import { collection, addDoc, getDocs, deleteDoc, doc, onSnapshot, query, where, updateDoc } from 'firebase/firestore';

const Cookbooks = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [cookbookName, setCookbookName] = useState('');
  const [cookbooks, setCookbooks] = useState([]);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedCookbook, setSelectedCookbook] = useState(null);
  const [recipeModalVisible, setRecipeModalVisible] = useState(false);
  const [selectedRecipes, setSelectedRecipes] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cookbookRecipes, setCookbookRecipes] = useState([]);
  const [selectedRecipeDetails, setSelectedRecipeDetails] = useState(null);
  const [recipeDetailModalVisible, setRecipeDetailModalVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "cookbooks"), (querySnapshot) => {
      const fetchedBooks = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCookbooks(fetchedBooks);
    });
    return () => unsubscribe();
  }, []);

  const fetchAllRecipes = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "recipes"));
      const recipes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      const seenIds = new Set();
      const uniqueRecipes = recipes.filter(recipe => {
        if (seenIds.has(recipe.id)) return false;
        seenIds.add(recipe.id);
        return true;
      });

      setAllRecipes(uniqueRecipes);
    } catch (error) {
      console.error("Error fetching recipes: ", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipesInCookbook = async (cookbookId) => {
    try {
      const q = query(collection(db, "cookbook_recipes"), where("cookbookId", "==", cookbookId));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const recipeIds = snapshot.docs[0].data().recipeIds || [];

        if (recipeIds.length > 0) {
          const allRecipesSnapshot = await getDocs(collection(db, "recipes"));
          const all = allRecipesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const filtered = all.filter(recipe => recipeIds.includes(recipe.id));
          setCookbookRecipes(filtered);
        } else {
          setCookbookRecipes([]);
        }
      } else {
        setCookbookRecipes([]);
      }
    } catch (error) {
      console.error("Error fetching cookbook recipes:", error);
    }
  };

  const handleRemoveRecipeFromCookbook = async (recipeId) => {
    try {
      const q = query(collection(db, "cookbook_recipes"), where("cookbookId", "==", selectedCookbook.id));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const docRef = snapshot.docs[0].ref;
        const currentData = snapshot.docs[0].data();
        const updatedRecipes = currentData.recipeIds.filter(id => id !== recipeId);
        await updateDoc(docRef, { recipeIds: updatedRecipes });
        fetchRecipesInCookbook(selectedCookbook.id);
      }
    } catch (error) {
      console.error("Error removing recipe from cookbook:", error);
    }
  };

  const handleCreateCookbook = async () => {
    if (cookbookName.trim() !== '') {
      try {
        if (selectedCookbook) {
          const ref = doc(db, "cookbooks", selectedCookbook.id);
          await updateDoc(ref, { name: cookbookName });
        } else {
          await addDoc(collection(db, "cookbooks"), { name: cookbookName });
        }
        setModalVisible(false);
        setCookbookName('');
        setSelectedCookbook(null);
      } catch (error) {
        console.error("Error creating/editing cookbook: ", error);
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedCookbook) {
      try {
        await deleteDoc(doc(db, "cookbooks", selectedCookbook.id));
        setSelectedCookbook(null);
        setDeleteModalVisible(false);
      } catch (error) {
        console.error("Error deleting cookbook: ", error);
      }
    }
  };


  return (
    <View style={styles.container}>
      <Header title="My Books" />
      <ScrollView contentContainerStyle={styles.content}>
        {cookbooks.length === 0 ? (
          <View style={styles.contentA}>
            <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
              <Text style={styles.addButtonText}>+ Create first Book</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <TouchableOpacity style={styles.create} onPress={() => {
              setSelectedCookbook(null);
              setCookbookName('');
              setModalVisible(true);
            }}>
              <Text style={styles.createButtonText}>+ Create</Text>
            </TouchableOpacity>
            <View style={styles.bookList}>
              {cookbooks.map((book) => (
                <View key={book.id} style={styles.bookItem}>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedCookbook(book);
                      fetchRecipesInCookbook(book.id);
                      fetchAllRecipes();
                      setRecipeModalVisible(true);
                    }}
                  >
                    <Image source={require("../assets/book_cover.png")} style={styles.bookImage} />
                    <Text style={styles.bookTitle}>{book.name}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
      <Footer />

      {/* Create/Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedCookbook ? 'Edit Cookbook' : 'Create Cookbook'}</Text>
          </View>
          <View style={styles.modalContent}>
            <Text style={styles.label}>Cookbook name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter name"
              value={cookbookName}
              onChangeText={setCookbookName}
            />
            <TouchableOpacity style={styles.createbookButton} onPress={handleCreateCookbook}>
              <Text style={styles.createButtonText}>{selectedCookbook ? 'Save changes' : 'Create cookbook'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.createButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Delete Modal */}
      <Modal visible={deleteModalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Delete Cookbook</Text>
          </View>
          <View style={styles.modalContent}>
            {selectedCookbook && (
              <Text style={styles.label}>Are you sure you want to delete "{selectedCookbook.name}"?</Text>
            )}
            <TouchableOpacity style={styles.deleteButton} onPress={handleConfirmDelete}>
              <Text style={styles.createButtonText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setDeleteModalVisible(false)}>
              <Text style={styles.createButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Recipes in Cookbook Modal */}
      <Modal visible={recipeModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {selectedCookbook ? `"${selectedCookbook.name}" Recipes` : 'Recipes'}
            </Text>
          </View>
          <View style={styles.modalContent}>
            <ScrollView>
              {cookbookRecipes.length === 0 ? (
                <Text style={{ paddingVertical: 10 }}>No recipes yet.</Text>
              ) : (
                cookbookRecipes.map(recipe => (
  <View
    key={recipe.id}
    style={{
      flexDirection: 'row',
      marginVertical: 10,
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
      marginTop: 3
    }}
  >
    <TouchableOpacity
      onPress={() => {
        setSelectedRecipeDetails(recipe);
        setRecipeDetailModalVisible(true);
      }}
      style={{ flexDirection: 'row', flex: 1 }}
    >
      <Image
        source={{ uri: recipe.image }}
        style={{ width: 80, height: 80, borderRadius: 8, marginRight: 10 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{recipe.title}</Text>
        {recipe.description && (
          <Text numberOfLines={2} style={{ color: '#555', marginTop: 4 }}>
            {recipe.description}
          </Text>
        )}
      </View>
    </TouchableOpacity>

    {/* 🔴 ปุ่มลบเมนูออกจาก cookbook */}
    {/* <TouchableOpacity
      onPress={() => handleRemoveRecipeFromCookbook(recipe.id)}
      style={{
        backgroundColor: '#ff4d4d',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
        alignSelf: 'center',
        marginLeft: 5
      }}
    >
      <Text style={{ color: '#fff', fontWeight: 'bold' }}>Remove</Text>
    </TouchableOpacity> */}
  </View>
))
              )}

              <Text style={[styles.label, { marginTop: 20 }]}>Add more recipes:</Text>
              {allRecipes.map((recipe) => (
                <TouchableOpacity
                  key={recipe.id}
                  style={{
                    padding: 10,
                    backgroundColor: selectedRecipes.includes(recipe.id) ? '#d0f0c0' : 'white',
                    borderBottomWidth: 1,
                    borderColor: '#ccc',
                  }}
                  
                  onPress={() => {
                    setSelectedRecipes((prev) =>
                      prev.includes(recipe.id)
                        ? prev.filter((id) => id !== recipe.id)
                        : [...prev, recipe.id]
                    );
                  }}
                >
                <Text>{recipe.title}</Text>
                  
                </TouchableOpacity>
              ))}

              <TouchableOpacity style={styles.addbookButton} 
                onPress={async () => {
                  try {
                    if (selectedCookbook && selectedRecipes.length > 0) {
                   const q = query(
                    collection(db, "cookbook_recipes"),
                    where("cookbookId", "==", selectedCookbook.id)
                    );
                   const snapshot = await getDocs(q);
                    if (!snapshot.empty) {
                  const docRef = snapshot.docs[0].ref;
                  const currentData = snapshot.docs[0].data();
                  const existingRecipes = currentData.recipeIds || [];

          // รวม recipe ใหม่เข้ากับที่มีอยู่แล้ว โดยไม่ซ้ำกัน
          const updatedRecipes = Array.from(new Set([...existingRecipes, ...selectedRecipes]));

          await updateDoc(docRef, { recipeIds: updatedRecipes });
        } else {
          await addDoc(collection(db, "cookbook_recipes"), {
            cookbookId: selectedCookbook.id,
            recipeIds: selectedRecipes,
          });
        }

        alert("Recipes added to cookbook!");
        fetchRecipesInCookbook(selectedCookbook.id);
        setSelectedRecipes([]);
      } else {
        alert("Please select at least one recipe.");
      }
    } catch (error) {
      console.error("Error adding recipes:", error);
    }
  }}
>
  <Text style={styles.createButtonText}>Add to Cookbook</Text>
</TouchableOpacity>
              <TouchableOpacity style={styles.editButtonModal}
                onPress={() => {
                  setModalVisible(true);
                  setCookbookName(selectedCookbook.name);
                }}
              >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Edit Book</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteButton}
                onPress={() => setDeleteModalVisible(true)}
              >
                <Text style={styles.deleteButtonText}>Delete Book</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.closeButton}
                onPress={() => {
                  setRecipeModalVisible(false);
                  setSelectedRecipes([]);
                }}
              >
                <Text style={styles.createButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Modal รายละเอียดเมนู */}
      <Modal visible={recipeDetailModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { paddingBottom: 30 }]}>
        {selectedRecipeDetails && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Image
              source={{ uri: selectedRecipeDetails.image }}
              style={{ width: '100%', height: 200, borderRadius: 10 }}/>
            <Text style={[styles.label, { marginTop: 10, fontSize: 20 }]}>{selectedRecipeDetails.title}</Text>

          {/* ส่วนผสม */}
        {selectedRecipeDetails.ingredients && (
        <>
            <Text style={{ fontWeight: 'bold', marginTop: 10 }}>Ingredients:</Text>
        {(Array.isArray(selectedRecipeDetails.ingredients)
          ? selectedRecipeDetails.ingredients
          : selectedRecipeDetails.ingredients.split(','))
          .map((item, index) => (
          <Text key={index} style={{ color: '#444' }}>• {item.trim()}</Text>
        ))}
        </>
      )}

{/* ขั้นตอนการทำ */}
{selectedRecipeDetails.instructions && (
  <>
    <Text style={{ marginTop: 15, fontWeight: 'bold', fontSize: 15 }}>How to make:</Text>
    {(Array.isArray(selectedRecipeDetails.instructions)
      ? selectedRecipeDetails.instructions
      : selectedRecipeDetails.instructions
          .replace(/<\/?(ol|ul|li)>/g, '\n') // แทน <ol>, <ul>, <li> ด้วย newline
          .split('. ')
    )
      .flatMap(step => step.split('\n')) // แยกบรรทัดในกรณีที่มี \n
      .filter(step => step.trim() !== '') // ตัดช่องว่างที่ไม่จำเป็น
      .map((step, index) => (
        <Text key={index} style={{ color: '#444' }}>
          {index + 1}. {step.trim()}
        </Text>
      ))}
  </>
)}
<TouchableOpacity
  style={[styles.deleteButton, { marginTop: 10 }]}
  onPress={async () => {
    if (selectedRecipeDetails && selectedCookbook) {
      await handleRemoveRecipeFromCookbook(selectedRecipeDetails.id);
      setRecipeDetailModalVisible(false);
    }
  }}
>
  <Text style={styles.deleteButtonText}>Delete</Text>
</TouchableOpacity>


          <TouchableOpacity
            style={[styles.closeButton, { marginTop: 5 }]}
            onPress={() => setRecipeDetailModalVisible(false)}
          >
            <Text style={styles.createButtonText}>close</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  </View>
</Modal>

    </View>
  );
};

export default Cookbooks;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-start', marginTop: Platform.OS === "android" ? 25 : 0 },
  content: { flexGrow: 1, justifyContent: 'flex-start', alignItems: 'center', padding: 20 },
  contentA: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  addButton: {
    backgroundColor: '#E1701A',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: 200,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  addButtonText: { textAlign: 'center', color: 'white', fontSize: 16, fontWeight: 'bold' },
  bookList: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20, paddingTop: 10 },
  bookItem: { alignItems: 'center', width: '45%' },
  bookImage: { width: 100, height: 130, resizeMode: 'contain' },
  bookTitle: { marginTop: 5, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  addbookButton: {
    backgroundColor: '#5FCA56',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  createbookButton: {
    backgroundColor: '#E1701A',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  create: {
    backgroundColor: '#E1701A',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  createButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#F5F5F5', padding: 20 },
  modalHeader: {
    backgroundColor: '#E1701A',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  label: { color: 'black', fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    marginTop: 10,
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: '#E1701A',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#FF5252',
    padding: 10,
    borderRadius: 10,
    marginTop: 5,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    marginTop: 5,
    backgroundColor: '#B9B9B9',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  editButtonModal: {
    backgroundColor: '#989494',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
},
});