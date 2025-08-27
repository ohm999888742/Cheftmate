// import { StyleSheet, Text, View, Platform, TouchableOpacity, Modal, Image, TextInput } from 'react-native'
// import React, { useState } from 'react'
// import Header from './Header'
// import Footer from './Footer'

// const Recipes = () => {
//   const [modalVisible, setModalVisible] = useState(false)
//   const [aiModalVisible, setAiModalVisible] = useState(false)
//   const [ingredients, setIngredients] = useState("")

//   return (
//     <View style={styles.container}>
//       <Header title="My Recipes"/>
//       <View style={styles.content}>
//         <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
//           <Text style={styles.addButtonText}>+ Add first Recipe</Text>
//         </TouchableOpacity>
//       </View>
//       <Footer/>

//       {/* Modal: เลือกวิธีเพิ่มสูตรอาหาร */}
//       <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Add recipe</Text>
//             <Text style={styles.modalSubtitle}>Choose how you want to add your recipe.</Text>
//           </View>
//           <View style={styles.modalContent}>
//             <TouchableOpacity style={styles.optionButton} onPress={() => alert('Recommend Clicked!')}>
//               <Image source={require("../assets/star.png")} style={styles.icon} />
//               <Text style={styles.optionTitle}>Recommend</Text>
//               <Text style={styles.optionSubtitle}>The most popular dishes that people love to cook</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.optionButton} onPress={() => { setModalVisible(false); setAiModalVisible(true); }}>
//               <Image source={require("../assets/pencil.png")} style={styles.icon} />
//               <Text style={styles.optionTitle}>AI Recipe Suggestions</Text>
//               <Text style={styles.optionSubtitle}>Type food ingredients. Then we will give you advice</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
//               <Text style={styles.closeButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>  
//       </Modal>

//       {/* Modal: AI Recipe Suggestions */}
//       <Modal animationType="slide" transparent={true} visible={aiModalVisible} onRequestClose={() => setAiModalVisible(false)}>
//         <View style={styles.modalContainer}>
//           <View style={styles.aiHeader}>
//             <Text style={styles.aiModalTitle}>AI Recipe Suggestions</Text>
//             <Text style={styles.aiModalSubtitle}>Type food ingredients. Then we will give you advice</Text>
//           </View>
//             <View style={styles.aiModalContent}>
//             <Text style={styles.optionTitle}>Let’s cook  something delicious</Text>
//             <TextInput 
//               style={styles.input} 
//               placeholder="Enter ingredients" 
//               value={ingredients}
//               onChangeText={setIngredients}/>
              
//             <TouchableOpacity style={styles.generateButton} onPress={() => alert("Generating suggestions...")}>
//               <Text style={styles.generateButtonText}>Generate suggestions</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.closeButton} onPress={() => setAiModalVisible(false)}>
//               <Text style={styles.closeButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   )
// }

// export default Recipes

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start',
//     position: 'relative',
//     marginTop: Platform.OS === "android" ? 25 : 0,
//   },
//   content: {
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
//   modalContainer: {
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
//   modalSubtitle: {
//     fontSize: 14,
//     color: '#FFFFFF',
//   },
//   optionButton: {
//     backgroundColor: 'white',
//     padding: 20,
//     borderRadius: 10,
//     marginBottom: 10,
//     alignItems: 'center',
//   },
//   optionTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',   
//   },
//   optionSubtitle: {
//     fontSize: 12,
//     color: '#666',
//     textAlign: 'center',
//     marginTop: 5,
//   },
//   closeButton: {
//     marginTop: 10,
//     backgroundColor: '#E1701A',
//     padding: 10,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   closeButtonText: {
//     color: 'white',
//     fontSize: 16,
//   },
//   icon:{
//     width: 30,
//     height: 30,
//     marginBottom: 10,
//   },
//   aiModalContent: {
//     backgroundColor: '#F5F5F5',
//     padding: 20,
//   },
//   aiHeader: {
//     backgroundColor: '#E1701A',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//   },
//   aiModalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//   },
//   aiModalSubtitle: {
//     fontSize: 14,
//     color: '#FFFFFF',
//   },
//   input: {
//     width: '100%',
//     height: 40,
//     borderColor: '#ddd',
//     borderWidth: 1,
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginBottom: 15,
//     marginTop: 10
//   },
//   generateButton: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     width: '100%',
//     alignItems: 'center',
//   },
//   generateButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// })





