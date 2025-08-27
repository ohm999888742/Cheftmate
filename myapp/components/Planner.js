// import { StyleSheet, Text, View, Platform, TouchableOpacity, Alert, ScrollView } from 'react-native'
// import React, { useState } from 'react'
// import DateTimePicker from '@react-native-community/datetimepicker'
// import Header from './Header'
// import Footer from './Footer'

// const Planner = () => {
//   const [plans, setPlans] = useState([]) // ใช้อาเรย์เก็บแผนทั้งหมด
//   const [show, setShow] = useState(false) // ใช้สำหรับการแสดง DateTimePicker
//   const [selectedPlanIndex, setSelectedPlanIndex] = useState(null) // ใช้เก็บดัชนีของแผนที่เลือก

//   // เพิ่มแผนใหม่
//   const addNewPlan = () => {
//     const newPlan = { name: `Plan ${plans.length + 1}`, date: null }
//     setPlans([...plans, newPlan])
//   }

//   // ฟังก์ชันแสดงตัวเลือก Edit/Delete
//   const handleEditPlan = (index) => {
//     Alert.alert(
//       "Edit Plan",
//       "What do you want to do?",
//       [
//         { text: "Cancel", style: "cancel" },
//         { text: "Delete", onPress: () => deletePlan(index), style: "destructive" },
//         { text: "Set Date", onPress: () => showDatePicker(index) },
//       ],
//       { cancelable: true }
//     )
//   }

//   // ฟังก์ชันลบแผนออกจากลิสต์
//   const deletePlan = (index) => {
//     setPlans(plans.filter((_, i) => i !== index))
//   }

//   // ฟังก์ชันแสดง DateTimePicker
//   const showDatePicker = (index) => {
//     setSelectedPlanIndex(index)
//     setShow(true)
//   }

//   // ฟังก์ชันเมื่อเลือกวันที่จาก DateTimePicker
//   const handleDateChange = (event, selectedDate) => {
//     if (event.type === 'set') {
//       const date = selectedDate || new Date()
//       updatePlanDate(selectedPlanIndex, date)
//     }
//     setShow(false)
//   }

//   // ฟังก์ชันอัปเดตแผนด้วยวันที่ที่เลือก
//   const updatePlanDate = (index, date) => {
//     const updatedPlans = [...plans]
//     updatedPlans[index].date = date.toLocaleDateString() // แสดงวันที่ในรูปแบบสากล
//     setPlans(updatedPlans)
//   }

//   return (
//     <View style={styles.container}>
//       <Header title="My Planner"/>

//       {/* ใช้ ScrollView เพื่อให้เนื้อหาสามารถเลื่อนได้ */}
//       <ScrollView style={styles.scrollContainer}>
//         {/* ส่วนแสดงแผนที่เพิ่ม */}
//         <View style={styles.contentA}>
//           {plans.map((plan, index) => (
//             <View key={index} style={styles.planContainer}>
//               <View style={styles.planCard}>
//                 <Text style={styles.planText}>
//                   {plan.name} {plan.date && `- ${plan.date}`}
//                 </Text>
//               </View>
//               <TouchableOpacity style={styles.editButton} onPress={() => handleEditPlan(index)}>
//                 <Text style={styles.editButtonText}>Edit plan</Text>
//               </TouchableOpacity>
//             </View>
//           ))}

//           {/* ปุ่ม + สำหรับเพิ่มแผนใหม่ */}
//           {plans.length > 0 && (
//             <TouchableOpacity style={styles.addButtonSmall} onPress={addNewPlan}>
//               <Text style={styles.addButtonText}>+</Text>
//             </TouchableOpacity>
//           )}
//         </View>

//         {/* ปุ่ม Add first plan แสดงเฉพาะตอนที่ยังไม่มีแผน */}
//         {plans.length === 0 && (
//           <View style={styles.content}>
//             <TouchableOpacity style={styles.addButton} onPress={addNewPlan}>
//               <Text style={styles.addButtonText}>+ Add first Plan</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* แสดง DateTimePicker ถ้ามีการเลือกวันที่ */}
//         {show && (
//           <DateTimePicker
//             testID="dateTimePicker"
//             value={new Date()}
//             mode="date"
//             display="default"
//             onChange={handleDateChange}
//           />
//         )}
//       </ScrollView>

//       <Footer/>
//     </View>
//   )
// }

