import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Footer = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('Recipes')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('./SettingPic/recipes.png')}
            style={styles.icon}
          />
        </View>
        <Text>Recipes</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('Planner')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('./SettingPic/planner.png')}
            style={styles.icon}
          />
        </View>
        <Text>Planner</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('AddRecipe')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('./SettingPic/add.png')}
            style={styles.icon}
          />
        </View>
        
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('Cookbooks')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('./SettingPic/cookbooks.png')}
            style={styles.icon}
          />
        </View>
        <Text>Cookbooks</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('Settings')}
      >
        <View style={[styles.iconContainer, styles.activeIconContainer]}>
          <Image
            source={require('./SettingPic/settings.png')}
            style={styles.icon}
          />
        </View>
        <Text style={styles.activeText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 10,
    alignItems: 'center',
    height: 85,
    borderWidth: 1,
    borderColor: '#a6a6a6',
    paddingBottom: 10,
  },
  iconContainer: {
    padding: 10, 
    borderRadius: 20, 
  },
  activeIconContainer: {
    backgroundColor: '#FFC6A5', 
  },
  icon: {
    width: 30,
    height: 30,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeText: {
    color: 'black', 
  },
});












// import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
// import React from 'react';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const Footer = ({ onAddPress }) => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const isActive = (routeName) => route.name === routeName;

//   return (
//     <View style={styles.container}>
//       {/* Recipes */}
//       <TouchableOpacity
//         style={[styles.item, isActive('Recipes') && styles.activeItem]}
//         onPress={() => navigation.navigate('Recipes')}
//       >
//         <View style={[styles.iconContainer, isActive('Recipes') && styles.activeIconContainer]}>
//           <Image source={require('../../assets/recipes.png')} style={styles.icon} />
//         </View>
//         <Text style={isActive('Recipes') && styles.activeText}>Recipes</Text>
//       </TouchableOpacity>

//       {/* Planner */}
//       <TouchableOpacity
//         style={[styles.item, isActive('Planner') && styles.activeItem]}
//         onPress={() => navigation.navigate('Planner')}
//       >
//         <View style={[styles.iconContainer, isActive('Planner') && styles.activeIconContainer]}>
//           <Image source={require('../../assets/planner.png')} style={styles.icon} />
//         </View>
//         <Text style={isActive('Planner') && styles.activeText}>Planner</Text>
//       </TouchableOpacity>

//       {/* Add Recipe (ใช้ onAddPress แทนการ navigate) */}
//       <TouchableOpacity
//         style={[styles.item, styles.addButton]}
//         onPress={onAddPress}
//       >
//         <View style={styles.addIconContainer}>
//           <Image source={require('../../assets/add.png')} style={styles.icon} />
//         </View>
//       </TouchableOpacity>

//       {/* Cookbooks */}
//       <TouchableOpacity
//         style={[styles.item, isActive('Cookbooks') && styles.activeItem]}
//         onPress={() => navigation.navigate('Cookbooks')}
//       >
//         <View style={[styles.iconContainer, isActive('Cookbooks') && styles.activeIconContainer]}>
//           <Image source={require('../../assets/cookbooks.png')} style={styles.icon} />
//         </View>
//         <Text style={isActive('Cookbooks') && styles.activeText}>Cookbooks</Text>
//       </TouchableOpacity>

//       {/* Settings */}
//       <TouchableOpacity
//         style={[styles.item, isActive('Settings') && styles.activeItem]}
//         onPress={() => navigation.navigate('Settings')}
//       >
//         <View style={[styles.iconContainer, isActive('Settings') && styles.activeIconContainer]}>
//           <Image source={require('../../assets/settings.png')} style={styles.icon} />
//         </View>
//         <Text style={isActive('Settings') && styles.activeText}>Settings</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Footer;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: '#fff',
//     padding: 10,
//     alignItems: 'center',
//     height: 85,
//     borderWidth: 1,
//     borderColor: '#a6a6a6',
//     paddingBottom: 10,
//   },
//   iconContainer: {
//     padding: 10, 
//     borderRadius: 20, 
//   },
//   activeIconContainer: {
//     backgroundColor: '#FFC6A5', 
//   },
//   icon: {
//     width: 30,
//     height: 30,
//   },
//   item: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   activeText: {
//     color: 'black', 
//   },
  
// });