import { StyleSheet} from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import Recipes from './components/Recipes'
import Planner from './components/Planner'
import Add from './components/Add'
import Cookbooks from './components/Cookbooks'
import Settings from './components/Settings'
import MembershipScreen from './components/SettingsComponents/MembershipScreen'
import Welcome from './components/Welcome'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import ForgotPW from './components/ForgotPW'
import AboutMeScreen from './components/SettingsComponents/AboutMeScreen'
// import MembershipScreen from './components/SettingsComponents/MembershipScreen'


const Stack = createStackNavigator();

const App = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={({ route }) => ({ headerShown: false, gestureEnabled: true,
          cardStyleInterpolator: ({ current, layouts }) => {
            if (route.name === "SignIn") {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateY: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-layouts.screen.height, 0], // SignIn เลื่อนขึ้น
                      }),
                    },
                  ],
                },
              };
            }
            if (route.name === "SignUp") {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateY: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [layouts.screen.height, 0], // SignUp เลื่อนลง
                      }),
                    },
                  ],
                },
              };
            }
            if (route.name === "ForgotPW") {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateY: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [layouts.screen.height, 0], // ForgotPW เลื่อนลง
                      }),
                    },
                  ],
                },
              };
            }
            return {}; // หน้าปกติไม่มี animation
          },
        })}>
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="Recipes" component={Recipes} />
        <Stack.Screen name="Planner" component={Planner} />
        <Stack.Screen name="AddRecipe" component={Add} />
        <Stack.Screen name="Cookbooks" component={Cookbooks} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="MembershipScreen" component={MembershipScreen} />
        <Stack.Screen name="ForgotPW" component={ForgotPW} />
        <Stack.Screen
          name="AboutMeScreen"
          component={AboutMeScreen}
          options={{ title: 'About Me' }}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    position: 'relative',
    // marginTop: Platform.OS === "android" ? 25 : 0,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
})





// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <View>
//       <Text>----------------------------------------------</Text>
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({})