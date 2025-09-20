import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import start from './Screens/start';
import LoginScreen from './Screens/LoginScreen';
import singup from './Screens/singup'
import Dashboard from './Screens/Dashboard';
import Details from './Screens/Details';
import Update from './Screens/Update'


const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer >
      <Stack.Navigator initialRouteName='Start'>
        <Stack.Screen name= "Start" component= {start}/>
        <Stack.Screen name= "Login" component= {LoginScreen}/>
        <Stack.Screen name= "Singup" component= {singup}/>
        <Stack.Screen name= "dashboard" component= {Dashboard}/>
        <Stack.Screen name= "Details" component= {Details}/>
        <Stack.Screen name= "Update" component= {Update}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})