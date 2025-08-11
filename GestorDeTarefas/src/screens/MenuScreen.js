// src/screens/MenuScreen.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

// Componente para os cartões do menu
const MenuItem = ({ title, description, icon, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Text style={styles.menuItemIcon}>{icon}</Text>
    <View style={styles.menuItemTextContainer}>
      <Text style={styles.menuItemTitle}>{title}</Text>
      <Text style={styles.menuItemDescription}>{description}</Text>
    </View>
  </TouchableOpacity>
);

const MenuScreen = ({ navigation }) => {
  const { logout, userData } = useAuth();

  // Função para obter o nome do usuário com fallbacks mais robustos
  const getUserName = () => {
    // Debug: vamos ver o que temos nos userData
    console.log('userData no MenuScreen:', userData);
    
    if (userData) {
      // 1ª opção: nome completo
      if (userData.name && userData.name.trim() !== '') {
        return userData.name;
      }
      
      // 2ª opção: firstName se existir
      if (userData.firstName && userData.firstName.trim() !== '') {
        return userData.firstName;
      }
      
      // 3ª opção: username se existir
      if (userData.username && userData.username.trim() !== '') {
        return userData.username;
      }
      
      // 4ª opção: parte do email antes do @
      if (userData.email && userData.email.includes('@')) {
        const emailPart = userData.email.split('@')[0];
        // Capitaliza a primeira letra
        return emailPart.charAt(0).toUpperCase() + emailPart.slice(1);
      }
      
      // 5ª opção: email completo se não tem @
      if (userData.email) {
        return userData.email;
      }
    }
    
    // Fallback final
    return "Usuário";
  };

  // Função para lidar com o logout
  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Você tem certeza que deseja sair?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim, Sair", 
          onPress: () => logout(),
          style: 'destructive' 
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Olá, {getUserName()}!</Text>
            <Text style={styles.headerSubtitle}>O que você gostaria de fazer hoje?</Text>
          </View>
          {/* Botão de Logout no cabeçalho */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.menuContainer}>
        {/* --- Cartão 1: Gestor de Tarefas (Funcional) --- */}
        <MenuItem
          title="Gestor de Tarefas"
          description="Organize suas tarefas e projetos."
          icon="✓"
          onPress={() => navigation.navigate('TaskList')}
        />

        {/* --- Cartão 2: Gestor Financeiro (Agora Funcional!) --- */}
        <MenuItem
          title="Gestor Financeiro"
          description="Controle suas despesas e receitas."
          icon="💰"
          onPress={() => navigation.navigate('Finance')}
        />
        
        {/* --- Cartão 3: Outra Dica para o Futuro --- */}
        <MenuItem
          title="Diário de Notas (Em Breve)"
          description="Anote suas ideias e pensamentos."
          icon="✍️"
          onPress={() => alert('Funcionalidade em desenvolvimento!')}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#3498db',
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ecf0f1',
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 16,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  menuContainer: {
    padding: 24,
  },
  menuItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItemIcon: {
    fontSize: 24,
    marginRight: 20,
  },
  menuItemTextContainer: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
});

export default MenuScreen;