// export default Planner

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start',
//     marginTop: Platform.OS === "android" ? 25 : 0,
//   },
//   scrollContainer: {
//     flex: 1,
//     width: '100%',
//     marginBottom: 80,
//   },
//   content: {
//     flewGrow: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//     bottom: -307,
//   },
//   contentA: {
//     flex: 0,
//     justifyContent: 'flex-start',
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
//   },
//   addButtonSmall: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 10,
//     width: 50,
//     height: 50,
//     alignItems: 'center',
//     justifyContent: 'center',
//     alignSelf: 'center',
//     marginTop: 10,
//   },
//   addButtonText: {
//     textAlign: 'center',
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   planContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '100%',
//     marginBottom: 10,
//   },
//   planCard: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F5F5F5',
//     padding: 15,
//     borderRadius: 10,
//     borderColor: '#E1701A',
//     borderWidth: 1,
//   },
//   planText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   editButton: {
//     backgroundColor: '#E1701A',
//     paddingVertical: 8,
//     paddingHorizontal: 15,
//     borderRadius: 10,
//     marginLeft: 10,
//     width: 100,
//     height: 55,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   editButtonText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// })












import { StyleSheet, Text, View, TouchableOpacity, Alert, ScrollView, Modal, Image, Platform } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker'
import Header from './Header'
import Footer from './Footer'
import { collection, onSnapshot, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../config/firebaseConfig'

const Planner = () => {
  const [plans, setPlans] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [recipeModalVisible, setRecipeModalVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const navigation = useNavigation();



  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "recipes"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setSavedRecipes(data);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "planner"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPlans(data);
    });
  
    return () => unsubscribe();
  }, []);

  const addNewPlan = () => {
    setRecipeModalVisible(true);
  };

  const savePlanToFirebase = async (plan) => {
    try {
      const docRef = await addDoc(collection(db, "planner"), plan);
      console.log("Plan saved with ID:", docRef.id);
    } catch (error) {
      console.error("Error saving plan:", error);
    }
  };
  

  const handleSelectRecipe = async (recipe) => {
    const newPlan = {
      name: recipe.title,
      date: null,
      image: recipe.image || null,
      ingredients: recipe.ingredients || [],
      instructions: recipe.instructions || [],
    };
  
    setRecipeModalVisible(false);
  
    try {
      const docRef = await addDoc(collection(db, "planner"), newPlan);
      console.log("Plan saved with ID:", docRef.id);
      setSelectedPlanId(docRef.id);
      setShow(true);
    } catch (error) {
      console.error("Error saving plan:", error);
    }
  };
  

  const handleEditPlan = (index) => {
    Alert.alert(
      "Edit Plan",
      "What do you want to do?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: () => deletePlan(index), style: "destructive" },
        { text: "Set Date", onPress: () => showDatePicker(index) },
      ],
      { cancelable: true }
    )
  };

  const deletePlan = async (index) => {
    const planToDelete = plans[index];
    try {
      const planRef = doc(db, "planner", planToDelete.id);
      await deleteDoc(planRef);
      console.log("Plan deleted from Firebase");
    } catch (error) {
      console.error("Error deleting plan:", error);
    }
  };

  const showDatePicker = (index) => {
    const plan = plans[index];
    if (plan?.id) {
      setSelectedPlanId(plan.id);
      setShow(true);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    if (event.type === 'set') {
      const date = selectedDate || new Date();
      updatePlanDateById(selectedPlanId, date);
    }
    setShow(false);
  };

  const updatePlanDateById = async (id, date) => {
    const newDate = date.toLocaleDateString();
  
    try {
      const planRef = doc(db, "planner", id);
      await updateDoc(planRef, { date: newDate });
      console.log("Plan updated in Firebase");
    } catch (error) {
      console.error("Error updating plan:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="My Planner" />
    {/* ปุ่ม Add first plan แสดงเฉพาะตอนยังไม่มีแผน */}
    {plans.length === 0 && (
          <View style={styles.content}>
            <TouchableOpacity style={styles.addButton} onPress={addNewPlan}>
              <Text style={styles.addButtonText}>+ Add first Plan</Text>
            </TouchableOpacity>
          </View>
        )}

      <ScrollView>
        {/* Section แผนอาหาร */}
        <View style={styles.contentA}>
        
        {plans.map((plan, index) => (
          <View key={index} style={styles.planContainer}>
          <TouchableOpacity style={[styles.planCardWithImage, { flex: 1, marginRight: 10 }]} onPress={() => {
            setSelectedPlan(plan);
            setDetailModalVisible(true);
          }}>
            {plan.image && (
              <Image source={{ uri: plan.image }} style={styles.planImage} resizeMode="cover" />
          )}
          <View style={{ flex: 1 }}>
            <Text style={styles.planText}>{plan.name}</Text>
            {plan.date && <Text style={styles.planDate}>{plan.date}</Text>}
          </View>
        </TouchableOpacity>
    </View>
    ))}
          {plans.length > 0 && (
            <TouchableOpacity style={styles.addButtonSmall} onPress={addNewPlan}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          )}
           
        </View>
        </ScrollView>
        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={new Date()}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}
      

      {/* Modal เลือกสูตรอาหาร */}
      <Modal
        visible={recipeModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setRecipeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Select a Recipe</Text>
            <ScrollView>
            {savedRecipes.map((recipe) => (
              <TouchableOpacity
                key={recipe.id}
                onPress={() => handleSelectRecipe(recipe)}
                style={styles.recipeItem}
              >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {recipe.image && (
                <Image
                  source={{ uri: recipe.image }}
                  style={styles.recipeImage}
                  resizeMode="cover"
                />
              )}
              <Text style={{ marginLeft: 10 }}>{recipe.title}</Text>
              </View>
              </TouchableOpacity>
            ))}
            </ScrollView>
            <TouchableOpacity onPress={() => setRecipeModalVisible(false)} style={styles.cancelButton}>
              <Text style={{ color: 'white' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
  visible={detailModalVisible}
  animationType="slide"
  transparent={true}
  onRequestClose={() => setDetailModalVisible(false)}
>
  <View style={styles.modalOverlay}>
  <View style={styles.modalContainer}>
    <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      {selectedPlan && (
        <>
          {/* <Text style={styles.sectionTitle}>Ingredients:</Text>
          {Array.isArray(selectedPlan.ingredients) &&
            selectedPlan.ingredients.map((item, index) => (
              <Text key={index} style={styles.modalText}>• {item}</Text>
            ))} */}

          <Text style={styles.sectionTitle}>Instructions:</Text>
          {Array.isArray(selectedPlan.instructions) ? (
      selectedPlan.instructions.map((step, index) => (
        <Text key={index} style={styles.modalText}>{index + 1}. {step}</Text>
      ))
    ) : (
      selectedPlan.instructions
        .replace(/<\/?(ol|ul|li)>/g, '\n') // แทน <ol>, <ul>, <li> ด้วย newline
        .split('\n')
        .filter(step => step.trim() !== '')
        .map((step, index) => (
          <Text key={index} style={styles.modalText}>{index + 1}. {step.trim()}</Text>
                ))
      )}
          <Text style={styles.modalTitle}>{selectedPlan.name}</Text>
          {selectedPlan.date && (
            <Text style={{ color: '#666', marginBottom: 10 }}>
              Planned for: {selectedPlan.date}
            </Text>
          )}

          <TouchableOpacity style={styles.editButtonModal} onPress={() => {
            const planIndex = plans.findIndex(p => p.id === selectedPlan.id);
            if (planIndex !== -1) {
              setDetailModalVisible(false);
              setTimeout(() => handleEditPlan(planIndex), 300);
            }
          }}>
            <Text style={{ color: 'white' }}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setDetailModalVisible(false);
              navigation.navigate('Recipes');
            }}
            style={styles.viewRecipeButton}
          >
            <Text style={{ color: 'white' }}>Go to Recipes</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setDetailModalVisible(false)} style={styles.cancelButton}>
            <Text style={{ color: 'white' }}>Close</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  </View>
</View>

</Modal>
      <Footer />
    </View>
  );
};

export default Planner;

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'flex-start',
    position: 'relative',
    marginTop: Platform.OS === "android" ? 25 : 0  
  },
  scrollContainer: { 
    flex: 1 
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 20
  },
  contentA: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  planContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    jusstifyContent: 'space-between',
    
  },
  planCard: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 10,
    borderRadius: 10,
  },
  planText: {
    fontSize: 18,
  },
  editButton: {
    marginLeft: 10,
    backgroundColor: '#E1701A',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 12,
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
  addButtonSmall: {
    alignSelf: 'center',
    backgroundColor: '#E1701A',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 70,
  },
  addButtonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    height: '70%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  recipeItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  cancelButton: {
    marginTop: 5,
    padding: 10,
    backgroundColor: '#E1701A',
    borderRadius: 10,
    alignItems: 'center',
  },
  recipeImage: {
  width: 50,
  height: 50,
  borderRadius: 8,
  backgroundColor: '#eee',
},
planCardWithImage: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 8,
  marginBottom: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
},

planImage: {
  width: 60,
  height: 60,
  borderRadius: 8,
  marginRight: 10,
  backgroundColor: '#eee',
},
planDate: {
  fontSize: 14,
  color: '#666',
  marginTop: 2,
},
editButtonModal: {
  backgroundColor: '#989494',
  padding: 10,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 5,
},
sectionTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  marginTop: 10,
  marginBottom: 5,
},
modalText: {
  fontSize: 16,
  color: '#444',
  marginBottom: 8,
  paddingLeft: 10,
  lineHeight: 22,
  backgroundColor: '#f9f9f9',
  borderRadius: 5,
  padding: 8,
},
viewRecipeButton: {
  backgroundColor: '#5FCA56',
  padding: 10,
  borderRadius: 10,
  marginTop: 5,
  alignItems: 'center',
}

});