import { StyleSheet, Text, View, Platform, TouchableOpacity, Modal, Image, TextInput, ScrollView, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import fetchRecipesFromSpoonacular from '../fetchRecipesFromSpoonacular'
import { db, addDoc} from '../config/firebaseConfig'
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';

const Recipes = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [aiModalVisible, setAiModalVisible] = useState(false)
  const [ingredients, setIngredients] = useState("")
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  


  useEffect(() => {
    const q = query(collection(db, "recipes"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setSavedRecipes(data);
    });
  
    return () => unsubscribe(); // cleanup
  }, []);

  const fetchRecipes = async () => {
    if (!ingredients) return;
    setLoading(true);
    const data = await fetchRecipesFromSpoonacular(ingredients);
    setRecipes(data);
    setLoading(false);
  };

  const saveRecipeToFirebase = async (recipe) => {
    try {
      console.log("Saving recipe:", recipe);
      setSaving(true);
      await addDoc(collection(db, "recipes"), {
        title: recipe.title,
        image: recipe.image,
        ingredients: ingredients,
        instructions: recipe.instructions,
        timestamp: new Date()
      });
      alert("Recipe saved successfully!");
    } catch (error) {
      console.error("Error saving recipe:", error);
      alert("Failed to save recipe.");
    } finally {
      setSaving(false);
    }
  };

  const deleteRecipe = async (id) => {
    try {
      await deleteDoc(doc(db, "recipes", id));
    } catch (error) {
      console.error("Error deleting recipe:", error);
      alert("Failed to delete recipe.");
    }
  };

  const renderRecipe = ({ item }) => (
    <TouchableOpacity onPress={() => {
      setSelectedRecipe(item);
      setDetailModalVisible(true);
    }} style={styles.recipeCard}>
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <Text style={styles.recipeTitle}>{item.title}</Text>
      <Text style={{ fontSize: 12, color: '#666', marginTop: 5 }}>Ingredients: {item.ingredients}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="My Recipes"/>
  {savedRecipes.length === 0 ? (
    <View style={styles.content}>
    <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
      <Text style={styles.addButtonText}>+ Add first Recipe</Text>
    </TouchableOpacity>
    </View>
  ) : (
    <FlatList
          data={savedRecipes}
          keyExtractor={(item) => item.id}
          renderItem={renderRecipe}
          numColumns={2}
          contentContainerStyle={{ padding: 10, paddingBottom: 100 }}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
        />
      )}
      <Footer onAddPress={() => setModalVisible(true)}/>

      {/* Modal: เลือกวิธีเพิ่มสูตรอาหาร */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add recipe</Text>
            <Text style={styles.modalSubtitle}>Choose how you want to add your recipe.</Text>
          </View>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.optionButton} onPress={() => alert('Recommend Clicked!')}>
              <Image source={require("../assets/star.png")} style={styles.icon} />
              <Text style={styles.optionTitle}>Recommend</Text>
              <Text style={styles.optionSubtitle}>The most popular dishes that people love to cook</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionButton} onPress={() => { setModalVisible(false); setAiModalVisible(true); }}>
              <Image source={require("../assets/pencil.png")} style={styles.icon} />
              <Text style={styles.optionTitle}>AI Recipe Suggestions</Text>
              <Text style={styles.optionSubtitle}>Type food ingredients. Then we will give you advice</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>  
      </Modal>

      {/* Modal: AI Recipe Suggestions */}
      <Modal animationType="slide" transparent={true} visible={aiModalVisible} onRequestClose={() => setAiModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>AI Recipe Suggestions</Text>
            <Text style={styles.modalSubtitle}>Type food ingredients. Then we will give you advice</Text>
          </View>
          <View style={styles.modalContent}>
            <TextInput 
              style={styles.input} 
              placeholder="Enter ingredients" 
              value={ingredients}
              onChangeText={setIngredients}
            />

            <TouchableOpacity style={styles.generateButton} onPress={fetchRecipes}>
              <Text style={styles.generateButtonText}>{loading ? "Generating..." : "Generate suggestions"}</Text>
            </TouchableOpacity>

            <ScrollView>
              {recipes.map((recipe) => (
                <View key={recipe.id} style={styles.recipeCard}>
                  <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                  <Text style={styles.recipeTitle}>{recipe.title}</Text>
                  <TouchableOpacity style={styles.saveButton} onPress={() => saveRecipeToFirebase(recipe)}>
                    <Text style={styles.saveButtonText}>Save Recipe</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity style={styles.closeButton} onPress={() => setAiModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal: Recipe Details */}
      <Modal animationType="slide" transparent={true} visible={detailModalVisible} onRequestClose={() => setDetailModalVisible(false)}>
  <View style={{ flex: 1, backgroundColor: 'white', padding: 20 }}>
    {selectedRecipe && (
      <>
        <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>{selectedRecipe.title}</Text>
        <Image source={{ uri: selectedRecipe.image }} style={{ width: '100%', height: 200, borderRadius: 10 }} />
        <Text style={{ marginTop: 15, fontWeight: 'bold', fontSize: 20 }}>How to make</Text>
        <ScrollView>
          {selectedRecipe.instructions
            ? selectedRecipe.instructions
              .replace(/<[^>]+>/g, '') // ลบ HTML tag เช่น <li>, </li> ออกทั้งหมด
              .split('. ')
              .filter(step => step.trim() !== '')
              .map((step, index) => (
                <Text key={index} style={{ marginVertical: 4 }}>
                  <Text style={{ fontWeight: 'bold' }}>Step {index + 1}:</Text> {step.trim()}
                </Text>
                ))
                : <Text>No instructions provided.</Text>
                }
        </ScrollView>
        <TouchableOpacity 
          style={[styles.deleteButton, { marginTop: 30 }]} 
          onPress={() => {
            deleteRecipe(selectedRecipe.id);
            setDetailModalVisible(false);
          }}
        >
          <Text style={styles.deleteButtonText}>Delete Recipe</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.closeButton, ]} onPress={() => setDetailModalVisible(false)}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </>
    )}
  </View>
</Modal>

    </View>
  )
}

export default Recipes

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    position: 'relative',
    marginTop: Platform.OS === "android" ? 25 : 0 
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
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
  addButtonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end'
  },
  modalContent: {
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  modalHeader: {
    backgroundColor: '#E1701A',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  optionButton: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    borderColor: '#D2D2D2',
    borderWidth: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',   
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  closeButton: {
    marginTop: 5,
    marginBottom: 5,
    backgroundColor: '#E1701A',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
  icon:{
    width: 30,
    height: 30,
    marginBottom: 10,
  },
  aiModalContent: {
    backgroundColor: '#F5F5F5',
    padding: 20
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,

  },
  generateButton: {
    backgroundColor: '#E1701A',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  recipeCard: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5
  },
  recipeImage: {
    width: '100%',
    height: 100,
    borderRadius: 8
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 5,
    marginTop: 5
  },
  saveButtonText: {
    color: 'white',
    textAlign: 'center'
  },
  recipeCard: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    width: '48%' // ให้แสดง 2 คอลัมน์
  },
  deleteButton: {
    backgroundColor: '#FF5252',
    padding: 10,
    borderRadius: 10,
    marginTop: 5
  },
  deleteButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

});