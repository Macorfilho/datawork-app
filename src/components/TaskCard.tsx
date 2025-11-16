import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task, TaskStatus } from '../types/Task';
import { colors } from '../utils/colors';

interface TaskCardProps {
  task: Task;
  onPress: (task: Task) => void;
  onLongPress: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onPress, onLongPress }) => {
  const getStatusLabel = (status: TaskStatus): string => {
    switch (status) {
      case TaskStatus.TODO:
        return 'A Fazer';
      case TaskStatus.IN_PROGRESS:
        return 'Em Andamento';
      case TaskStatus.COMPLETED:
        return 'Concluída';
    }
  };

  const getPriorityLabel = (priority: string): string => {
    switch (priority) {
      case 'low':
        return 'Baixa';
      case 'medium':
        return 'Média';
      case 'high':
        return 'Alta';
      default:
        return priority;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { borderLeftColor: colors.status[task.status] }]}
      onPress={() => onPress(task)}
      onLongPress={() => onLongPress(task)}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{task.title}</Text>
        <View style={[styles.priorityBadge, { backgroundColor: colors.priority[task.priority] }]}>
          <Text style={styles.priorityText}>{getPriorityLabel(task.priority)}</Text>
        </View>
      </View>
      
      {task.description && (
        <Text style={styles.description} numberOfLines={2}>
          {task.description}
        </Text>
      )}
      
      <View style={styles.footer}>
        <View style={[styles.statusBadge, { backgroundColor: colors.status[task.status] + '20' }]}>
          <Text style={[styles.statusText, { color: colors.status[task.status] }]}>
            {getStatusLabel(task.status)}
          </Text>
        </View>
        <Text style={styles.date}>
          {new Date(task.createdAt).toLocaleDateString('pt-BR')}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
    marginRight: 8,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ffffff',
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});