// src/screens/FinanceScreen.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Componente para os cartões de funcionalidades financeiras
const FinanceMenuItem = ({ title, description, icon, onPress, isActive = true }) => (
  <TouchableOpacity 
    style={[styles.menuItem, !isActive && styles.menuItemDisabled]} 
    onPress={isActive ? onPress : () => alert('Funcionalidade em desenvolvimento!')}
  >
    <Text style={styles.menuItemIcon}>{icon}</Text>
    <View style={styles.menuItemTextContainer}>
      <Text style={[styles.menuItemTitle, !isActive && styles.menuItemTitleDisabled]}>
        {title}
      </Text>
      <Text style={[styles.menuItemDescription, !isActive && styles.menuItemDescriptionDisabled]}>
        {description}
      </Text>
    </View>
    {!isActive && (
      <Text style={styles.comingSoonBadge}>Em Breve</Text>
    )}
  </TouchableOpacity>
);

const FinanceScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TáFeita! Grana! 💰</Text>
        <Text style={styles.headerSubtitle}>Conquiste seus objetivos financeiros</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Funcionalidade 1: Registro de Transações (Agora Funcional!) */}
        <FinanceMenuItem
          title="Registrar Transação"
          description="Adicione receitas e despesas rapidamente."
          icon="💳"
          onPress={() => navigation.navigate('TransactionForm')}
          isActive={true} // Agora está ativo!
        />

        {/* Funcionalidade 2: Visão Geral */}
        <FinanceMenuItem
          title="Visão Geral"
          description="Veja seu saldo e resumo financeiro."
          icon="📊"
          onPress={() => navigation.navigate('FinanceDashboard')}
          isActive={false} // Será ativado posteriormente
        />

        {/* Funcionalidade 3: Metas Financeiras */}
        <FinanceMenuItem
          title="Metas Financeiras"
          description="Defina e acompanhe seus objetivos."
          icon="🎯"
          onPress={() => navigation.navigate('FinanceGoals')}
          isActive={false} // Funcionalidade futura
        />

        {/* Funcionalidade 4: Orçamento */}
        <FinanceMenuItem
          title="Orçamento"
          description="Controle seus gastos por categoria."
          icon="📋"
          onPress={() => navigation.navigate('Budget')}
          isActive={false} // Funcionalidade futura
        />
      </View>

      {/* Seção de informações */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>🚀 Começando sua jornada financeira</Text>
        <Text style={styles.infoText}>
          O TáFeita! Grana! está sendo construído passo a passo para ajudar você a ter controle 
          total sobre suas finanças de forma simples e motivadora. Cada funcionalidade será 
          liberada gradualmente para garantir a melhor experiência possível.
        </Text>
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
    backgroundColor: '#27ae60', // Verde para representar dinheiro
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ecf0f1',
    marginTop: 4,
    textAlign: 'center',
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
  menuItemDisabled: {
    backgroundColor: '#f8f9fa',
    opacity: 0.7,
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
  menuItemTitleDisabled: {
    color: '#7f8c8d',
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  menuItemDescriptionDisabled: {
    color: '#bdc3c7',
  },
  comingSoonBadge: {
    backgroundColor: '#f39c12',
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  infoContainer: {
    margin: 24,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});

export default FinanceScreen;

