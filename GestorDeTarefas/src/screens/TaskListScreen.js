import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';  
import api from '../services/api';

// =================================================================
// COMPONENTE AUXILIAR: TaskItem (Item da Lista de Tarefas)
// =================================================================
const TaskItem = ({ task, onToggle, onEdit, onDelete }) => (
  <TouchableOpacity onPress={() => onToggle(task.id, !task.completed)} style={styles.taskItem}>
    <Text style={[styles.taskTitle, task.completed && styles.taskTitleCompleted]}>
      {task.title}
    </Text>
    <View style={styles.taskActions}>
      <TouchableOpacity onPress={() => onEdit(task)} style={styles.actionButton}>
        <Text style={styles.actionText}>✏️</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.actionButton}>
        <Text style={styles.actionText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

// =================================================================
// TELA PRINCIPAL: TaskListScreen
// =================================================================
const TaskListScreen = ({ navigation }) => {
  // --- Hooks de Estado ---
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [taskTitle, setTaskTitle] = useState('');
  const [loading, setLoading] = useState(true);
  
  // --- Hook de Contexto ---
  const { logout } = useAuth(); // Pega a função de logout do contexto

  // =================================================================
  // LÓGICA DE LOGOUT
  // =================================================================
  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Você tem certeza que deseja sair?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim, Sair", 
          onPress: () => logout(), // Chama a função de logout do contexto
          style: 'destructive' 
        },
      ]
    );
  };

  // =================================================================
  // EFEITOS (useEffect)
  // =================================================================

  // Efeito para configurar o botão de "Sair" no cabeçalho
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button onPress={handleLogout} title="Sair" color="#e74c3c" />
      ),
    });
  }, [navigation, logout]); // Adiciona logout às dependências

  // Efeito para buscar as tarefas da API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await api.get('/tasks');
        setTasks(response.data.tasks);
      } catch (error) {
        console.error("Erro ao buscar tarefas:", error);
        Alert.alert('Erro', 'Não foi possível carregar as tarefas.');
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  // =================================================================
  // FUNÇÕES DE MANIPULAÇÃO DE TAREFAS (CRUD)
  // =================================================================

  const handleSaveTask = async () => {
    if (!taskTitle.trim()) return;
    try {
      if (currentTask) {
        await api.put(`/tasks/${currentTask.id}`, { title: taskTitle });
        setTasks(prev => prev.map(t => t.id === currentTask.id ? { ...t, title: taskTitle } : t));
      } else {
        const response = await api.post('/tasks', { title: taskTitle });
        setTasks(prev => [response.data, ...prev]);
      }
      closeModal();
    } catch (error) {
      console.error("Erro ao salvar tarefa:", error);
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    }
  };

  const handleDeleteTask = (id) => {
    Alert.alert(
      "Excluir Tarefa",
      "Tem certeza que deseja excluir esta tarefa?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          onPress: async () => {
            try {
              await api.delete(`/tasks/${id}`);
              setTasks(prev => prev.filter(t => t.id !== id));
            } catch (error) {
              console.error("Erro ao deletar tarefa:", error);
              Alert.alert('Erro', 'Não foi possível deletar a tarefa.');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleToggleTask = async (id, completed) => {
    try {
      await api.put(`/tasks/${id}`, { completed });
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed } : t));
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      Alert.alert('Erro', 'Não foi possível atualizar o status da tarefa.');
    }
  };

  // =================================================================
  // FUNÇÕES DE CONTROLE DO MODAL
  // =================================================================

  const openModalToAdd = () => {
    setCurrentTask(null);
    setTaskTitle('');
    setModalVisible(true);
  };

  const openModalToEdit = (task) => {
    setCurrentTask(task);
    setTaskTitle(task.title);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };


  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text>Carregando suas tarefas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="+ Adicionar Nova Tarefa" onPress={openModalToAdd} />
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={handleToggleTask}
            onEdit={openModalToEdit}
            onDelete={handleDeleteTask}
          />
        )}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tudo em ordem!</Text>
            <Text style={styles.emptySubText}>Você não tem tarefas pendentes. Adicione uma nova clicando no botão acima.</Text>
          </View>
        )}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{currentTask ? 'Editar Tarefa' : 'Nova Tarefa'}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="O que precisa ser feito?"
              value={taskTitle}
              onChangeText={setTaskTitle}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <Button title="Cancelar" onPress={closeModal} color="#7f8c8d" />
              <Button title="Salvar" onPress={handleSaveTask} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// =================================================================
// ESTILOS
// =================================================================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f4f8' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f4f8' },
  list: { marginTop: 16 },
  taskItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  taskTitle: { fontSize: 16, color: '#333' },
  taskTitleCompleted: { textDecorationLine: 'line-through', color: 'gray' },
  taskActions: { flexDirection: 'row' },
  actionButton: { marginLeft: 16, padding: 4 },
  actionText: { fontSize: 18 },
  emptyContainer: {
    marginTop: 60,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#555' },
  emptySubText: { fontSize: 14, color: 'gray', marginTop: 8, textAlign: 'center' },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  modalInput: {
    width: '100%',
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
});

export default TaskListScreen;
