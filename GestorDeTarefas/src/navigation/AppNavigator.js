import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';


import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TaskListScreen from '../screens/TaskListScreen';
import MenuScreen from '../screens/MenuScreen';
import FinanceScreen from '../screens/FinanceScreen';
import TransactionFormScreen from '../screens/TransactionFormScreen'; 

const Stack = createNativeStackNavigator();


const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Cadastro' }} />
  </Stack.Navigator>
);


const AppStack = () => (
  <Stack.Navigator initialRouteName="Menu"> 
    <Stack.Screen 
      name="Menu" 
      component={MenuScreen} 
      options={{ headerShown: false }} 
    />
    <Stack.Screen 
      name="TaskList" 
      component={TaskListScreen} 
      options={{ title: 'TáFeita! ✓' }} 
    />
    <Stack.Screen 
      name="Finance" 
      component={FinanceScreen} 
      options={{ title: 'TáFeita! Grana! 💰' }} 
    />
    <Stack.Screen 
      name="TransactionForm" 
      component={TransactionFormScreen} 
      options={{ title: 'Nova Transação' }} 
    />
  </Stack.Navigator>
);


const AppNavigator = () => {
  const { userToken, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {userToken ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default AppNavigator;
