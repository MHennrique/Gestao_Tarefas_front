// src/components/TaskItem.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TaskItem = ({ title, completed, onPress, onLongPress }) => (
  <TouchableOpacity onPress={onPress} onLongPress={onLongPress}> 
    <View style={styles.taskItem}>
      <Text style={completed ? styles.taskTitleCompleted : styles.taskTitle}>
        {title}
      </Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  taskItem: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 16,
  },
  taskTitleCompleted: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});

export default TaskItem;
