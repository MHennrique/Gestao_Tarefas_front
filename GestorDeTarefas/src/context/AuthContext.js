// src/context/AuthContext.js

import React, { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Função para fazer login
  const login = async (email, password) => {
    const response = await api.post('/login', { email, password });
    const token = response.data.token;
    
    // Verifica se a API retorna dados do usuário, senão cria um objeto básico
    let user = response.data.user;
    if (!user) {
      // Se a API não retorna dados do usuário, cria um objeto básico com o email
      user = {
        email: email,
        name: null // Será tratado na função getUserName()
      };
    }
    
    setUserToken(token);
    setUserData(user);
    
    // Salva tanto o token quanto os dados do usuário no AsyncStorage
    await AsyncStorage.setItem('userToken', token);
    
    // Só salva userData se não for null/undefined
    if (user) {
      await AsyncStorage.setItem('userData', JSON.stringify(user));
    }
  };

  // Função para fazer logout
  const logout = async () => {
    setUserToken(null);
    setUserData(null);
    
    // Remove tanto o token quanto os dados do usuário do AsyncStorage
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
  };

  // Função para verificar se já existe um token ao abrir o app
  const isLoggedIn = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      
      if (token) {
        setUserToken(token);
        
        // Tenta recuperar os dados do usuário, mas não falha se não existir
        try {
          const userDataString = await AsyncStorage.getItem('userData');
          if (userDataString && userDataString !== 'undefined') {
            setUserData(JSON.parse(userDataString));
          }
        } catch (userDataError) {
          console.log('Erro ao recuperar dados do usuário:', userDataError);
          // Não falha se não conseguir recuperar os dados do usuário
        }
      }
    } catch (e) {
      console.log(`isLoggedIn error ${e}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Roda a verificação quando o provedor é montado
  React.useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ 
      login, 
      logout, 
      userToken, 
      userData,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook customizado para usar o contexto facilmente
export const useAuth = () => {
  return useContext(AuthContext);
};

