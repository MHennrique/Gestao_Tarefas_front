// src/screens/TransactionFormScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';

// Categorias pré-definidas
const CATEGORIES = {
  receita: [
    { id: 'salario', name: 'Salário', icon: '💼' },
    { id: 'freelance', name: 'Freelance', icon: '💻' },
    { id: 'investimento', name: 'Investimento', icon: '📈' },
    { id: 'presente', name: 'Presente', icon: '🎁' },
    { id: 'venda', name: 'Venda', icon: '🏷️' },
    { id: 'outros_receita', name: 'Outros', icon: '💰' },
  ],
  despesa: [
    { id: 'alimentacao', name: 'Alimentação', icon: '🍽️' },
    { id: 'transporte', name: 'Transporte', icon: '🚗' },
    { id: 'moradia', name: 'Moradia', icon: '🏠' },
    { id: 'saude', name: 'Saúde', icon: '🏥' },
    { id: 'educacao', name: 'Educação', icon: '📚' },
    { id: 'lazer', name: 'Lazer', icon: '🎮' },
    { id: 'roupas', name: 'Roupas', icon: '👕' },
    { id: 'servicos', name: 'Serviços', icon: '🔧' },
    { id: 'outros_despesa', name: 'Outros', icon: '💸' },
  ],
};

// Componente para seleção de categoria
const CategorySelector = ({ visible, onClose, categories, onSelect, selectedCategory }) => (
  <Modal visible={visible} animationType="slide" transparent={true}>
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Selecione uma categoria</Text>
        <ScrollView style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                selectedCategory?.id === category.id && styles.categoryItemSelected
              ]}
              onPress={() => {
                onSelect(category);
                onClose();
              }}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.modalCloseButton} onPress={onClose}>
          <Text style={styles.modalCloseButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const TransactionFormScreen = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('despesa'); // 'receita' ou 'despesa'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // YYYY-MM-DD
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Função para formatar o valor monetário
  const formatCurrency = (value) => {
    // Remove tudo que não é número
    const numericValue = value.replace(/[^0-9]/g, '');
    
    if (numericValue === '') return '';
    
    // Converte para centavos e depois para reais
    const cents = parseInt(numericValue);
    const reais = cents / 100;
    
    return reais.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  // Função para converter valor formatado para número
  const parseAmount = (formattedAmount) => {
    return parseFloat(formattedAmount.replace(/[R$\s.]/g, '').replace(',', '.')) || 0;
  };

  const handleAmountChange = (value) => {
    const formatted = formatCurrency(value);
    setAmount(formatted);
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    setSelectedCategory(null); // Reset category when type changes
  };

  const handleSave = async () => {
    // Validações
    if (!amount || parseAmount(amount) <= 0) {
      Alert.alert('Atenção', 'Por favor, insira um valor válido.');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Atenção', 'Por favor, insira uma descrição.');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Atenção', 'Por favor, selecione uma categoria.');
      return;
    }

    setLoading(true);

    try {
      // Por enquanto, apenas simula o salvamento
      // Na próxima fase, conectaremos com a API
      const transactionData = {
        amount: parseAmount(amount),
        description: description.trim(),
        type,
        category: selectedCategory.id,
        categoryName: selectedCategory.name,
        date,
      };

      console.log('Dados da transação:', transactionData);

      // Simula delay da API
      await new Promise(resolve => setTimeout(resolve, 1000));

      Alert.alert(
        'Sucesso!',
        `${type === 'receita' ? 'Receita' : 'Despesa'} registrada com sucesso!`,
        [
          {
            text: 'OK',
            onPress: () => {
              // Limpa o formulário
              setAmount('');
              setDescription('');
              setSelectedCategory(null);
              setDate(new Date().toISOString().split('T')[0]);
              
              // Volta para a tela anterior
              navigation.goBack();
            }
          }
        ]
      );

    } catch (error) {
      console.error('Erro ao salvar transação:', error);
      Alert.alert('Erro', 'Não foi possível salvar a transação. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const currentCategories = CATEGORIES[type];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Seletor de Tipo */}
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, type === 'receita' && styles.typeButtonActive]}
            onPress={() => handleTypeChange('receita')}
          >
            <Text style={[styles.typeButtonText, type === 'receita' && styles.typeButtonTextActive]}>
              💰 Receita
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, type === 'despesa' && styles.typeButtonActive]}
            onPress={() => handleTypeChange('despesa')}
          >
            <Text style={[styles.typeButtonText, type === 'despesa' && styles.typeButtonTextActive]}>
              💸 Despesa
            </Text>
          </TouchableOpacity>
        </View>

        {/* Campo Valor */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Valor</Text>
          <TextInput
            style={[styles.input, styles.amountInput]}
            value={amount}
            onChangeText={handleAmountChange}
            placeholder="R$ 0,00"
            keyboardType="numeric"
            returnKeyType="next"
          />
        </View>

        {/* Campo Descrição */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={styles.input}
            value={description}
            onChangeText={setDescription}
            placeholder="Ex: Almoço no restaurante"
            returnKeyType="next"
            maxLength={100}
          />
        </View>

        {/* Seletor de Categoria */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Categoria</Text>
          <TouchableOpacity
            style={styles.categorySelector}
            onPress={() => setShowCategoryModal(true)}
          >
            {selectedCategory ? (
              <View style={styles.selectedCategoryContainer}>
                <Text style={styles.selectedCategoryIcon}>{selectedCategory.icon}</Text>
                <Text style={styles.selectedCategoryText}>{selectedCategory.name}</Text>
              </View>
            ) : (
              <Text style={styles.categorySelectorPlaceholder}>Selecione uma categoria</Text>
            )}
            <Text style={styles.categorySelectorArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Campo Data */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            keyboardType="numeric"
          />
        </View>

        {/* Botão Salvar */}
        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Salvando...' : 'Salvar Transação'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Modal de Seleção de Categoria */}
      <CategorySelector
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        categories={currentCategories}
        onSelect={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  content: {
    padding: 24,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 4,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#27ae60',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7f8c8d',
  },
  typeButtonTextActive: {
    color: '#ffffff',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  amountInput: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#27ae60',
  },
  categorySelector: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedCategoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  selectedCategoryIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  selectedCategoryText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  categorySelectorPlaceholder: {
    fontSize: 16,
    color: '#7f8c8d',
    flex: 1,
  },
  categorySelectorArrow: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  saveButton: {
    backgroundColor: '#27ae60',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonDisabled: {
    backgroundColor: '#95a5a6',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Estilos do Modal
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },
  categoriesContainer: {
    maxHeight: 400,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f8f9fa',
  },
  categoryItemSelected: {
    backgroundColor: '#27ae60',
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: 16,
  },
  categoryName: {
    fontSize: 16,
    color: '#2c3e50',
    flex: 1,
  },
  modalCloseButton: {
    backgroundColor: '#95a5a6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  modalCloseButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TransactionFormScreen;

